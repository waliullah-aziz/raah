// «About Afghanistan» — story bodies, Story door (the long narrative).
// Facts verified in library-research/01-history-events.md,
// 02-monuments.md and 09-great-minds.md.
import type { StoryBody } from './types';
import { worldMedia } from './config';
import { ANTHEM_TRACKS } from './media';

const P = (author: string, license: string, page: string) => ({ author, license, page });

export const STORY_STORIES: StoryBody[] = [
  {
    slug: 'tillya-tepe',
    sections: [
      {
        heading: { en: 'The Golden Hill', fa: 'تپهٔ طلایی', ps: 'طلایي غونډۍ' },
        body: [
          {
            en: 'Tillya Tepe means “Golden Hill” — a plain mound near Sheberghan in Jowzjan. In 1978, a joint Afghan-Soviet team led by Viktor Sarianidi began to dig it, expecting a modest ancient site.',
            fa: 'طلا تپه یعنی «تپهٔ طلایی» — تپه‌ای ساده نزدیک شبرغان در جوزجان. در ۱۹۷۸، تیمی مشترک افغان و شوروی به سرپرستی ویکتور ساریانیدی کندنش را آغاز کرد، به امید محوطه‌ای باستانی و معمولی.',
            ps: 'طلا تپه یعنې «طلایي غونډۍ» — جوزجان کې شبرغان ته نږدې یوه ساده غونډۍ. په ۱۹۷۸ کې، د ویکتور ساریانیدي په مشرۍ یوه ګډ افغان-شوروي ډله یې کېندل پیل کړل، د یوه معمولي لرغوني ځای په تمه.',
          },
          {
            en: 'What they found was not modest. Six graves — a warrior and five women, buried about 2,000 years ago — held some 20,600 pieces of gold.',
            fa: 'آنچه یافتند معمولی نبود. شش گور — یک جنگجو و پنج زن، دفن‌شده نزدیک به ۲٬۰۰۰ سال پیش — نزدیک به ۲۰٬۶۰۰ قطعه طلا در خود داشت.',
            ps: 'هغه څه چې یې وموندل معمولي نه وو. شپږ قبرونه — یو جنګیالی او پنځه ښځې، نږدې ۲٬۰۰۰ کاله دمخه خښ شوي — نږدې ۲۰٬۶۰۰ د سرو زرو ټوټې لرلې.',
          },
        ],
        image: {
          src: worldMedia('tillya-tepe/s2.webp'),
          credit: P('Artacoana', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:TillyaTepeBelt.jpg'),
          caption: {
            en: 'A gold belt from Tomb IV at Tillya Tepe, 1st century AD — one of the gold pieces the Golden Hill held. No photograph of the mound itself exists.',
            fa: 'کمربند طلایی از گور چهارم طلا تپه، قرن اول میلادی — یکی از قطعات طلایی که تپهٔ طلایی در خود داشت. هیچ عکسی از خود تپه نیست.',
            ps: 'د طلا تپې له څلورم قبر څخه یو طلایي کمربند، لومړۍ پېړۍ میلادي — له هغو طلایي ټوټو څخه یو چې طلایي غونډۍ ساتلې. له پخپله غونډۍ هېڅ عکس نشته.',
          },
        },
      },
      {
        heading: { en: 'The whole Silk Road, worn as jewellery', fa: 'تمام راه ابریشم، پوشیده چون زیور', ps: 'ټول ورېښمو لاره، د ګاڼې په توګه اغوستل شوې' },
        body: [
          {
            en: 'The graves read like a map of the ancient world: a foldable gold crown, Chinese mirrors, Roman coins, Indian ivory, Parthian pieces — the whole Silk Road, worn by kings and queens of the steppe.',
            fa: 'گورها چون نقشهٔ جهان باستان خوانده می‌شوند: تاجی طلایی و تاشو، آینه‌های چینی، سکه‌های رومی، عاج هندی و قطعه‌های پارتی — تمام راه ابریشم، بر تن شاهان و ملکه‌های استپ.',
            ps: 'قبرونه د لرغونې نړۍ د نقشې په څېر لوستل کېږي: یو قاتېدونکی طلایي تاج، چینایي هندارې، رومي سکې، هندي عاج او پارتي ټوټې — ټوله ورېښمو لاره، د سټیپ د پاچاهانو او ملکو پر تن.',
          },
          {
            en: 'These were nomad royals of the 1st century, buried on the road between empires — rich not in land, but in everything the caravans carried past their tents.',
            fa: 'این‌ها شاهزادگان کوچ‌نشین قرن اول بودند، دفن‌شده بر راه میان امپراتوری‌ها — ثروتمند نه از زمین، بلکه از هر آنچه کاروان‌ها از کنار خیمه‌هایشان می‌گذراندند.',
            ps: 'دا د لومړۍ پېړۍ کوچي شاهزادګان وو، د امپراتوریو ترمنځ پر لاره خښ شوي — شتمن نه په ځمکه، بلکې په هر هغه څه کې چې کاروانونو یې د خېمو تر څنګ تېرول.',
          },
        ],
        image: {
          src: worldMedia('tillya-tepe/s1.webp'),
          credit: P('Artacoana', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:TillyaTepeNecklace.jpg'),
          caption: {
            en: 'A necklace of the Bactrian Gold — one of some 20,600 pieces.',
            fa: 'گردنبندی از طلای باختر — یکی از نزدیک به ۲۰٬۶۰۰ قطعه.',
            ps: 'د باختري سرو زرو یوه غاړکۍ — له نږدې ۲۰٬۶۰۰ ټوټو څخه یوه.',
          },
        },
      },
      {
        heading: { en: 'Fourteen years of silence', fa: 'چهارده سال سکوت', ps: 'څوارلس کاله چوپتیا' },
        body: [
          {
            en: 'When war reached Kabul, officials moved the treasure into a vault of the Central Bank in 1989. A handful of keyholders knew. For fourteen years, through civil war and the Taliban years, none of them spoke.',
            fa: 'وقتی جنگ به کابل رسید، مسئولان در ۱۹۸۹ گنجینه را به خزانهٔ بانک مرکزی بردند. چند کلیددار می‌دانستند. چهارده سال، در جنگ داخلی و سال‌های طالبان، هیچ‌یک سخن نگفت.',
            ps: 'کله چې جګړه کابل ته ورسېده، چارواکو په ۱۹۸۹ کې خزانه د مرکزي بانک خزانې ته یوړه. څو کیلي لرونکي پوهېدل. څوارلس کاله، د کورنۍ جګړې او طالبانو په کلونو کې، هېڅ یوه خبرې ونه کړې.',
          },
          {
            en: 'The world assumed the Bactrian Gold had been melted or stolen — one of the great art losses of the age. The assumption was wrong. The gold was sleeping under Kabul, guarded by silence.',
            fa: 'جهان پنداشت طلای باختر آب شده یا دزدیده شده است — یکی از بزرگ‌ترین زیان‌های هنری عصر. این پندار نادرست بود. طلا زیر کابل خفته بود، نگهبانی‌شده با سکوت.',
            ps: 'نړۍ ګومان وکړ چې د باختر سره زر ویلې شوي یا غلا شوي دي — د وخت له لویو هنري زیانونو څخه یو. دا ګومان ناسم و. سره زر تر کابل لاندې ویده وو، په چوپتیا ساتل شوي.',
          },
        ],
        image: {
          src: worldMedia('tillya-tepe/s3.webp'),
          credit: P('Ninaras', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:National_Museum_of_Afghanistan_in_Kabul.jpg'),
          caption: {
            en: 'The National Museum of Afghanistan, Kabul, 2013 — the Bactrian Gold\'s home. While the gold slept in a bank vault through the war years, its museum stood; the vault itself has never been photographed.',
            fa: 'موزیم ملی افغانستان، کابل، ۲۰۱۳ — خانهٔ طلای باختری. وقتی طلا در سال‌های جنگ در خزانهٔ بانکی خفته بود، موزیمش ایستاده بود؛ خود خزانه هرگز عکس گرفته نشده است.',
            ps: 'د افغانستان ملي موزیم، کابل، ۲۰۱۳ — د باختري سرو زرو کور. کله چې سره زر د جګړې په کلونو کې په یوه بانکي خزانه کې ویده وو، موزیم یې ولاړ و؛ پخپله خزانه هېڅکله نه ده عکس شوې.',
          },
        },
      },
      {
        heading: { en: 'Counted again, piece by piece', fa: 'دوباره شمرده‌شده، قطعه‌به‌قطعه', ps: 'بیا شمېرل شوی، ټوټه په ټوټه' },
        body: [
          {
            en: 'In 2003 the vault was opened and the treasure inventoried again, piece by piece. Every piece was still there. The Bactrian Gold had survived the wars intact — because a few people kept a secret.',
            fa: 'در ۲۰۰۳ خزانه گشوده شد و گنجینه دوباره قطعه‌به‌قطعه صورت‌برداری شد. همهٔ قطعه‌ها سر جایشان بود. طلای باختر از جنگ‌ها دست‌نخورده جان به در برده بود — چون چند تن رازی را نگه داشتند.',
            ps: 'په ۲۰۰۳ کې خزانه پرانستل شوه او خزانه بیا ټوټه په ټوټه وشمېرل شوه. هره ټوټه پر خپل ځای وه. د باختر سره زر له جګړو بشپړ ژوندي پاتې شوي وو — ځکه څو کسانو یو راز وساته.',
          },
          {
            en: 'Since then the gold has toured the great museums of the world and come home again — an ambassador in gold for a country most visitors thought they knew.',
            fa: 'از آن زمان طلا در موزیم‌های بزرگ جهان گشته و دوباره به خانه بازگشته است — سفیری از طلا برای کشوری که بیشتر بازدیدکنندگان می‌پنداشتند می‌شناسندش.',
            ps: 'له هغه وخت راهیسې سره زر د نړۍ په لویو موزیمونو کې ګرځېدلي او بیا کور ته راغلي دي — د یوه هېواد لپاره طلایي سفیر چې ډېرو لیدونکو ګومان کاوه پېژني یې.',
          },
        ],
        image: {
          src: worldMedia('tillya-tepe/s4.webp'),
          credit: P('Toño', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Exhibit_banner_-_Afghanistan_Hidden_Treasures_from_the_National_Museum,_Kabul.jpg'),
          caption: {
            en: 'The banner of the touring Hidden Treasures exhibition, 2008 — the world tour that followed the recount. A banner, not the inventory itself.',
            fa: 'بنر نمایشگاه سیار «گنجینه‌های پنهان»، ۲۰۰۸ — سفر جهانی پس از بازشماری. بنر است، نه خود فهرست.',
            ps: 'د ګرځنده «پټې خزانې» نندارتون بیرغ، ۲۰۰۸ — هغه نړیوال سفر چې له بیا شمېرنې وروسته شو. بیرغ دی، نه پخپله نوملړ.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('tillya-tepe/closer.webp'),
      credit: P('H Sinica', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Tillya_Tepe_crown.jpg'),
      caption: {
        en: 'The foldable crown of Tillya Tepe. Nomad goldsmiths made it to pack flat for the road — a crown built for a people who lived moving.',
        fa: 'تاج تاشوی طلا تپه. زرگران کوچ‌نشین آن را چنان ساختند که برای راه تخت بسته شود — تاجی ساخته‌شده برای مردمی که در حرکت می‌زیستند.',
        ps: 'د طلا تپې قاتېدونکی تاج. کوچي زرګرانو هغه داسې جوړ کړ چې د لارې لپاره هموار وتړل شي — یو تاج د هغه ولس لپاره جوړ شوی چې په خوځښت کې یې ژوند کاوه.',
      },
    },
    facts: [
      {
        text: { en: 'The six graves held about 20,600 pieces of gold — crowns, coins, mirrors, jewellery.', fa: 'شش گور نزدیک به ۲۰٬۶۰۰ قطعه طلا داشت — تاج‌ها، سکه‌ها، آینه‌ها و زیورها.', ps: 'شپږو قبرونو شاوخوا ۲۰٬۶۰۰ د سرو زرو ټوټې لرلې — تاجونه، سکې، هندارې او ګاڼې.' },
        source: 'National Geographic — the Bactrian Gold',
      },
      {
        text: { en: 'Hidden in a Kabul bank vault in 1989, the treasure was found intact when the vault reopened in 2003.', fa: 'گنجینه که در ۱۹۸۹ در خزانهٔ بانکی در کابل پنهان شد، هنگام بازگشایی خزانه در ۲۰۰۳ دست‌نخورده یافت شد.', ps: 'خزانه چې په ۱۹۸۹ کې د کابل د یوه بانک په خزانه کې پټه شوه، په ۲۰۰۳ کې د خزانې په بیا پرانستلو کې بشپړه وموندل شوه.' },
        source: 'Smithsonian Magazine — Lost & Found',
      },
      {
        text: { en: 'The graves date to the 1st century BC – 1st century AD and were excavated in 1978.', fa: 'گورها از قرن اول پیش از میلاد تا قرن اول میلادی‌اند و در ۱۹۷۸ کاویده شدند.', ps: 'قبرونه له لومړۍ مخزېږد پېړۍ تر لومړۍ میلادي پېړۍ پورې دي او په ۱۹۷۸ کې وکېندل شول.' },
        source: 'Wikipedia — Tillya Tepe, citing the excavation reports',
      },
    ],
    sources: [
      { label: 'National Geographic — Discoveries: Bactrian Gold', url: 'https://www.nationalgeographic.com/history/history-magazine/article/discoveries-bactrian-gold-afghanistan-silk-road' },
      { label: 'Smithsonian Magazine — Lost & Found', url: 'https://www.smithsonianmag.com/arts-culture/lost-found-7605081/' },
      { label: 'Wikipedia — Tillya Tepe', url: 'https://en.wikipedia.org/wiki/Tillya_Tepe' },
    ],
    credits: [
      'Hero and detail photographs (crown): H Sinica — CC BY-SA 2.0 — via Wikimedia Commons.',
      'Necklace photograph: Artacoana — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section photographs: Ninaras — CC BY 4.0; Toño — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['ai-khanoum', 'rumi-of-balkh', 'bamiyan'],
  },
  {
    slug: 'rumi-of-balkh',
    sections: [
      {
        heading: { en: 'Born in Balkh', fa: 'زادهٔ بلخ', ps: 'په بلخ کې زېږېدلی' },
        body: [
          {
            en: 'Jalaluddin was born in Balkh on 30 September 1207, when the city was a jewel of learning. His own name carries the proof: al-Balkhi — “the one from Balkh”. Encyclopaedia Britannica gives Balkh as his birthplace.',
            fa: 'جلال‌الدین در ۳۰ سپتمبر ۱۲۰۷ در بلخ زاده شد، وقتی شهر گوهری از دانش بود. نام خودش سند را بر دوش دارد: البلخی — «آن که از بلخ است». دانشنامهٔ بریتانیکا بلخ را زادگاهش می‌داند.',
            ps: 'جلال الدین د ۱۲۰۷ د سپتمبر په ۳۰مه په بلخ کې وزېږېد، کله چې ښار د پوهې ګوهر و. خپل نوم یې ثبوت پر اوږو لري: البلخي — «هغه چې له بلخ څخه دی». د بریتانیکا پوهنغونډ بلخ د هغه زېږونځای بولي.',
          },
          {
            en: 'Honesty, as this world practises it: a minority of scholars suggest Wakhsh, in today’s Tajikistan. The mainstream — Britannica, and the poet’s own name — says Balkh. We print Balkh, and we print this note.',
            fa: 'صداقت، چنان‌که این جهان روا می‌دارد: اقلیتی از پژوهشگران وخش را در تاجیکستان امروز پیشنهاد می‌کنند. جریان اصلی — بریتانیکا و نام خود شاعر — بلخ می‌گوید. ما بلخ را چاپ می‌کنیم و این یادداشت را هم.',
            ps: 'رښتیا، لکه څنګه چې دا نړۍ یې کوي: لږکي څېړونکي وخش وړاندیز کوي، د نن په تاجیکستان کې. اصلي جریان — بریتانیکا او د شاعر خپل نوم — بلخ وايي. موږ بلخ چاپوو، او دا یادښت هم.',
          },
        ],
        image: {
          src: worldMedia('rumi-of-balkh/s2.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Haji_Piada_no_gunbad_Balkh_Mazar-e_Sharif_Afghanistan.jpg'),
          caption: {
            en: 'The entrance and grave marker of Haji Piada (Noh Gonbad) at Balkh, the city of Rumi\'s birth — the mosque behind it was built some three centuries before he was born. It is not a Rumi site; it is his home city\'s antiquity.',
            fa: 'دروازه و سنگ قبر حاجی پیاده (نه‌گنبد) در بلخ، شهر زادگاه رومی — مسجد پشت آن نزدیک سه قرن پیش از زادن او ساخته شد. جای رومی نیست؛ کهنگی شهر زادگاه اوست.',
            ps: 'په بلخ کې د حاجي پیاده (نه ګنبد) دروازه او د قبر ډبره، د رومي د زېږېدو ښار — تر شا یې جومات د هغه له زېږېدو نږدې درې پېړۍ دمخه جوړ شوی. د رومي ځای نه دی؛ د هغه د زېږېدو د ښار لرغونوالی دی.',
          },
        },
      },
      {
        heading: { en: 'The long walk west', fa: 'راه دراز به سوی غرب', ps: 'لوېدیځ ته اوږد تګ' },
        body: [
          {
            en: 'War pushed the family west. The boy from Balkh walked thousands of miles with his father — through Nishapur, Baghdad, Mecca and Damascus — until the family settled in Konya, in Anatolia.',
            fa: 'جنگ خانواده را به غرب راند. پسر بلخ با پدرش هزاران میل پیاده رفت — از نیشابور، بغداد، مکه و دمشق — تا خانواده در قونیه در آناتولی ساکن شد.',
            ps: 'جګړې کورنۍ لوېدیځ ته وشړله. د بلخ هلک له خپل پلار سره زرګونه میله پلی لاړ — له نیشاپور، بغداد، مکې او دمشق څخه — تر څو چې کورنۍ په اناتولیا کې په قونیه کې مېشته شوه.',
          },
          {
            en: 'There, a wandering holy man named Shams of Tabriz set the young scholar’s heart on fire — and the teacher of law became a poet of love. His grief and joy poured out as verse.',
            fa: 'آنجا، مردی مقدس و سرگردان به نام شمس تبریزی دل دانشمند جوان را آتش زد — و استاد شریعت شاعر عشق شد. اندوه و شادی‌اش چون شعر بیرون ریخت.',
            ps: 'هلته، یوه ګرځنده مقدس سړي چې شمس تبریزي نومېده د ځوان عالم زړه وسوځاوه — او د شریعت استاد د مینې شاعر شو. غم او خوښي یې د شعر په توګه راووتل.',
          },
        ],
        image: {
          src: worldMedia('rumi-of-balkh/s3.webp'),
          credit: P('Dosseman', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Konya_Semsi_Tebrizi_mosque_and_mausoleum_3756.jpg'),
          caption: {
            en: 'The mosque and mausoleum of Shams-i Tabrizi in Konya, 2008 — the city where the long walk ended, and the shrine of the friend this section tells of.',
            fa: 'مسجد و آرامگاه شمس تبریزی در قونیه، ۲۰۰۸ — شهری که راه دراز در آن پایان یافت، و زیارت آن دوست که این بخش از او می‌گوید.',
            ps: 'په قونیه کې د شمس تبریزي جومات او مقبره، ۲۰۰۸ — هغه ښار چې اوږد مزل پکې پای ته ورسېد، او د هغه ملګري زیارت چې دا برخه یې کیسه کوي.',
          },
        },
      },
      {
        heading: { en: 'The Masnavi', fa: 'مثنوی', ps: 'مثنوي' },
        body: [
          {
            en: 'His Masnavi — six books, some 26,000 couplets of stories and wisdom — is often called “the Quran in Persian”. His Divan of Shams is an ocean of lyric poetry about love and God.',
            fa: 'مثنوی‌اش — شش کتاب، نزدیک به ۲۶٬۰۰۰ بیت از داستان و حکمت — اغلب «قرآن در زبان فارسی» خوانده می‌شود. دیوان شمسش اقیانوسی از شعر غنایی دربارهٔ عشق و خداست.',
            ps: 'د هغه مثنوي — شپږ کتابونه، شاوخوا ۲۶٬۰۰۰ بیتونه د کیسو او حکمت — ډېر ځله «په فارسي کې قرآن» بلل کېږي. د شمس دیوان یې د مینې او خدای په اړه د غنایي شعر سمندر دی.',
          },
          {
            en: 'You can read the Masnavi free in this world’s Reading Room — in the classic public-domain translation of E. H. Whinfield (1898), printed here with its source.',
            fa: 'مثنوی را می‌توانید در اتاق مطالعهٔ این جهان رایگان بخوانید — در ترجمهٔ کلاسیک مالکیت عمومی ای. اچ. وینفیلد (۱۸۹۸)، که اینجا با منبعش آمده است.',
            ps: 'مثنوي د دې نړۍ د لوستلو په خونه کې وړیا لوستلی شئ — د ای. اچ. وینفیلډ په کلاسیک عامه مالکیت ژباړه کې (۱۸۹۸)، چې دلته په خپلې سرچینې سره راغلې ده.',
          },
        ],
        image: {
          src: worldMedia('rumi-of-balkh/s1.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rowza_Shrine_Hazrat_Ali_Mazar-e_Sharif_Afghanistan.jpg'),
          caption: {
            en: 'Inside the Rowza shrine in Mazar-i-Sharif — its tiled vault, in Balkh province, the land of Rumi\'s birth.',
            fa: 'درون زیارت روضه در مزار شریف — طاق کاشی‌کاری‌اش، در ولایت بلخ، سرزمین زادگاه رومی.',
            ps: 'په مزار شریف کې د روضې زیارت دننه — ټایل شوی چت یې، په بلخ ولایت کې، د رومي د زېږېدو ځمکه.',
          },
        },
      },
      {
        heading: { en: 'The most-read poet on Earth', fa: 'خوانده‌شده‌ترین شاعر زمین', ps: 'د ځمکې تر ټولو ډېر لوستل شوی شاعر' },
        body: [
          {
            en: 'Eight hundred years after his death, this son of Balkh is the best-selling poet in America — reported first by the Christian Science Monitor in 1997 and confirmed since by the University of Georgia’s reporting.',
            fa: 'هشتصد سال پس از مرگش، این فرزند بلخ پرفروش‌ترین شاعر آمریکاست — نخست در ۱۹۹۷ از سوی کریسچن ساینس مانیتور گزارش شد و از آن پس گزارش پوهنتون جورجیا آن را تأیید کرد.',
            ps: 'له مړینې اته سوه کاله وروسته، د بلخ دا زوی په امریکا کې تر ټولو ډېر پلورل کېدونکی شاعر دی — لومړی په ۱۹۹۷ کې د کریسچن ساینس مانیټر راپور ورکړ او وروسته د جورجیا پوهنتون راپور هغه تایید کړ.',
          },
          {
            en: 'He left Balkh as a boy and never returned. But the Masnavi carries his first home in every line: its language, its faith, its dust. Balkh is where the world’s favourite poet begins.',
            fa: 'در کودکی بلخ را ترک کرد و هرگز بازنگشت. اما مثنوی نخستین خانه‌اش را در هر سطر با خود دارد: زبانش را، ایمانش را، خاکش را. بلخ جایی است که محبوب‌ترین شاعر جهان از آن آغاز می‌شود.',
            ps: 'په ماشومتوب کې یې بلخ پرېښود او هېڅکله بېرته را نه ګرځېد. خو مثنوي یې لومړی کور په هره کرښه کې له ځان سره لري: ژبه یې، ایمان یې، خاوره یې. بلخ هغه ځای دی چې د نړۍ د خوښې شاعر ورڅخه پیلېږي.',
          },
        ],
        image: {
          src: worldMedia('rumi-of-balkh/s4.webp'),
          credit: P('Metropolitan Museum of Art', 'CC0', 'https://commons.wikimedia.org/wiki/File:Masnavi_of_Jalal-al_Din_Rumi_MET_DP299178.jpg'),
          caption: {
            en: 'A folio from an illustrated Masnavi manuscript of 1488–89 (Metropolitan Museum of Art) — the book the world reads.',
            fa: 'برگی از نسخهٔ مصور مثنوی از ۱۴۸۸–۸۹ (موزیم متروپولیتن هنر) — کتابی که جهان می‌خواند.',
            ps: 'د ۱۴۸۸–۸۹ له یوه انځور شوي مثنوي څخه یوه پاڼه (د میټروپولیټن هنر موزیم) — هغه کتاب چې نړۍ یې لولي.',
          },
        },
      },
    ],
    closer: {
      src: worldMedia('rumi-of-balkh/closer.webp'),
      credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rowza_Shrine_Hazrat_Ali_Mazar-e_Sharif_Afghanistan.jpg'),
      caption: {
        en: 'Tilework of the Rowza shrine, Mazar-i-Sharif. Rumi was born in this province in 1207; the photograph shows his homeland today, not the poet — no portrait of him survives.',
        fa: 'کاشی‌کاری زیارت روضه، مزار شریف. رومی در ۱۲۰۷ در این ولایت زاده شد؛ عکس سرزمین او را امروز نشان می‌دهد، نه خود شاعر را — هیچ پرتره‌ای از او نمانده است.',
        ps: 'د روضې د زیارت ټایل کار، مزار شریف. رومي په ۱۲۰۷ کې په دې ولایت کې وزېږېد؛ انځور نن د هغه ټاټوبی ښيي، نه پخپله شاعر — د هغه هېڅ انځور نه دی پاتې.',
      },
    },
    facts: [
      {
        text: { en: 'Rumi was born on 30 September 1207 in Balkh, and died on 17 December 1273 in Konya.', fa: 'رومی در ۳۰ سپتمبر ۱۲۰۷ در بلخ زاده شد و در ۱۷ دسمبر ۱۲۷۳ در قونیه درگذشت.', ps: 'رومي د ۱۲۰۷ د سپتمبر په ۳۰مه په بلخ کې وزېږېد او د ۱۲۷۳ د ډسمبر په ۱۷مه په قونیه کې مړ شو.' },
        source: 'Encyclopaedia Britannica — Rumi',
      },
      {
        text: { en: 'The Masnavi runs to six books and some 26,000 couplets.', fa: 'مثنوی شش کتاب و نزدیک به ۲۶٬۰۰۰ بیت دارد.', ps: 'مثنوي شپږ کتابونه او شاوخوا ۲۶٬۰۰۰ بیتونه لري.' },
        source: 'Encyclopaedia Britannica — Rumi',
      },
      {
        text: { en: 'He is the best-selling poet in the United States — a title first reported in 1997 and still cited today.', fa: 'او پرفروش‌ترین شاعر ایالات متحده است — عنوانی که نخست در ۱۹۹۷ گزارش شد و هنوز امروز یاد می‌شود.', ps: 'هغه په متحده ایالاتو کې تر ټولو ډېر پلورل کېدونکی شاعر دی — هغه سرلیک چې لومړی په ۱۹۹۷ کې راپور شو او نن هم یادېږي.' },
        source: 'University of Georgia / NEH reporting; Christian Science Monitor (1997)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Rumi', url: 'https://www.britannica.com/biography/Rumi' },
      { label: 'University of Georgia — Rumi, best-selling poet in the U.S.', url: 'https://www.franklin.uga.edu/news/stories/2013/negotiations-verse' },
    ],
    credits: [
      'Hero photograph (Blue Mosque, Mazar-i-Sharif): ISAF Headquarters Public Affairs Office — CC BY 2.0 — via Wikimedia Commons.',
      'Section and detail photographs (Rowza shrine): AhmadElhan — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photographs: Dosseman — CC BY-SA 4.0; Metropolitan Museum of Art — CC0 — via Wikimedia Commons.',
    ],
    related: ['tillya-tepe', 'nowruz', 'ai-khanoum'],
  },
  {
    slug: 'the-national-anthem',
    audio: ANTHEM_TRACKS,
    sections: [
      {
        heading: { en: 'A song from 1919', fa: 'ترانه‌ای از ۱۹۱۹', ps: 'له ۱۹۱۹ یوه سندره' },
        body: [
          {
            en: 'The oldest anthem on this page was not written for a government at all. Ustad Qasim — the court musician of King Amanullah, and the teacher of a generation of Afghan masters — composed Qal\'a-yi Islām, Qalb-i Āsiyā, "Fortress of Islam, Heart of Asia", in 1919, the year Afghanistan won its independence.',
            fa: 'کهن‌ترین سرود این صفحه اصلاً برای یک حکومت نوشته نشده بود. استاد قاسم — موسیقی‌دان دربار شاه امان‌الله و استاد یک نسل از استادان افغان — «قلعهٔ اسلام، قلب آسیا» را در ۱۹۱۹ ساخت، همان سالی که افغانستان استقلالش را به دست آورد.',
            ps: 'د دې پاڼې تر ټولو زوړ سرود اصلاً د یوه حکومت لپاره نه و لیکل شوی. استاد قاسم — د شاه امان‌الله د دربار موسیقار، او د افغان استادانو د یوه نسل ښوونکی — «قلعه اسلام، قلب آسیا» په ۱۹۱۹ کې جوړ کړ، هماغه کال چې افغانستان خپله خپلواکي وګټله.',
          },
          {
            en: 'The song waited more than seventy years for its turn. In 1992 it became the anthem of the new government in Kabul, fell silent when music itself was banned, and returned in 2002 to serve until 2006. You can hear it in the listening shelf of this world, exactly as the Rubab story has always carried it: a computer rendering of a 1919 composition, from its maker\'s public-domain music.',
            fa: 'این ترانه بیش از هفتاد سال منتظر نوبتش ماند. در ۱۹۹۲ سرود حکومت تازهٔ کابل شد، وقتی خود موسیقی ممنوع شد خاموش گشت، و در ۲۰۰۲ بازگشت تا ۲۰۰۶ خدمت کند. آن را در تاقچهٔ شنیداری این جهان می‌شنوید، دقیقاً چنان‌که داستان رباب همیشه حملش کرده است: اجرایی رایانه‌ای از ساخته‌ای از ۱۹۱۹، از موسیقیِ مالکیت‌عمومیِ سازنده‌اش.',
            ps: 'دا سندره له اویاوو ډېر کاله خپل وار ته منتظره پاتې شوه. په ۱۹۹۲ کې د کابل د نوي حکومت سرود شو، کله چې موسیقي پخپله بنده شوه چوپ شو، او په ۲۰۰۲ کې راستون شو چې تر ۲۰۰۶ پورې خدمت وکړي. هغه د دې نړۍ د اورېدو په تاقچه کې اورئ، دقیقاً لکه څنګه چې د رباب کیسې تل وړی دی: د ۱۹۱۹ د یوه جوړښت کمپیوټري اجرا، د جوړوونکي له عامه ملکیت موسیقۍ څخه.',
          },
        ],
        image: {
          src: worldMedia('the-national-anthem/s1.webp'),
          credit: P('National Archives of Afghanistan', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Ustad_Qasim_at_the_British_embassy,_circa_1917.jpg'),
          caption: {
            en: 'Ustad Qasim at the British embassy, about 1917 — the composer himself, two years before the song of 1919.',
            fa: 'استاد قاسم در سفارت بریتانیا، حدود ۱۹۱۷ — خود آهنگساز، دو سال پیش از ترانهٔ ۱۹۱۹.',
            ps: 'استاد قاسم په برتانوي سفارت کې، شاوخوا ۱۹۱۷ — پخپله کمپوزر، د ۱۹۱۹ له سندرې دوه کاله دمخه.',
          },
        },
      },
      {
        heading: { en: 'The anthems between', fa: 'سرودهای میانی', ps: 'منځني سرودونه' },
        body: [
          {
            en: 'Before Qasim\'s song, and after it, the state sang other tunes. The kingdom\'s first anthem, from 1926, had no words at all — a royal salute composed by Khalid Rajab Bey, a Turkish musician working in Kabul. In 1943 a new anthem arrived, with music by Mohammed Farukh; it served the kingdom for thirty years, until 1973. Both are in the player below.',
            fa: 'پیش از ترانهٔ قاسم، و پس از آن، دولت آهنگ‌های دیگری خواند. نخستین سرود پادشاهی، از ۱۹۲۶، اصلاً کلام نداشت — سلامی شاهانه ساختهٔ خالد رجب‌بی، موسیقی‌دان ترکی که در کابل کار می‌کرد. در ۱۹۴۳ سرود تازه‌ای آمد، با موسیقی محمد فاروق؛ سی سال، تا ۱۹۷۳، به پادشاهی خدمت کرد. هر دو در پخش‌کنندهٔ زیر هست.',
            ps: 'د قاسم له سندرې مخکې، او وروسته، دولت نورې نغمې وویلې. د پاچاهۍ لومړی سرود، له ۱۹۲۶، هېڅ کلام نه درلود — یو شاهي سلام چې خالد رجب بې، په کابل کې کار کوونکي ترکي موسیقار، جوړ کړی و. په ۱۹۴۳ کې نوی سرود راغی، د محمد فاروخ په موسیقۍ؛ دېرش کاله، تر ۱۹۷۳ پورې، یې پاچاهۍ ته خدمت وکړ. دواړه لاندې په غږوونکي کې دي.',
          },
          {
            en: 'And twice in the century the anthem fell completely silent: in the years when music was banned outright, a country famous for its songs had no official song at all. The silence is part of the anthem\'s story too.',
            fa: 'و دو بار در این قرن سرود کاملاً خاموش شد: در سال‌هایی که موسیقی یکسره ممنوع بود، کشوری مشهور به ترانه‌هایش هیچ ترانهٔ رسمی نداشت. این خاموشی نیز بخشی از داستان سرود است.',
            ps: 'او په دې پېړۍ کې دوه ځله سرود بشپړ چوپ شو: په هغو کلونو کې چې موسیقي بېخي بنده وه، هغه هېواد چې په سندرو مشهور دی هېڅ رسمي سندره نه درلوده. دا چوپتیا هم د سرود د کیسې برخه ده.',
          },
          {
            en: 'One more anthem belongs in this telling. When the monarchy fell in 1973, the republic sang its own anthem until 1978 \u2014 and it survives whole: the United States Navy Band\'s performance of it plays on this world\'s Music page, where the full anthem shelf stands in order.',
            fa: 'یک سرود دیگر هم در این روایت جای دارد. وقتی در ۱۹۷۳ پادشاهی پایان یافت، جمهوری تا ۱۹۷۸ سرود خود را خواند \u2014 و آن کامل مانده است: اجرای گروه موسیقی نیروی دریایی ایالات متحده از آن در صفحهٔ موسیقی این جهان پخش می‌شود، جایی که تمام قفسهٔ سرودها به ترتیب ایستاده است.',
            ps: 'یو بل سرود هم په دې بیان کې ځای لري. کله چې په ۱۹۷۳ کې پادشاهي پای ته ورسېده، جمهوریت تر ۱۹۷۸ پورې خپل سرود وایه u۲۰۱۴ او هغه بشپړ پاتې دی: د متحده ایالاتو د سمندري ځواک د موسیقۍ ډلې اجرا یې د دې نړۍ د موسیقۍ په پاڼه کې غږېږي، چېرته چې د سرودونو بشپړه تاقچه په ترتیب ولاړه ده.',
          },
        ],
        image: {
          src: worldMedia('the-national-anthem/s2.webp'),
          credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:King_Amanullah_Khan.jpg'),
          caption: {
            en: 'King Amanullah — the king whose reign produced the first royal anthem of 1926.',
            fa: 'شاه امان‌الله — شاهی که دورانش نخستین سرود شاهی ۱۹۲۶ را پدید آورد.',
            ps: 'پاچا امان‌الله — هغه پاچا چې واکمنۍ یې د ۱۹۲۶ لومړی شاهي سرود رامنځته کړ.',
          },
        },
      },
      {
        heading: { en: 'Millī Surūd — the anthem of 2006', fa: 'ملی سرود — سرود ۲۰۰۶', ps: 'ملي سرود — د ۲۰۰۶ سرود' },
        body: [
          {
            en: 'In May 2006 a Loya Jirga adopted a new anthem: Millī Surūd, "National Anthem". The constitution itself set its shape — it must be in Pashto, it must carry the words Allahu Akbar, God is Greatest, and it must name the peoples of Afghanistan one by one. The poet Abdul Bari Jahani wrote the words; the composer Babrak Wassa wrote the music.',
            fa: 'در می ۲۰۰۶ لویه جرگه سرود تازه‌ای را پذیرفت: «ملی سرود». قانون اساسی خودش شکلش را تعیین کرده بود — باید به پشتو باشد، باید کلمات الله اکبر را داشته باشد، و باید مردم افغانستان را یک‌به‌یک نام ببرد. شاعر عبدالباری جهانی کلمات را نوشت؛ آهنگساز ببرک واسا موسیقی را ساخت.',
            ps: 'د ۲۰۰۶ په می کې لویې جرګې نوی سرود ومانه: «ملي سرود». اساسي قانون پخپله یې بڼه ټاکلې وه — باید په پښتو وي، باید د الله اکبر کلمې ولري، او باید د افغانستان خلک یو په یو ونوموي. شاعر عبد الباري جهاني کلمې ولیکلې؛ کمپوزر ببرک واسا موسیقي جوړه کړه.',
          },
          {
            en: 'The recording in the player is the United States Navy Band\'s — a performance by a US government band, free for anyone to use. Be clear about what that covers: the performance is public property; the song itself belongs to its makers, two living Afghan artists, and this page honours that. Since 2021 a different anthem is used in Kabul; Millī Surūd remains the anthem of the republic years, and Afghans abroad still stand for it.',
            fa: 'ضبط در پخش‌کننده از گروه موسیقی نیروی دریایی ایالات متحده است — اجرایی از یک گروه حکومتی آمریکا، آزاد برای استفادهٔ هر کس. روشن باشید این چه چیزی را پوشش می‌دهد: اجرا ملک عموم است؛ خود ترانه از آنِ سازندگانش است، دو هنرمند زندهٔ افغان، و این صفحه آن را پاس می‌دارد. از ۲۰۲۱ در کابل سرود دیگری به کار می‌رود؛ ملی سرود سرود سال‌های جمهوری می‌ماند، و افغان‌های بیرون از کشور هنوز برایش برمی‌خیزند.',
            ps: 'په غږوونکي کې ثبت د متحده ایالاتو د سمندري ځواک د بڼډ دی — د یوه امریکایي حکومتي بڼډ اجرا، د هر چا د کارونې لپاره آزاده. روښانه اوسئ چې دا څه پوښي: اجرا عامه ملکیت دی؛ سندره پخپله د جوړوونکو ده، دوه ژوندي افغان هنرمندان، او دا پاڼه یې درناوی کوي. له ۲۰۲۱ راهیسې په کابل کې بل سرود کارېږي؛ ملي سرود د جمهوریت د کلونو سرود پاتې دی، او بهر افغانان اوس هم ورته ولاړېږي.',
          },
        ],
        image: {
          src: worldMedia('the-national-anthem/s3.webp'),
          credit: P('De Caesius', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Babrak_Wassa_2012.jpg'),
          caption: {
            en: 'Babrak Wassa in 2012 — the composer of Millī Surūd\'s music, one of the anthem\'s two living creators.',
            fa: 'ببرک واسا در ۲۰۱۲ — آهنگساز موسیقی ملی سرود، یکی از دو آفرینندهٔ زندهٔ سرود.',
            ps: 'ببرک واسا په ۲۰۱۲ کې — د ملي سرود د موسیقۍ کمپوزر، د سرود له دوو ژوندیو جوړوونکو څخه یو.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'Ustad Qasim composed "Fortress of Islam, Heart of Asia" in 1919; it served as national anthem in 1992–1996 and again in 2002–2006.', fa: 'استاد قاسم «قلعهٔ اسلام، قلب آسیا» را در ۱۹۱۹ ساخت؛ در ۱۹۹۲–۱۹۹۶ و دوباره در ۲۰۰۲–۲۰۰۶ سرود ملی بود.', ps: 'استاد قاسم «قلعه اسلام، قلب آسیا» په ۱۹۱۹ کې جوړ کړ؛ په ۱۹۹۲–۱۹۹۶ او بیا په ۲۰۰۲–۲۰۰۶ کې ملي سرود و.' },
        source: 'Wikipedia — National anthems of Afghanistan',
      },
      {
        text: { en: 'Millī Surūd was adopted in May 2006 — words by Abdul Bari Jahani, music by Babrak Wassa — after the constitution required an anthem in Pashto naming the country\'s peoples.', fa: 'ملی سرود در می ۲۰۰۶ پذیرفته شد — کلمات از عبدالباری جهانی، موسیقی از ببرک واسا — پس از آن‌که قانون اساسی سرودی به پشتو خواست که مردم کشور را نام ببرد.', ps: 'ملي سرود د ۲۰۰۶ په می کې ومانل شو — کلمې د عبد الباري جهاني، موسیقي د ببرک واسا — وروسته له هغه چې اساسي قانون په پښتو سرود وغوښت چې د هېواد خلک ونوموي.' },
        source: 'Wikipedia — National anthem of the Islamic Republic of Afghanistan',
      },
      {
        text: { en: 'The Navy Band recording in the player is a US government performance in the public domain; the composition and words belong to their living creators.', fa: 'ضبط گروه نیروی دریایی در پخش‌کننده اجرایی حکومتی آمریکا در مالکیت عمومی است؛ آهنگ و کلمات از آنِ آفرینندگان زندهٔ آن‌هاست.', ps: 'په غږوونکي کې د سمندري بڼډ ثبت یوه امریکایي حکومتي اجرا ده چې عامه ملکیت ده؛ کمپوز او کلمې د ژوندیو جوړوونکو دي.' },
        source: 'Wikimedia Commons — file page for the recording',
      },
    ],
    sources: [
      { label: 'Wikipedia — National anthems of Afghanistan', url: 'https://en.wikipedia.org/wiki/National_anthem_of_Afghanistan' },
      { label: 'Wikipedia — National anthem of the Islamic Republic of Afghanistan', url: 'https://en.wikipedia.org/wiki/National_anthem_of_the_Islamic_Republic_of_Afghanistan' },
    ],
    credits: [
      'Recording: First royal anthem, 1926–1943 — instrumental, by Khalid Rajab Bey — public domain.',
      'Recording: Kingdom anthem, 1943–1973 — music by Mohammed Farukh — public domain.',
      'Recording: Millī Surūd, performed by the United States Navy Band — public domain performance; composition and words © Abdul Bari Jahani and Babrak Wassa.',
      'Photograph: Rylan K. Albright (U.S. armed forces) — CC BY 2.0 — via Wikimedia Commons.',
      'Section photographs: National Archives of Afghanistan — public domain; King Amanullah portrait — public domain; De Caesius — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    closer: {
      src: worldMedia('the-national-anthem/closer.webp'),
      credit: P('Rylan K. Albright (U.S. armed forces)', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Afghan_rubab.jpg'),
      caption: {
        en: 'The rubab — the instrument Afghan musicians call the king of instruments — carried the country\'s songs long before any anthem was written down.',
        fa: 'رباب — سازی که موسیقی‌دانان افغان شاه سازها می‌خوانندش — ترانه‌های کشور را مدت‌ها پیش از آن‌که سرودی نوشته شود حمل می‌کرد.',
        ps: 'رباب — هغه اله چې افغان موسیقاران یې د سازونو پاچا بولي — د هېواد سندرې یې ډېر مخکې له هغه وړې چې کوم سرود ولیکل شي.',
      },
    },
    related: ['the-tricolour', 'rubab', 'maiwand-and-malalai'],
  },
  {
    slug: 'the-tricolour',
    sections: [
      {
        heading: { en: 'Born in the decade of independence', fa: 'زادهٔ دههٔ استقلال', ps: 'د خپلواکۍ په لسیزه کې زېږېدلی' },
        body: [
          {
            en: 'Afghanistan\'s black, red and green tricolour arrived in 1928, in the reign of King Amanullah — the king who had won the country\'s independence in 1919 and spent the decade rebuilding it. The new flag stood for the new state: three vertical bands, and in the middle an emblem that has been redrawn many times since.',
            fa: 'سه‌رنگ سیاه، سرخ و سبز افغانستان در ۱۹۲۸ رسید، در پادشاهی شاه امان‌الله — شاهی که در ۱۹۱۹ استقلال کشور را به دست آورده بود و دهه را به بازسازی آن گذراند. پرچم تازه نشانهٔ دولت تازه بود: سه نوار عمودی، و در میان نشانی که از آن زمان بارها بازکشیده شده است.',
            ps: 'د افغانستان تور، سور او شین درې رنګه په ۱۹۲۸ کې راغی، د شاه امان‌الله په پاچاهۍ کې — هغه پاچا چې په ۱۹۱۹ کې یې د هېواد خپلواکي ګټلې وه او لسیزه یې د هغې په بیا رغونه تېره کړه. نوی بیرغ د نوي دولت نښه وه: درې عمودي پټې، او په منځ کې یو نښان چې له هغه وخت راهیسې ډېر ځله بیا کښل شوی دی.',
          },
        ],
        image: {
          src: worldMedia('the-tricolour/s1.webp'),
          credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Flag_of_Afghanistan_(2004%E2%80%932021).svg'),
          caption: {
            en: 'The tricolour in its 2004–2021 form: black, red and green, with the national emblem in white at the centre.',
            fa: 'سه‌رنگ در شکل ۲۰۰۴–۲۰۲۱ آن: سیاه، سرخ و سبز، با نشان ملی به سفید در مرکز.',
            ps: 'درې رنګه په خپل ۲۰۰۴–۲۰۲۱ شکل کې: تور، سور او شین، په منځ کې سپین ملي نښان.',
          },
        },
      },
      {
        heading: { en: 'What the colours are said to mean', fa: 'رنگ‌ها چه معنایی دارند — گفته می‌شود', ps: 'رنګونه څه معنا لري — ویل کېږي' },
        body: [
          {
            en: 'Ask an Afghan what the colours mean and you will hear the reading taught in schools: black for the dark, troubled past — the nineteenth century, when the country was a protected state caught between empires; red for the blood of those who fought for independence, above all in 1919; green for hope, and for the prosperity of the future.',
            fa: 'از یک افغان بپرسید رنگ‌ها چه معنایی دارند و خوانشی را می‌شنوید که در مکتب‌ها آموخته می‌شود: سیاه برای گذشتهٔ تاریک و پرآشوب — قرن نوزدهم، وقتی کشور دولتی تحت‌الحمایه بود گرفتار میان امپراتوری‌ها؛ سرخ برای خون کسانی که برای استقلال جنگیدند، بیش از همه در ۱۹۱۹؛ سبز برای امید، و برای آبادانی آینده.',
            ps: 'له یوه افغان څخه وپوښتئ چې رنګونه څه معنا لري او هغه لوست به واورئ چې په ښوونځیو کې ښوول کېږي: تور د تیاره، کړکېچن تېر لپاره — نولسمه پېړۍ، کله چې هېواد د امپراتوریو تر منځ نیول شوی تحت الحمایه دولت و؛ سور د هغو د وینې لپاره چې د خپلواکۍ لپاره وجنګېدل، تر ټولو ډېر په ۱۹۱۹ کې؛ شین د هیلې، او د راتلونکي د سوکالۍ لپاره.',
          },
          {
            en: 'This page prints those meanings as what they are — traditional attributions, carried by teachers and families for a century. No decree text from 1928 fixing the meanings survives, and other readings exist. The colours are older than any single explanation of them.',
            fa: 'این صفحه این معناها را چنان‌که هستند چاپ می‌کند — نسبت‌های سنتی، که آموزگاران و خانواده‌ها یک قرن حمل کرده‌اند. هیچ متن فرمانی از ۱۹۲۸ که معناها را تثبیت کند نمانده است، و خوانش‌های دیگری هم هست. رنگ‌ها کهن‌تر از هر توضیح واحدی از آن‌هاست.',
            ps: 'دا پاڼه دا معناوې لکه څنګه چې دي چاپوي — دودیز نسبتونه، چې ښوونکو او کورنیو یوه پېړۍ وړي دي. له ۱۹۲۸ څخه هېڅ فرماني متن چې معناوې ټینګې کړي نه دی پاتې، او نور لوستونه هم شته. رنګونه تر هرې واحدې تشریح زاړه دي.',
          },
        ],
        image: {
          src: worldMedia('the-tricolour/s2.webp'),
          credit: P('DQttwo', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Afghan_flag_at_the_Arg.jpg'),
          caption: {
            en: 'The black, red and green tricolour flying at the Arg, the presidential palace in Kabul, 21 May 2019 — the colours in real cloth, as Afghans fly them.',
            fa: 'سه‌رنگ سیاه، سرخ و سبز در اهتزاز بر ارگ، کاخ ریاست‌جمهوری در کابل، ۲۱ می ۲۰۱۹ — رنگ‌ها در پارچهٔ واقعی، چنان‌که افغان‌ها برمی‌افرازند.',
            ps: 'تور، سور او شین درې رنګه پر ارګ په اهتزاز کې، په کابل کې ولسمشرۍ ماڼۍ، د ۲۰۱۹ د می ۲۱مه — رنګونه په رښتیني ټوکر کې، لکه څنګه چې افغانان یې پورته کوي.',
          },
        },
      },
      {
        heading: { en: 'The emblem in the middle', fa: 'نشانِ میان پرچم', ps: 'په منځ کې نښان' },
        body: [
          {
            en: 'Read the emblem slowly, the way it asks to be read. At the top, the Shahada — the declaration of faith — and the Takbir, Allahu Akbar, in a rising sun\'s rays. Below, a mosque with its mihrab and minbar, flanked by two flags. Under it, the year 1298 of the Solar Hijri calendar — 1919, the independence year — and the nation\'s name, wrapped in sheaves of wheat: the country\'s faith, its freedom and its bread, in one small drawing.',
            fa: 'نشان را آهسته بخوانید، چنان‌که می‌خواهد خوانده شود. در بالا، شهادتین — اعلام ایمان — و تکبیر، الله اکبر، در پرتوهای خورشیدی برآینده. در زیر، مسجدی با محراب و منبرش، در دو سو دو پرچم. زیر آن، سال ۱۲۹۸ هجری خورشیدی — ۱۹۱۹، سال استقلال — و نام ملت، پیچیده در خوشه‌های گندم: ایمان کشور، آزادی‌اش و نانش، در یک نقاشی خورد.',
            ps: 'نښان ورو ولولئ، لکه څنګه چې غواړي ولوستل شي. په سر کې، شهادت — د ایمان اعلان — او تکبیر، الله اکبر، د راپورته کېدونکي لمر په وړانګو کې. لاندې، یو جومات په خپل محراب او منبر، دواړو خواوو ته دوه بیرغونه. تر هغه لاندې، د لمریز هجري کال ۱۲۹۸ — ۱۹۱۹، د خپلواکۍ کال — او د ملت نوم، د غنمو په وږو کې نغښتی: د هېواد ایمان، خپلواکي او ډوډۍ یې، په یوه کوچني رسم کې.',
          },
          {
            en: 'Afghanistan has changed its flag more often than almost any country — by one count, the CIA\'s, nineteen flags in a century. Since August 2021, Kabul flies a white banner bearing the Shahada. The tricolour has not vanished: it still flies at the United Nations, at Afghan embassies, with Afghan teams at the Olympics, and in the hands of the diaspora — two flags for one country, and this page records both, plainly.',
            fa: 'افغانستان پرچمش را بیش از تقریباً هر کشور دیگری عوض کرده است — به یک شمارش، شمارش سیا، نوزده پرچم در یک قرن. از اگست ۲۰۲۱، کابل پرچم سفیدی با شهادتین برافراشته است. سه‌رنگ ناپدید نشده است: هنوز در سازمان ملل، در سفارت‌های افغانستان، با تیم‌های افغان در المپیک، و در دست‌های دیاسپورا برافراشته است — دو پرچم برای یک کشور، و این صفحه هر دو را، ساده، ثبت می‌کند.',
            ps: 'افغانستان خپل بیرغ تر نږدې هر هېواد ډېر بدل کړی دی — په یوه شمېرنه، د CIA په شمېرنه، په یوه پېړۍ کې نولس بیرغونه. له ۲۰۲۱ اګست راهیسې، کابل سپین بیرغ پورته کوي چې شهادت پرې دی. درې رنګه ورک شوی نه دی: اوس هم په ملګرو ملتونو کې، د افغانستان په سفارتونو کې، په المپیک کې له افغان لوبډلو سره، او د دیاسپورا په لاسونو کې رپېږي — دوه بیرغونه د یوه هېواد لپاره، او دا پاڼه دواړه، ساده، ثبتوي.',
          },
        ],
        image: {
          src: worldMedia('the-tricolour/s3.webp'),
          credit: P('Bahij Virtual Academy', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Emblem_of_Afghanistan_(2004%E2%80%932021).svg'),
          caption: {
            en: 'The national emblem in its standalone gold rendering. On the flag itself the emblem is borne in white — this is the emblem alone, not a detail of the flag.',
            fa: 'نشان ملی در پرداخت طلایی مستقلش. بر خود پرچم نشان به سفید نشسته است — این نشان به‌تنهایی است، نه جزئی از پرچم.',
            ps: 'ملي نښان په خپل خپلواک طلایي ډول کې. پر پخپله بیرغ نښان په سپین کې وي — دا یوازې نښان دی، نه د بیرغ جز.',
          },
        },
      },
      {
        heading: { en: 'Two flags today', fa: 'دو پرچمِ امروز', ps: 'نن دوه بیرغونه' },
        body: [
          {
            en: 'The white flag is older than its return. First adopted on 27 October 1997, it carries the Shahada — the declaration of faith — in black Thuluth calligraphy on a plain white field; its white, the Emirate states, stands for “purity of faith and government”. Restored on 15 August 2021, it is the flag the authorities in Kabul fly today.',
            fa: 'پرچم سفید از بازگشتش کهن‌تر است. نخست در ۲۷ اکتبر ۱۹۹۷ برگزیده شد و شهادتین — اعلام ایمان — را با خطاطی ثلث سیاه بر زمینه‌ای سفید و ساده دارد؛ سفیدی‌اش، چنان‌که امارت می‌گوید، نشانهٔ «پاکی ایمان و حکومت» است. در ۱۵ اگست ۲۰۲۱ بازگردانده شد و امروز پرچمی است که مسئولان در کابل برمی‌افرازند.',
            ps: 'سپین بیرغ له خپلې بېرته راتګ څخه زوړ دی. لومړی د ۱۹۹۷ د اکتوبر په ۲۷مه وټاکل شو او شهادت — د ایمان اعلان — په تور ثلث خط کې پر ساده سپین ډاګ لري؛ سپینوالی یې، لکه څنګه چې امارت وايي، د «ایمان او حکومت د پاکۍ» نښه ده. د ۲۰۲۱ د اګست په ۱۵مه بېرته راوستل شو او نن هغه بیرغ دی چې په کابل کې یې چارواکي پورته کوي.',
          },
          {
            en: 'The tricolour’s design family began under Amanullah in July 1928; its latest form was adopted on 19 August 2013 and is written into the 2004 Constitution. The United Nations has not accredited the Emirate’s government, and the tricolour still flies there — at many Afghan missions abroad, in international sport, and in the hands of the diaspora. Two flags, one country: this page gives each its dates and its flyers, and lets the record speak.',
            fa: 'خانوادهٔ طرح سه‌رنگ در جولای ۱۹۲۸، در زمان امان‌الله، آغاز شد؛ تازه‌ترین شکلش در ۱۹ اگست ۲۰۱۳ برگزیده شد و در قانون اساسی ۲۰۰۴ نوشته شده است. سازمان ملل حکومت امارت را به رسمیت نشناخته است و سه‌رنگ هنوز آنجا برافراشته است — در بسیاری از نمایندگی‌های افغانستان در بیرون، در ورزش بین‌المللی، و در دست‌های دیاسپورا. دو پرچم، یک کشور: این صفحه به هر یک تاریخش و برافرازندگانش را می‌دهد و می‌گذارد سند سخن بگوید.',
            ps: 'د درې رنګه د طرحې کورنۍ د ۱۹۲۸ په جولای کې، د امان‌الله په وخت کې، پیل شوه؛ وروستی شکل یې د ۲۰۱۳ د اګست په ۱۹مه وټاکل شو او د ۲۰۰۴ په اساسي قانون کې لیکل شوی دی. ملګرو ملتونو د امارت حکومت په رسمیت نه دی پېژندلی او درې رنګه اوس هم هلته رپېږي — په بهر کې د افغانستان په ډېرو استازولیو کې، په نړیوالو لوبو کې، او د دیاسپورا په لاسونو کې. دوه بیرغونه، یو هېواد: دا پاڼه هر یوه ته یې نېټه او پورته کوونکي ورکوي او پرېږدي چې سند وغږېږي.',
          },
        ],
        image: {
          src: worldMedia('the-tricolour/s4.webp'),
          credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Flag_of_the_Taliban.svg'),
          caption: {
            en: 'The white flag of the Islamic Emirate: the Shahada in black Thuluth script — first adopted in 1997, restored in 2021.',
            fa: 'پرچم سفید امارت اسلامی: شهادتین با خط ثلث سیاه — نخست در ۱۹۹۷ برگزیده و در ۲۰۲۱ بازگردانده شد.',
            ps: 'د اسلامي امارت سپین بیرغ: شهادت په تور ثلث خط کې — لومړی په ۱۹۹۷ کې وټاکل شو او په ۲۰۲۱ کې بېرته راوستل شو.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'The black-red-green tricolour was introduced under King Amanullah in 1928.', fa: 'سه‌رنگ سیاه-سرخ-سبز در ۱۹۲۸، در زمان شاه امان‌الله، معرفی شد.', ps: 'تور-سور-شین درې رنګه په ۱۹۲۸ کې، د شاه امان‌الله په وخت کې، وړاندې شو.' },
        source: 'Encyclopaedia Britannica / Wikipedia — Flag of Afghanistan',
      },
      {
        text: { en: 'The emblem carries the year 1298 in the Solar Hijri calendar — 1919 CE, the year of independence.', fa: 'نشان سال ۱۲۹۸ هجری خورشیدی را دارد — ۱۹۱۹ میلادی، سال استقلال.', ps: 'نښان د لمریز هجري ۱۲۹۸ کال لري — ۱۹۱۹ میلادي، د خپلواکۍ کال.' },
        source: 'Wikipedia — Flag of Afghanistan',
      },
      {
        text: { en: 'By the CIA World Factbook\'s count, Afghanistan has had some nineteen national flags in a century — more than any other country.', fa: 'به شمارش کتاب حقایق جهان سیا، افغانستان در یک قرن نزدیک نوزده پرچم ملی داشته است — بیش از هر کشور دیگر.', ps: 'د CIA د نړۍ د حقایقو کتاب په شمېرنه، افغانستان په یوه پېړۍ کې نږدې نولس ملي بیرغونه لرلي — تر هر بل هېواد ډېر.' },
        source: 'CIA World Factbook — via the wave-2 research bank (file 15)',
      },
    ],
    sources: [
      { label: 'Wikipedia — Flag of Afghanistan', url: 'https://en.wikipedia.org/wiki/Flag_of_Afghanistan' },
    ],
    credits: [
      'Flag image: Flag of Afghanistan (2004–2021) — Unknown author — Public domain — via Wikimedia Commons.',
      'Section photographs: DQttwo — CC BY-SA 4.0; Bahij Virtual Academy — public domain — via Wikimedia Commons.',
      'Section image (Two flags today): the flag of the Islamic Emirate — public domain — via Wikimedia Commons.',
    ],
    closer: {
      src: worldMedia('the-tricolour/closer.webp'),
      credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Flag_of_Afghanistan_(2004%E2%80%932021).svg'),
      caption: {
        en: 'The emblem at the flag\'s centre: the mosque, the rising sun, and the year 1298 — 1919.',
        fa: 'نشان در مرکز پرچم: مسجد، خورشید برآینده، و سال ۱۲۹۸ — ۱۹۱۹.',
        ps: 'د بیرغ په منځ کې نښان: جومات، راپورته کېدونکی لمر، او ۱۲۹۸ کال — ۱۹۱۹.',
      },
    },
    related: ['the-national-anthem', 'maiwand-and-malalai', 'graveyard-of-empires'],
  },
  {
    slug: 'maiwand-and-malalai',
    sections: [
      {
        heading: { en: 'The battle — what is fact', fa: 'نبرد — آنچه حقیقت است', ps: 'جګړه — څه چې حقیقت دی' },
        body: [
          {
            en: 'On 27 July 1880, on a plain near the village of Maiwand west of Kandahar, an Afghan army under Ayub Khan — some twelve thousand men — met a British-Indian brigade of about two and a half thousand. By the day\'s end the brigade was destroyed: more than nine hundred and fifty of its soldiers were dead, and the survivors fled toward Kandahar. It remains one of the worst defeats a British force ever suffered in Asia.',
            fa: 'در ۲۷ جولای ۱۸۸۰، در دشتی نزدیک قریهٔ میوند در غرب قندهار، لشکر افغان زیر فرمان ایوب‌خان — نزدیک دوازده هزار مرد — با یک بریگاد بریتانیایی-هندی نزدیک دو و نیم هزار تن روبه‌رو شد. تا پایان روز بریگاد نابود شده بود: بیش از نهصد و پنجاه تن از سربازانش مرده بودند، و بازماندگان به سوی قندهار گریختند. این شکست یکی از بدترین شکست‌هایی می‌ماند که نیروی بریتانیایی در آسیا متحمل شد.',
            ps: 'د ۱۸۸۰ د جولای په ۲۷مه، د کندهار لوېدیځ ته د میوند کلي ته نږدې په یوه ډګر کې، د ایوب خان تر مشرۍ لاندې افغان لښکر — نږدې دولس زره سړي — له یوه برتانوي-هندي بریګاډ سره مخ شو چې نږدې دوه نیم زره و. د ورځې تر پایه بریګاډ ویجاړ شوی و: له نهه سوه پنځوسو ډېر سرتېري یې مړه وو، او ژوندي پاتې شوي کندهار ته وتښتېدل. دا یوه له تر ټولو بدو ماتو څخه پاتې ده چې برتانوي ځواک په اسیا کې وخوړه.',
          },
          {
            en: 'Honesty needs the next line too: six weeks later the British won decisively at Kandahar, and the war ended with Afghanistan\'s foreign policy in British hands until 1919. Maiwand was a victory inside a war the country did not win. Both halves are the record.',
            fa: 'صداقت سطر بعدی را هم می‌خواهد: شش هفته بعد بریتانیایی‌ها در قندهار قاطعانه پیروز شدند، و جنگ با سیاست خارجی افغانستان در دست بریتانیا تا ۱۹۱۹ پایان یافت. میوند پیروزی‌ای بود در دل جنگی که کشور آن را نبرد. هر دو نیمه ثبت است.',
            ps: 'رښتیا راتلونکی کرښه هم غواړي: شپږ اونۍ وروسته برتانویانو په کندهار کې پرېکنده بریا وګټله، او جګړه د افغانستان د بهرني سیاست په برتانوي لاسونو کې تر ۱۹۱۹ پورې پای ته ورسېده. میوند په داسې جګړه کې بریا وه چې هېواد ونه ګټله. دواړه نیمې ثبت دي.',
          },
        ],
        image: {
          src: worldMedia('maiwand-and-malalai/s1.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bala_Hisar.jpg'),
          caption: {
            en: 'Bala Hissar, Kabul\'s old fortress — a witness of the same wars, though Maiwand was fought far to the south, near Kandahar.',
            fa: 'بالا حصار، قلعهٔ کهن کابل — شاهد همان جنگ‌ها، هرچند میوند دور در جنوب، نزدیک قندهار، جنگیده شد.',
            ps: 'بالا حصار، د کابل زړه کلا — د هماغو جګړو شاهد، که څه هم میوند لرې په سویل کې، کندهار ته نږدې، وجنګول شو.',
          },
        },
      },
      {
        heading: { en: 'Malalai — what is tradition', fa: 'ملالی — آنچه روایت است', ps: 'ملالۍ — څه چې روایت دی' },
        body: [
          {
            en: 'And then there is the girl. Afghan tradition tells of Malalai of Maiwand, a young woman of Khig village who, seeing the Afghan line waver, lifted her veil as a banner and called out the landay every Afghan schoolchild still learns: "Young love! If you do not fall in the battle of Maiwand, by God, someone is saving you as a symbol of shame!" The line held; she was struck down, aged eighteen or nineteen, and the day was won.',
            fa: 'و سپس دختر است. روایت افغان از ملالی میوند می‌گوید، دختر جوانی از قریهٔ خیگ که، چون دید صف افغان می‌لرزد، چادرش را چون پرچم برداشت و لندی‌ای را فریاد زد که هر کودک مکتب افغان هنوز می‌آموزد: «جوانی! اگر در نبرد میوند نیفتی، به خدا، کسی تو را چون نماد ننگ نگه می‌دارد!» صف ایستاد؛ او، هجده یا نوزده ساله، بر زمین افتاد، و روز برده شد.',
            ps: 'او بیا نجلۍ ده. افغان روایت د میوند د ملالۍ وايي، د خیګ کلي یوه ځوانه ښځه چې، کله یې ولیدل افغان صف لړزېږي، خپل پړونی یې د بیرغ په څېر پورته کړ او هغه لنډۍ یې چیغه کړه چې هر افغان ښوونځي ماشوم یې اوس هم زده کوي: «ځوانې مینې! که د میوند په جګړه کې ونه لوېږې، په خدای، څوک دې د شرم د نښان په توګه ساتي!» صف ودرېد؛ هغه، اتلس یا نولس کلنه، ولوېده، او ورځ وګټل شوه.',
          },
          {
            en: 'This page prints the story — and prints beside it what the scholars say, because both belong to the reader. No British historian of the time mentions Malalai; the local written records are missing; her name enters print only in the 1920s–40s, and historians judge her more folklore than documented fact. And yet her name is on schools and hospitals across the country, and a girl in Swat was named for her — Malala. A nation\'s memory and a historian\'s archive are two different books; this page keeps both open.',
            fa: 'این صفحه داستان را چاپ می‌کند — و در کنارش آنچه را دانشمندان می‌گویند چاپ می‌کند، چون هر دو از آنِ خواننده است. هیچ مورخ بریتانیایی آن زمان از ملالی نام نمی‌برد؛ اسناد مکتوب محلی گم است؛ نامش تنها در دهه‌های ۱۹۲۰–۴۰ به چاپ می‌رسد، و مورخان او را بیشتر فولکلور می‌دانند تا حقیقت مستند. و با این همه نامش بر مکتب‌ها و شفاخانه‌های سراسر کشور است، و دختری در سوات به نام او نامیده شد — ملاله. حافظهٔ یک ملت و بایگانی یک مورخ دو کتاب متفاوت‌اند؛ این صفحه هر دو را باز نگه می‌دارد.',
            ps: 'دا پاڼه کیسه چاپوي — او تر څنګ یې هغه څه چاپوي چې پوهان وايي، ځکه دواړه د لوستونکي دي. د هغه وخت هېڅ برتانوي تاریخپوه د ملالۍ نوم نه اخلي؛ ځایي لیکل شوي اسناد ورک دي؛ نوم یې یوازې په ۱۹۲۰–۴۰ کلونو کې چاپ ته رسېږي، او تاریخپوهان هغه تر مستند حقیقت ډېره فولکلور بولي. او بیا هم نوم یې د هېواد په ښوونځیو او روغتونونو دی، او په سوات کې یوه نجلۍ د هغې په نوم ونومول شوه — ملاله. د یوه ملت حافظه او د تاریخپوه ارشیف دوه بېل کتابونه دي؛ دا پاڼه دواړه پرانیستي ساتي.',
          },
        ],
        image: {
          src: worldMedia('maiwand-and-malalai/s2.webp'),
          credit: P('Archives New Zealand', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:%27The_Last_Stand_of_the_British_at_Maiwand,_Afghanistan,_27_July_1880%27_by_John_Elder_Moultray_(27844413634).jpg'),
          caption: {
            en: 'The Last Stand of the British at Maiwand, 27 July 1880 — a later painting of the battle (by John Elder Moultray), not a portrait of Malalai: no image of her exists.',
            fa: 'واپسین ایستادگی بریتانیایی‌ها در میوند، ۲۷ جولای ۱۸۸۰ — نقاشی‌ای متأخر از نبرد (از جان الدر مولتری)، نه پرترهٔ ملالی: هیچ تصویری از او نیست.',
            ps: 'په میوند کې د برتانویانو وروستی درېدنه، د ۱۸۸۰ د جولای ۲۷مه — د جګړې یو وروستی انځور (د جان ایلډر مولټري)، نه د ملالۍ انځور: له هغې هېڅ انځور نشته.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'The Battle of Maiwand was fought on 27 July 1880; Ayub Khan\'s army destroyed a British-Indian brigade, killing more than 950 of its men.', fa: 'نبرد میوند در ۲۷ جولای ۱۸۸۰ جنگیده شد؛ لشکر ایوب‌خان یک بریگاد بریتانیایی-هندی را نابود کرد و بیش از ۹۵۰ تن از مردانش را کشت.', ps: 'د میوند جګړه د ۱۸۸۰ د جولای په ۲۷مه وشوه؛ د ایوب خان لښکر یو برتانوي-هندي بریګاډ ویجاړ کړ او له ۹۵۰ ډېر سړي یې ووژل.' },
        source: 'Wikipedia — Battle of Maiwand',
      },
      {
        text: { en: 'Malalai\'s story is cherished national tradition; historians note that no contemporary British account names her, and many judge her a folk figure rather than a documented one.', fa: 'داستان ملالی روایت ملی گرامی است؛ مورخان یادآور می‌شوند که هیچ گزارش هم‌زمان بریتانیایی او را نام نمی‌برد، و بسیاری او را چهره‌ای فولکلوری می‌دانند تا مستند.', ps: 'د ملالۍ کیسه ګران ملي روایت دی؛ تاریخپوهان یادوي چې هېڅ هم‌زمانه برتانوي راپور هغه نه نوموي، او ډېر یې تر مستند حقیقت ډېره فولکلور بولي.' },
        source: 'Wikipedia — Malalai of Maiwand',
      },
      {
        text: { en: 'Malala Yousafzai was named after Malalai of Maiwand.', fa: 'ملاله یوسف‌زی به نام ملالی میوند نامیده شد.', ps: 'ملاله یوسفزۍ د میوند د ملالۍ په نوم ونومول شوه.' },
        source: 'Wikipedia — Malalai of Maiwand',
      },
    ],
    sources: [
      { label: 'Wikipedia — Battle of Maiwand', url: 'https://en.wikipedia.org/wiki/Battle_of_Maiwand' },
      { label: 'Wikipedia — Malalai of Maiwand', url: 'https://en.wikipedia.org/wiki/Malalai_of_Maiwand' },
    ],
    credits: [
      'Hero photograph (Kherqa Sharif shrine, Kandahar): Library of Congress — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section and closer photographs (Bala Hissar, Kabul): AhmadElhan — CC BY-SA 4.0; ArminWenger — Public domain — via Wikimedia Commons.',
      'Section image (a painting of the battle): Archives New Zealand — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    closer: {
      src: worldMedia('maiwand-and-malalai/closer.webp'),
      credit: P('ArminWenger', 'Public domain', 'https://commons.wikimedia.org/wiki/File:BalaHissarFortKabul01.JPG'),
      caption: {
        en: 'Bala Hissar fortress in Kabul — stormed, burned and rebuilt across the same century that fought at Maiwand.',
        fa: 'قلعهٔ بالا حصار در کابل — در همان قرنی که در میوند جنگید، بارها گرفته، سوخته و بازساخته شد.',
        ps: 'په کابل کې د بالا حصار کلا — په هماغه پېړۍ کې چې په میوند کې وجنګېده، څو ځله ونیول شوه، وسوځېده او بیا جوړه شوه.',
      },
    },
    related: ['graveyard-of-empires', 'the-tricolour', 'the-national-anthem'],
  },
  {
    slug: 'graveyard-of-empires',
    sections: [
      {
        heading: { en: 'Where the phrase comes from', fa: 'این عبارت از کجا می‌آید', ps: 'دا عبارت له کومه راځي' },
        body: [
          {
            en: 'It sounds ancient — a proverb from the mountains. It is not. The phrase "graveyard of empires" cannot be traced earlier than 2001, when the American writer Milton Bearden used it in the journal Foreign Affairs, as a new war in Afghanistan was beginning. Within a few years the whole world was repeating it as if it were a thousand years old.',
            fa: 'کهن به نظر می‌رسد — ضرب‌المثلی از کوهستان. نیست. عبارت «گورستان امپراتوری‌ها» را نمی‌توان زودتر از ۲۰۰۱ ردیابی کرد، وقتی نویسندهٔ آمریکایی میلتون بیردن آن را در مجلهٔ فارن افرز به کار برد، وقتی جنگ تازه‌ای در افغانستان آغاز می‌شد. در چند سال همهٔ جهان آن را تکرار می‌کرد، گویی هزار ساله است.',
            ps: 'زوړ ښکاري — له غرونو یو متل. نه دی. د «امپراتوریو هدیره» عبارت تر ۲۰۰۱ مخکې نه موندل کېږي، کله چې امریکایي لیکوال میلټن بیرډن هغه په فارن افیرز مجله کې وکاراوه، کله چې په افغانستان کې نوې جګړه پیلېده. په څو کلونو کې ټولې نړۍ هغه تکرار کړ لکه زر کلن چې وي.',
          },
        ],
        image: {
          src: worldMedia('graveyard-of-empires/s2.webp'),
          credit: P('Illustration for this page', 'Nano Banana Pro', ''),
          caption: {
            en: 'Illustration: the mountain roads empires marched. The phrase this section traces was born in a 2001 magazine article — a text, not a place — so this page carries artwork, made for it.',
            fa: 'تصویرسازی: راه‌های کوهستانی که امپراتوری‌ها از آن گذشتند. عبارتی که این بخش دنبال می‌کند در مقالهٔ مجله‌ای از ۲۰۰۱ زاده شد — متنی، نه جایی — پس این صفحه اثر هنری دارد، ساخته‌شده برای آن.',
            ps: 'انځورګري: هغه غرنۍ لارې چې امپراتوریو پرې مارش وکړ. هغه عبارت چې دا برخه یې لټوي په ۲۰۰۱ کې د یوې مجلې په مقاله کې وزېږېد — یو متن، نه یو ځای — نو دا پاڼه هنري اثر لري، د هغې لپاره جوړ شوی.',
          },
        },
      },
      {
        heading: { en: 'What the record actually shows', fa: 'ثبت واقعاً چه نشان می‌دهد', ps: 'ثبت په رښتیا څه ښيي' },
        body: [
          {
            en: 'The historians push back, and this page prints their side with the same ink. Alexander the Great conquered this land and ruled it; so did Genghis Khan. The British Empire was not destroyed by Afghanistan — it fought three wars here, lost battles, and left by treaty in 1919, an empire still standing. The Soviet Union did collapse a few years after its Afghan war, and the war was a real wound — but historians count many causes, not one graveyard. Rod Nordland of the New York Times wrote the sharpest line: "in truth, no great empires perished solely because of Afghanistan."',
            fa: 'مورخان پاسخ می‌دهند، و این صفحه سوی آن‌ها را با همان مرکب چاپ می‌کند. اسکندر کبیر این سرزمین را فتح کرد و بر آن حکومت کرد؛ چنگیز خان نیز. امپراتوری بریتانیا از افغانستان نابود نشد — سه جنگ در اینجا کرد، نبردهایی باخت، و در ۱۹۱۹ با معاهده رفت، امپراتوری‌ای هنوز ایستاده. اتحاد شوروی چند سال پس از جنگ افغانش فروپاشید، و جنگ زخمی واقعی بود — اما مورخان علت‌های بسیاری می‌شمارند، نه یک گورستان. راد نوردلند از نیویورک تایمز تیزترین سطر را نوشت: «در حقیقت، هیچ امپراتوری بزرگی تنها به سبب افغانستان نابود نشد.»',
            ps: 'تاریخپوهان ځواب ورکوي، او دا پاڼه د هغوی اړخ په هماغه رنګ چاپوي. سکندر اعظم دا ځمکه ونیوله او پرې یې حکومت وکړ؛ چنګیز خان هم. برتانوي امپراتوري له افغانستان څخه ویجاړه نه شوه — دلته یې درې جګړې وکړې، جګړې یې وبایللې، او په ۱۹۱۹ کې په تړون لاړه، یوه امپراتوري چې اوس هم ولاړه وه. شوروي اتحاد د خپلې افغان جګړې څو کاله وروسته ونړېد، او جګړه رښتینی ټپ و — خو تاریخپوهان ډېر لاملونه شمېري، نه یوه هدیره. د نیویارک ټایمز راډ نورډلنډ تر ټولو تېره کرښه ولیکله: «په حقیقت کې، هېڅ لویه امپراتوري یوازې د افغانستان له امله له منځه لاړه نه شوه.»',
          },
          {
            en: 'Why, then, does the phrase survive every correction? The anthropologist Thomas Barfield offers the most interesting answer: the unconquerable-Afghanistan story was told by Afghans themselves, for centuries, as a warning sign at the border — a way of telling every passing empire what the road ahead would cost. A story can be a shield without being a statistic.',
            fa: 'پس چرا این عبارت از هر اصلاحی جان به در می‌برد؟ مردم‌شناس توماس بارفیلد جالب‌ترین پاسخ را می‌دهد: داستان افغانستانِ فتح‌ناشدنی را خود افغان‌ها، قرن‌ها، چون تابلوی هشدار در مرز گفته‌اند — راهی برای گفتن به هر امپراتوری گذری که راه پیش رو چه هزینه‌ای خواهد داشت. یک داستان می‌تواند سپر باشد بی‌آن‌که آمار باشد.',
            ps: 'نو بیا ولې دا عبارت له هر سمون څخه ژوندی پاتې کېږي؟ انسان‌پېژندونکی توماس بارفیلډ تر ټولو په زړه پورې ځواب ورکوي: د نه نیول کېدونکي افغانستان کیسه پخپله افغانانو، پېړۍ پېړۍ، په پوله د خبرداري د نښې په توګه ویلي — یوه لار چې هر تېرېدونکي امپراتور ته ووايي چې مخکې لار به څه بیه ولري. یوه کیسه ډال کېدای شي پرته له هغه چې احصایه وي.',
          },
        ],
        image: {
          src: worldMedia('graveyard-of-empires/s3.webp'),
          credit: P('Jerry & Roy Klotz', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:TOMB_OF_BABUR_IN_KABUL.jpg'),
          caption: {
            en: 'The tomb of Babur in his Kabul garden, 2008. Babur conquered Kabul in 1504, founded an empire, ruled — and chose this garden for his grave.',
            fa: 'آرامگاه بابر در باغش در کابل، ۲۰۰۸. بابر در ۱۵۰۴ کابل را فتح کرد، امپراتوری بنیان نهاد، حکومت کرد — و همین باغ را برای گورش برگزید.',
            ps: 'د بابر مقبره په کابل کې په خپل باغ کې، ۲۰۰۸. بابر په ۱۵۰۴ کې کابل ونیوه، امپراتوري یې بنسټ کېښود، حکومت یې وکړ — او همدا باغ یې د خپل قبر لپاره وټاکه.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'The phrase "graveyard of empires" does not seem to predate a 2001 article by Milton Bearden in Foreign Affairs.', fa: 'عبارت «گورستان امپراتوری‌ها» به نظر نمی‌رسد پیش از مقالهٔ ۲۰۰۱ میلتون بیردن در فارن افرز وجود داشته باشد.', ps: 'د «امپراتوریو هدیره» عبارت داسې نه ښکاري چې په فارن افیرز کې د میلټن بیرډن له ۲۰۰۱ مقالې مخکې وي.' },
        source: 'Wikipedia — Graveyard of empires',
      },
      {
        text: { en: '"In truth, no great empires perished solely because of Afghanistan." — Rod Nordland, The New York Times.', fa: '«در حقیقت، هیچ امپراتوری بزرگی تنها به سبب افغانستان نابود نشد.» — راد نوردلند، نیویورک تایمز.', ps: '«په حقیقت کې، هېڅ لویه امپراتوري یوازې د افغانستان له امله له منځه لاړه نه شوه.» — راډ نورډلنډ، نیویارک ټایمز.' },
        source: 'Wikipedia — Graveyard of empires, quoting The New York Times',
      },
      {
        text: { en: 'Historian Thomas Barfield notes the unconquerable-nation narrative was also used by Afghanistan itself, to deter invaders.', fa: 'مورخ توماس بارفیلد یادآور می‌شود که روایت ملت فتح‌ناشدنی را خود افغانستان نیز به کار می‌برد، برای بازداشتن مهاجمان.', ps: 'تاریخپوه توماس بارفیلډ یادوي چې د نه نیول کېدونکي ملت روایت پخپله افغانستان هم کاراوه، د یرغلګرو د منع کولو لپاره.' },
        source: 'Wikipedia — Graveyard of empires',
      },
    ],
    sources: [
      { label: 'Wikipedia — Graveyard of empires', url: 'https://en.wikipedia.org/wiki/Graveyard_of_empires' },
    ],
    credits: [
      'Photographs (Bala Hissar, Kabul): AhmadElhan — CC BY-SA 4.0; ArminWenger — Public domain — via Wikimedia Commons.',
      'Section photograph: Jerry & Roy Klotz — CC BY-SA 3.0 — via Wikimedia Commons.',
      'The opening section carries an illustration made for this page (Nano Banana Pro) — its subject is a 2001 magazine article, which no photograph can show.',
    ],
    closer: {
      src: worldMedia('graveyard-of-empires/closer.webp'),
      credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bala_Hisar.jpg'),
      caption: {
        en: 'Bala Hissar, Kabul — a fortress that empires took, held, lost and retook. The stones are real; the saying is younger than the first war of the internet age.',
        fa: 'بالا حصار، کابل — قلعه‌ای که امپراتوری‌ها گرفتند، نگه داشتند، باختند و باز گرفتند. سنگ‌ها واقعی‌اند؛ گفته از نخستین جنگ عصر اینترنت جوان‌تر است.',
        ps: 'بالا حصار، کابل — یوه کلا چې امپراتوریو ونیوله، وساتله، وبایلله او بیا یې ونیوله. ډبرې رښتینې دي؛ وینا د انټرنېټ د دورې له لومړۍ جګړې ځوانه ده.',
      },
    },
    related: ['maiwand-and-malalai', 'the-national-anthem', 'the-tricolour'],
  },
  {
    slug: 'the-afghan-girl',
    sections: [
      {
        heading: { en: 'A portrait in a refugee camp', fa: 'پرتره‌ای در اردوگاه پناهندگان', ps: 'د کډوالو په کمپ کې یو انځور' },
        body: [
          {
            en: 'In 1984, in the Nasir Bagh refugee camp near Peshawar, the photographer Steve McCurry took a portrait of a Pashtun girl of about twelve, a student in the camp\'s tent school, wrapped in a red shawl. In June 1985 National Geographic put the portrait on its cover. The green eyes staring out of that cover became, in the magazine\'s own words and the world\'s, the most recognised photograph of its kind — while the girl herself stayed unknown. Nobody knew her name.',
            fa: 'در ۱۹۸۴، در اردوگاه پناهندگان ناصر باغ نزدیک پشاور، عکاس استیو مک‌کری پرتره‌ای از دختری پشتون نزدیک دوازده ساله گرفت، شاگرد مکتب خیمه‌ای اردوگاه، پیچیده در شالی سرخ. در جون ۱۹۸۵ نشنال جئوگرافیک آن پرتره را روی جلدش گذاشت. چشمان سبزی که از آن جلد بیرون خیره شده بودند، به گفتهٔ خود مجله و جهان، شناخته‌شده‌ترین عکس در نوع خود شدند — در حالی که خود دختر ناشناخته ماند. هیچ‌کس نامش را نمی‌دانست.',
            ps: 'په ۱۹۸۴ کې، د پېښور نږدې د ناصر باغ د کډوالو په کمپ کې، عکاس سټیو مک‌کري د یوې پښتنې نجلۍ انځور واخیست چې نږدې دولس کلنه وه، د کمپ د خېمې ښوونځي زده کوونکې، په سره شال کې نغښتې. د ۱۹۸۵ په جون کې نېشنل جیوګرافیک هغه انځور په خپل پوښ کې کېښود. شنې سترګې چې له هغه پوښ څخه یې کتل، د مجلې په خپلو خبرو او د نړۍ په خبرو، په خپل ډول کې تر ټولو پېژندل شوی انځور شو — په داسې حال کې چې نجلۍ پخپله ناپېژندلې پاتې شوه. هېچا یې نوم نه پېژانده.',
          },
          {
            en: 'This page does not show the photograph. It belongs to its maker and his magazine, and it is one click away at National Geographic, where it lives with its story. What this page can do is tell you who she is — because for seventeen years, the world knew her face and nothing else.',
            fa: 'این صفحه عکس را نشان نمی‌دهد. از آنِ سازنده‌اش و مجلهٔ اوست، و یک کلیک دورتر در نشنال جئوگرافیک است، جایی که با داستانش زندگی می‌کند. کاری که این صفحه می‌تواند بکند این است که بگوید او کیست — چون هفده سال، جهان چهره‌اش را می‌شناخت و هیچ چیز دیگر.',
            ps: 'دا پاڼه انځور نه ښيي. هغه د جوړوونکي او د هغه د مجلې دی، او په نېشنل جیوګرافیک کې یو کلیک لرې دی، چیرې چې له خپلې کیسې سره ژوند کوي. هغه څه چې دا پاڼه یې کولی شي دا ده چې ووايي هغه څوک ده — ځکه اوولس کاله، نړۍ یې مخ پېژانده او نور هېڅ.',
          },
        ],
        image: {
          src: worldMedia('the-afghan-girl/s1.webp'),
          credit: P('Illustration for this page', 'Nano Banana Pro', ''),
          caption: {
            en: 'Illustration: a refugee camp of the 1980s, of the kind Sharbat Gula lived in near Peshawar. No free photograph of Nasir Bagh or of that camp life exists — and no other girl\'s face will ever stand in for hers on this page.',
            fa: 'تصویرسازی: کمپ پناهندگان دههٔ ۱۹۸۰، از آن دست که شربت‌گل نزدیک پشاور در آن زیست. هیچ عکس آزادی از ناصر باغ یا آن زندگی کمپی نیست — و هیچ صورت دختر دیگری هرگز در این صفحه جای او نخواهد ایستاد.',
            ps: 'انځورګري: د ۱۹۸۰مو کلونو د کډوالو کمپ، له هغو څخه چې شربت ګلې پېښور ته نږدې پکې ژوند کاوه. د ناصر باغ یا هغه کمپي ژوند هېڅ ازاد عکس نشته — او د بلې نجلۍ مخ به هېڅکله په دې پاڼه کې د هغې پر ځای نه درېږي.',
          },
        },
      },
      {
        heading: { en: 'Found again', fa: 'دوباره یافته‌شده', ps: 'بیا موندل شوې' },
        body: [
          {
            en: 'In 2002 a National Geographic team went back to find her. An iris scan — the pattern of the eye, matched against the 1984 portrait — confirmed her identity beyond doubt. Her name is Sharbat Gula. She had married, raised a family, and never seen the famous cover; the fame had brought her nothing. National Geographic told her story in April 2002 under the title "A Life Revealed" — a life, this time, and not only a face.',
            fa: 'در ۲۰۰۲ تیمی از نشنال جئوگرافیک بازگشت تا او را بیابد. اسکن عنبیه — نقش چشم، سنجیده‌شده با پرترهٔ ۱۹۸۴ — هویتش را بی‌تردید تأیید کرد. نامش شربت گُل است. ازدواج کرده بود، خانواده‌ای بزرگ کرده بود، و هرگز آن جلد مشهور را ندیده بود؛ شهرت هیچ چیز برایش نیاورده بود. نشنال جئوگرافیک داستانش را در اپریل ۲۰۰۲ زیر عنوان «یک زندگی آشکارشده» گفت — این بار یک زندگی، و نه تنها یک چهره.',
            ps: 'په ۲۰۰۲ کې د نېشنل جیوګرافیک یوه ډله بېرته لاړه چې هغه ومومي. د سترګې سکین — د سترګې نقش، د ۱۹۸۴ له انځور سره پرتله شوی — د هغې هویت له شک پرته تایید کړ. نوم یې شربت ګله ده. واده یې کړی و، کورنۍ یې لویه کړې وه، او هغه مشهور پوښ یې هېڅکله نه و لیدلی؛ شهرت هغې ته هېڅ نه وو راوړي. نېشنل جیوګرافیک د هغې کیسه د ۲۰۰۲ په اپریل کې د «یو ژوند ښکاره شو» تر سرلیک لاندې وویله — دا ځل یو ژوند، او نه یوازې یو مخ.',
          },
          {
            en: 'Her later years were hard in ways the world photographed less. In 2016 she was arrested in Pakistan over identity documents and deported to Afghanistan. In November 2021, after the change of government in Kabul, Italy granted her asylum, and she was evacuated to Rome. She lives there now — a person, with a name, and a life that was always larger than one photograph.',
            fa: 'سال‌های بعدش سخت بود، به راه‌هایی که جهان کمتر عکس گرفت. در ۲۰۱۶ در پاکستان بر سر اسناد هویت بازداشت و به افغانستان اخراج شد. در نومبر ۲۰۲۱، پس از تغییر حکومت در کابل، ایتالیا به او پناهندگی داد و به روم منتقل شد. اکنون آنجا زندگی می‌کند — یک انسان، با یک نام، و زندگی‌ای که همیشه از یک عکس بزرگ‌تر بود.',
            ps: 'وروستي کلونه یې سخت وو، په هغو لارو چې نړۍ لږ انځور واخیست. په ۲۰۱۶ کې په پاکستان کې د هویت اسنادو له امله ونیول شوه او افغانستان ته وشړل شوه. د ۲۰۲۱ په نومبر کې، په کابل کې د حکومت له بدلون وروسته، ایټالیا هغې ته پناه ورکړه او روم ته یوړل شوه. اوس هلته ژوند کوي — یو انسان، په یوه نوم، او یو ژوند چې تل تر یوه انځور لوی و.',
          },
        ],
        image: {
          src: worldMedia('the-afghan-girl/s2.webp'),
          credit: P('Jnordmar', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Tora_bora.jpg'),
          caption: {
            en: 'The Tora Bora mountains in Nangarhar, 2006 — the mountains near Sharbat Gula\'s home village, where the 2002 search for her ended. No person is shown.',
            fa: 'کوه‌های توره‌بوره در ننگرهار، ۲۰۰۶ — کوه‌های نزدیک قریهٔ زادگاه شربت‌گل، جایی که جست‌وجوی ۲۰۰۲ برای او پایان یافت. هیچ انسانی نشان داده نشده است.',
            ps: 'په ننګرهار کې د توره بورې غرونه، ۲۰۰۶ — د شربت ګلې د زېږېدو کلي ته نږدې غرونه، چېرته چې د ۲۰۰۲ لټون ورپسې پای ته ورسېد. هېڅ انسان نه دی ښودل شوی.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'Sharbat Gula was photographed in 1984 at the Nasir Bagh refugee camp; the portrait was National Geographic\'s June 1985 cover.', fa: 'شربت گُل در ۱۹۸۴ در اردوگاه ناصر باغ عکس گرفته شد؛ پرتره جلد جون ۱۹۸۵ نشنال جئوگرافیک بود.', ps: 'شربت ګله په ۱۹۸۴ کې د ناصر باغ په کمپ کې عکس واخیستل شو؛ انځور د نېشنل جیوګرافیک د ۱۹۸۵ د جون پوښ و.' },
        source: 'National Geographic',
      },
      {
        text: { en: 'She was identified in 2002 by an iris scan matched to the original portrait; National Geographic published "A Life Revealed" in April 2002.', fa: 'او در ۲۰۰۲ با اسکن عنبیه سنجیده‌شده با پرترهٔ اصلی شناسایی شد؛ نشنال جئوگرافیک «یک زندگی آشکارشده» را در اپریل ۲۰۰۲ منتشر کرد.', ps: 'هغه په ۲۰۰۲ کې د سترګې په سکین سره وپېژندل شوه چې له اصلي انځور سره پرتله شو؛ نېشنل جیوګرافیک «یو ژوند ښکاره شو» د ۲۰۰۲ په اپریل کې خپور کړ.' },
        source: 'National Geographic — A Life Revealed',
      },
      {
        text: { en: 'In November 2021 Italy granted Sharbat Gula asylum and evacuated her to Rome.', fa: 'در نومبر ۲۰۲۱ ایتالیا به شربت گُل پناهندگی داد و او را به روم منتقل کرد.', ps: 'د ۲۰۲۱ په نومبر کې ایټالیا شربت ګلې ته پناه ورکړه او روم ته یې یوړه.' },
        source: 'National Geographic — Afghan Girl coverage',
      },
    ],
    sources: [
      { label: 'National Geographic — Afghan Girl Revealed', url: 'https://www.nationalgeographic.com/magazine/article/afghan-girl-revealed' },
    ],
    credits: [
      'The portrait "Afghan Girl" (1984) is © Steve McCurry / National Geographic and is not hosted here — see it at National Geographic, linked below.',
      'Section photograph (Tora Bora mountains): Jnordmar — public domain — via Wikimedia Commons.',
      'The camp section carries an illustration made for this page (Nano Banana Pro) — no free photograph of Nasir Bagh or of 1980s camp life exists.',
    ],
    linkCard: {
      label: { en: 'See it at National Geographic', fa: 'در نشنال جئوگرافیک ببینید', ps: 'په نېشنل جیوګرافیک کې یې وګورئ' },
      url: 'https://www.nationalgeographic.com/magazine/article/afghan-girl-revealed',
      note: {
        en: 'The photograph and National Geographic\'s own reporting — the cover, the search, and her life since.',
        fa: 'عکس و گزارش خود نشنال جئوگرافیک — جلد، جستجو، و زندگی او از آن پس.',
        ps: 'انځور او د نېشنل جیوګرافیک خپل راپور — پوښ، پلټنه، او له هغه وخت راهیسې د هغې ژوند.',
      },
    },
    related: ['the-time-cover', 'wakhan-kyrgyz', 'buzkashi'],
  },
  {
    slug: 'the-time-cover',
    sections: [
      {
        heading: { en: 'The cover', fa: 'جلد', ps: 'پوښ' },
        body: [
          {
            en: 'On 9 August 2010, TIME magazine put a portrait on its cover that the world could not look away from: a young Afghan woman, Aisha — known as Bibi Aisha — photographed by Jodi Bieber, under the headline "What Happens if We Leave Afghanistan". The portrait went on to win the World Press Photo of the Year for 2010, the highest honour in press photography.',
            fa: 'در ۹ اگست ۲۰۱۰، مجلهٔ تایم پرتره‌ای روی جلدش گذاشت که جهان نتوانست از آن رو برگرداند: زن جوان افغان، عایشه — مشهور به بی‌بی عایشه — که جودی بیبر عکسش را گرفته بود، زیر عنوان «اگر افغانستان را ترک کنیم چه می‌شود». آن پرتره بعدتر عکس مطبوعاتی سال ۲۰۱۰ جهان را برد، بالاترین افتخار در عکاسی خبری.',
            ps: 'د ۲۰۱۰ د اګست په ۹مه، ټایم مجلې په خپل پوښ کې یو انځور کېښود چې نړۍ ترې سترګې نه شوای اړولی: یوه ځوانه افغان ښځه، عایشه — په بي بي عایشه مشهوره — چې جوډي بیبر یې عکس اخیستی و، د «که افغانستان پرېږدو څه کېږي» تر سرلیک لاندې. هغه انځور وروسته د ۲۰۱۰ د نړۍ مطبوعاتي عکس وګاټه، په خبري عکاسۍ کې تر ټولو لوړ ویاړ.',
          },
          {
            en: 'Like the Afghan Girl cover before it, this page shows no photograph of her. The portrait belongs to its maker and her magazine. What follows is Aisha\'s story, told briefly and plainly — the cover is famous; she is a person.',
            fa: 'چون جلد دختر افغان پیش از آن، این صفحه هیچ عکسی نشان نمی‌دهد. پرتره از آنِ سازنده‌اش و مجلهٔ اوست. آنچه می‌آید داستان عایشه است، کوتاه و ساده گفته‌شده — جلد مشهور است؛ او یک انسان است.',
            ps: 'د افغان نجلۍ د پوښ په څېر له دې مخکې، دا پاڼه هېڅ انځور نه ښيي. انځور د جوړوونکې او د هغې د مجلې دی. هغه څه چې راځي د عایشې کیسه ده، لنډه او ساده ویل شوې — پوښ مشهور دی؛ هغه یو انسان دی.',
          },
        ],
      },
      {
        heading: { en: 'Aisha\'s road', fa: 'راه عایشه', ps: 'د عایشې لار' },
        body: [
          {
            en: 'Aisha had been given in marriage as a child to settle a family debt, and fled a violent home. She was seized, and on a Taliban commander\'s order her nose and ears were cut off — a punishment meant to be a warning. She was left for dead, and survived. A US-based charity brought her to the United States, where surgeons gave her a new nose through reconstructive surgery, and where she later built a new life.',
            fa: 'عایشه در کودکی برای تسویهٔ بدهی خانواده به ازدواج داده شده بود و از خانه‌ای پرخشونت گریخت. گرفته شد و به فرمان یک فرمانده طالبان بینی و گوش‌هایش بریده شد — مجازاتی که قرار بود هشداری باشد. به حال مرگ رها شد و زنده ماند. خیریه‌ای مستقر در آمریکا او را به ایالات متحده برد، جایی که جراحان با جراحی ترمیمی بینی تازه‌ای به او دادند، و جایی که بعدتر زندگی تازه‌ای ساخت.',
            ps: 'عایشه په ماشومتوب کې د کورنۍ د پور د پرې کولو لپاره په واده ورکړل شوې وه او له یوه تاوتریخجن کور څخه وتښتېده. ونیول شوه او د یوه طالب قومندان په امر یې پوزه او غوږونه پرې شول — یوه سزا چې خبرداری وي. د مرګ په حال پرېښودل شوه او ژوندۍ پاتې شوه. یوه امریکا مېشته خیریه هغه متحده ایالاتو ته یوړه، چیرې چې جراحانو په ترمیمي جراحۍ سره هغې ته نوې پوزه ورکړه، او چیرې چې وروسته یې نوی ژوند جوړ کړ.',
          },
          {
            en: 'The cover itself argued about the war — TIME said it showed what was at stake; critics asked whether such an image should be used to argue at all. This page takes no side in that argument. It records the cover, the honour it won, and the woman — whose life, like Sharbat Gula\'s, is longer than the photograph the world knows her by.',
            fa: 'خود جلد دربارهٔ جنگ بحث می‌کرد — تایم گفت آنچه را در خطر است نشان می‌دهد؛ منتقدان پرسیدند آیا چنین تصویری اصلاً باید برای بحث به کار رود. این صفحه در آن بحث هیچ سو نمی‌گیرد. جلد را ثبت می‌کند، افتخاری را که برد، و زن را — که زندگی‌اش، چون زندگی شربت گُل، از عکسی که جهان او را با آن می‌شناسد طولانی‌تر است.',
            ps: 'پوښ پخپله د جګړې په اړه بحث کاوه — ټایم وویل هغه څه ښيي چې په خطر کې دي؛ نیوکه کوونکو وپوښتل چې ایا داسې انځور باید هېڅ د بحث لپاره وکارول شي. دا پاڼه په هغه بحث کې هېڅ اړخ نه نیسي. پوښ ثبتوي، هغه ویاړ چې وګاټه، او ښځه — چې ژوند یې، د شربت ګلې د ژوند په څېر، تر هغه انځور اوږد دی چې نړۍ یې پرې پېژني.',
          },
        ],
        image: {
          src: worldMedia('the-time-cover/s1.webp'),
          credit: P('Karla Marshall', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_a_section_of_Kandahar_in_2013.jpg'),
          caption: {
            en: 'Kandahar from the air in 2013 — the great city of the south, in Aisha\'s home region, three years after the cover. Her own home was in neighbouring Uruzgan.',
            fa: 'قندهار از هوا در ۲۰۱۳ — شهر بزرگ جنوب، در منطقهٔ زادگاه عایشه، سه سال پس از آن جلد. خانهٔ خودش در ارزگان همسایه بود.',
            ps: 'کندهار له هوا څخه په ۲۰۱۳ کې — د سویل لوی ښار، د عایشې په سیمه کې، له هغه پوښ درې کاله وروسته. پخپله کور یې په ګاونډي اروزګان کې و.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'TIME published Aisha\'s portrait on its cover of 9 August 2010, photographed by Jodi Bieber.', fa: 'تایم پرترهٔ عایشه را روی جلد ۹ اگست ۲۰۱۰ خود منتشر کرد، با عکسی از جودی بیبر.', ps: 'ټایم د عایشې انځور د ۲۰۱۰ د اګست د ۹مې په پوښ کې خپور کړ، د جوډي بیبر په عکس.' },
        source: 'Wikipedia — Bibi Aisha',
      },
      {
        text: { en: 'The portrait won the World Press Photo of the Year award for 2010.', fa: 'پرتره جایزهٔ عکس مطبوعاتی سال جهان را برای ۲۰۱۰ برد.', ps: 'انځور د ۲۰۱۰ لپاره د نړۍ د مطبوعاتي عکس جایزه وګټله.' },
        source: 'Wikipedia — Bibi Aisha; World Press Photo',
      },
      {
        text: { en: 'Aisha received reconstructive surgery in the United States, arranged by a US-based charity.', fa: 'عایشه در ایالات متحده جراحی ترمیمی دریافت کرد، که خیریه‌ای مستقر در آمریکا ترتیبش داد.', ps: 'عایشې په متحده ایالاتو کې ترمیمي جراحي ترلاسه کړه، چې یوه امریکا مېشته خیریه یې انتظام کړی و.' },
        source: 'Wikipedia — Bibi Aisha',
      },
    ],
    sources: [
      { label: 'Wikipedia — Bibi Aisha', url: 'https://en.wikipedia.org/wiki/Bibi_Aisha' },
    ],
    credits: [
      'The cover portrait (2010) is © Jodi Bieber / TIME and is not hosted here — read her story at the link below.',
      'Section photograph (Kandahar from the air, 2013): TSgt Efren Lopez / US Air Force — public domain — via Wikimedia Commons.',
    ],
    linkCard: {
      label: { en: 'Read her story', fa: 'داستان او را بخوانید', ps: 'د هغې کیسه ولولئ' },
      url: 'https://en.wikipedia.org/wiki/Bibi_Aisha',
      note: {
        en: 'Bibi Aisha — the cover, the surgery, and her life since, on Wikipedia.',
        fa: 'بی‌بی عایشه — جلد، جراحی، و زندگی او از آن پس، در ویکی‌پدیا.',
        ps: 'بي بي عایشه — پوښ، جراحي، او له هغه وخت راهیسې د هغې ژوند، په ویکیپیډیا کې.',
      },
    },
    related: ['the-afghan-girl', 'maiwand-and-malalai', 'graveyard-of-empires'],
  },
  {
    slug: 'poverty',
    sections: [
      {
        heading: { en: 'What the numbers say', fa: 'ارقام چه می‌گویند', ps: 'شمېرې څه وايي' },
        body: [
          {
            en: 'Poverty in Afghanistan is not a mood; it is counted, household by household. The World Bank’s Afghanistan Welfare Monitoring Survey put monetary poverty at 48.3 percent in the spring of 2023 — nearly one person in every two living below the poverty line. Its earlier official survey, in 2019–20, had counted 47.1 percent.',
            fa: 'فقر در افغانستان یک حال‌وهوا نیست؛ خانه‌به‌خانه شمرده می‌شود. بررسی پایش رفاه افغانستانِ بانک جهانی فقر پولی را در بهار ۲۰۲۳ برابر ۴۸٫۳ درصد گذاشت — یعنی نزدیک به یک تن از هر دو تن زیر خط فقر زندگی می‌کند. بررسی رسمی پیشینش در ۲۰۱۹–۲۰ رقم ۴۷٫۱ درصد را شمرده بود.',
            ps: 'فقر په افغانستان کې یو مزاج نه دی؛ کور پر کور شمېرل کېږي. د نړیوال بانک د افغانستان د رفاه د څارنې سروې پیسي فقر د ۲۰۲۳ په پسرلي کې ۴۸٫۳ سلنه کېښود — یعنې نږدې له هرو دوو څخه یو کس د فقر تر کرښې لاندې ژوند کوي. پخوانۍ رسمي سروې یې په ۲۰۱۹–۲۰ کې ۴۷٫۱ سلنه شمېرلې وه.',
          },
          {
            en: 'The numbers carry dates because the ground keeps moving. In September 2021, weeks after the government fell, UNDP warned that in its worst case as many as 97 percent of Afghans could be living in poverty by mid-2022 — a warning about where the road led, not a count of where it ended. And for 2025, the UN’s humanitarian plan (OCHA) counted 22.9 million people in need of humanitarian assistance, among them 14.8 million facing acute food insecurity.',
            fa: 'ارقام تاریخ دارند، چون زمین زیر پا همواره در حرکت است. در سپتمبر ۲۰۲۱، چند هفته پس از سقوط حکومت، برنامهٔ توسعهٔ سازمان ملل هشدار داد که در بدترین حالت ممکن است تا ۹۷ درصد افغان‌ها تا نیمهٔ ۲۰۲۲ در فقر زندگی کنند — هشداری دربارهٔ آن‌که راه به کجا می‌رود، نه شماری از آن‌که به کجا رسید. و برای ۲۰۲۵، برنامهٔ بشردوستانهٔ سازمان ملل (اوچا) ۲۲٫۹ میلیون انسان نیازمند کمک بشردوستانه شمرد، که در میان‌شان ۱۴٫۸ میلیون با ناامنی حاد غذایی روبه‌رویند.',
            ps: 'شمېرې نېټې لري ځکه ځمکه تر پښو لاندې تل خوځېږي. د ۲۰۲۱ په سپټمبر کې، د حکومت له لوېدو څو اونۍ وروسته، د ملګرو ملتونو پراختیایي پروګرام خبرداری ورکړ چې په تر ټولو بد حالت کې ښايي تر ۹۷ سلنې پورې افغانان د ۲۰۲۲ تر نیمایي پورې په فقر کې ژوند وکړي — دا د هغه خبرداری و چې لار چېرته ځي، نه د هغه شمېر چې چېرته ورسېده. او د ۲۰۲۵ لپاره د ملګرو ملتونو بشري پروګرام (اوچا) ۲۲٫۹ میلیونه انسانان بشري مرستو ته اړ وشمېرل، چې په منځ کې یې ۱۴٫۸ میلیونه له سختې غذایي ناامنۍ سره مخ دي.',
          },
          {
            en: 'Behind every one of those numbers is a household doing arithmetic at a kitchen cloth: flour or medicine, school or work, this month’s rent or next month’s bread. The World Bank also recorded that unemployment doubled between 2020 and 2023 — the jobs vanished faster than the people’s willingness to work.',
            fa: 'پشت هر یک از این ارقام خانواده‌ای است که بر دسترخوان آشپزخانه حساب می‌کند: آرد یا دوا، مکتب یا کار، کرایهٔ این ماه یا نان ماه آینده. بانک جهانی همچنین ثبت کرد که بیکاری میان ۲۰۲۰ و ۲۰۲۳ دوبرابر شد — کارها تندتر از آمادگی مردم به کار ناپدید شدند.',
            ps: 'د دې شمېرو هرې یوې تر شا یو کور دی چې د پخلنځي پر دسترخوان حساب کوي: اوړه یا درمل، ښوونځی یا کار، د دې میاشتې کرایه یا د راتلونکې میاشتې ډوډۍ. نړیوال بانک دا هم ثبت کړه چې بېکاري د ۲۰۲۰ او ۲۰۲۳ ترمنځ دوه برابره شوه — کارونه د خلکو له کار ته له چمتووالي څخه ګړندي ورک شول.',
          },
        ],
      },
      {
        heading: { en: 'The hands that carry each other', fa: 'دست‌هایی که یکدیگر را نگه می‌دارند', ps: 'هغه لاسونه چې یو بل سمبالوي' },
        body: [
          {
            en: 'What the surveys cannot count is the carrying. In Afghan life the first safety net is not an office; it is the dastarkhan — the cloth spread on the floor where whoever is present eats, and where a guest, a neighbour or a stranger down on his luck is fed before he is questioned.',
            fa: 'آن‌چه بررسی‌ها نمی‌توانند بشمارند، همین نگه‌داشتن یکدیگر است. در زندگی افغان نخستین تور نجات یک اداره نیست؛ دسترخوان است — پارچه‌ای پهن بر زمین که هر که حاضر است بر آن می‌خورد، و مهمان و همسایه و غریبهٔ تیره‌روز پیش از آن‌که پرسیده شود، سیر می‌شود.',
            ps: 'هغه چې سروې یې نه شي شمېرلی همدا یو بل سمبالول دي. په افغان ژوند کې لومړی د ژغورنې جال کومه اداره نه ده؛ دسترخوان دی — هغه ټوکر چې پر ځمکه خپرېږي او هر حاضر پرې خوري، او مېلمه، ګاونډی یا بې وسه پردی مخکې له دې چې وپوښتل شي، ماړه کېږي.',
          },
          {
            en: 'Around it stand older habits of sharing. Zakat — the obligatory giving of a share of one’s wealth to the poor — is one of the five pillars of Islam, paid every year in every town. Money sent home by Afghans working abroad, in Iran and Pakistan, the Gulf, Europe and America, runs quietly through the same channels of family duty; the World Bank notes that these remittances helped hold up the whole economy’s demand in the hardest years.',
            fa: 'گرد آن عادت‌های کهنِ بخشش ایستاده‌اند. زکات — بخشیدن واجبِ سهمی از دارایی به تهیدستان — یکی از پنج رکن اسلام است و هر سال در هر شهر پرداخته می‌شود. پولی که افغان‌های کارگر در بیرون — در ایران و پاکستان، خلیج، اروپا و امریکا — به خانه می‌فرستند، خاموش از همان راه‌های وظیفهٔ خانوادگی می‌گذرد؛ بانک جهانی یادآور می‌شود که این پول‌های ارسالی در سخت‌ترین سال‌ها به نگه‌داشتن تقاضای کل اقتصاد کمک کردند.',
            ps: 'په شاوخوا کې یې د ورکړې پخواني عادتونه ولاړ دي. زکات — بېوزلو ته د شتمنۍ د یوې برخې واجبه ورکړه — د اسلام له پنځو رکنونو څخه یو دی او هر کال په هر ښار کې ورکول کېږي. هغه پیسې چې په بهر کې کارګر افغانان — په ایران او پاکستان، خلیج، اروپا او امریکا کې — کور ته لېږي، په خاموشۍ د کورنۍ د وظیفې له هماغو لارو تېرېږي؛ نړیوال بانک یادوي چې دې لېږل شویو پیسو په تر ټولو سختو کلونو کې د ټول اقتصاد د غوښتنې په ساتلو کې مرسته وکړه.',
          },
          {
            en: 'And there is credit of the oldest kind: the chaikhana that lets a regular drink tea now and settle when work comes, the baker who knows which family’s loaf goes on the slate. None of it appears in any survey. All of it is load-bearing.',
            fa: 'و قرضی از کهن‌ترین گونه هست: چایخانه‌ای که می‌گذارد مشتری همیشگی‌اش اکنون چای بنوشد و وقتی کار آمد حساب کند، و نانوایی که می‌داند نان کدام خانواده بر لوح می‌رود. هیچ‌یک از این‌ها در هیچ بررسی‌ای نمی‌آید. و همه‌اش باربر است.',
            ps: 'او تر ټولو پخوانی ډول پور شته: هغه چایخانه چې خپل همېشنی پېرودونکی پرېږدي اوس چای وڅښي او کله چې کار راشي حساب وکړي، او هغه نانوای چې پوهېږي د کومې کورنۍ ډوډۍ پر تخته ځي. له دې څخه هېڅ یو په هېڅ سروې کې نه راځي. او ټول یې بار وړونکي دي.',
          },
        ],
        image: {
          src: worldMedia('poverty/s1.webp'),
          credit: P('ANBI', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Afghan_dishes.JPG'),
          caption: {
            en: 'The dastarkhan laid for guests — palaw at the centre, everyone eating together.',
            fa: 'دسترخوانی برای مهمانان چیده‌شده — پلو در مرکز، و همه با هم می‌خورند.',
            ps: 'د مېلمنو لپاره چمتو دسترخوان — پلاو په مرکز کې، او ټول یو ځای خوري.',
          },
        },
      },
      {
        heading: { en: 'Work, not idleness', fa: 'کار، نه تنبلی', ps: 'کار، نه غوښتلې بېکاري' },
        body: [
          {
            en: 'Look again at the market on this page: hundreds of stalls before breakfast, porters bent under loads, boys weaving carts through the crowd. Poverty here is not people refusing to work. It is work that pays too little, in an economy the World Bank measured shrinking by about a quarter in the two years after 2021, with aid cut and banks frozen.',
            fa: 'دوباره به بازار این صفحه نگاه کنید: صدها بساط پیش از صبحانه، باربران زیر بار خمیده، پسرانی که گادی‌ها را از میان انبوه می‌گذرانند. فقر اینجا مردمی نیست که از کار سرباز می‌زنند. کاری است که مزدش اندک است، در اقتصادی که بانک جهانی اندازه گرفت در دو سال پس از ۲۰۲۱ نزدیک به یک‌چهارم منقبض شد، با کمکی بریده و بانک‌هایی یخ‌زده.',
            ps: 'دې پاڼې بازار ته بیا وګورئ: له ناشتې مخکې سلګونه بساطونه، تر بارونو لاندې کوږ باروړونکي، هلکان چې ګاډۍ د ګڼې ګوڼې په منځ کې تېروي. فقر دلته هغه خلک نه دي چې له کاره انکار کوي. هغه کار دی چې مزد یې لږ دی، په هغه اقتصاد کې چې نړیوال بانک اندازه کړه له ۲۰۲۱ وروسته په دوو کلونو کې شاوخوا څلورمه برخه راکم شو، په پرې شویو مرستو او کنګل شویو بانکونو سره.',
          },
          {
            en: 'So this page keeps two truths side by side, because both are documented: the hardship is measured, dated and real — and so is the dignity. A country where nearly half the people are poor is also a country where nearly everybody is somebody’s safety net.',
            fa: 'پس این صفحه دو حقیقت را کنار هم نگه می‌دارد، چون هر دو مستندند: سختی اندازه‌گرفته‌شده، تاریخ‌دار و واقعی است — و سربلندی نیز. کشوری که نزدیک نیمی از مردمش فقیرند، همان کشوری است که تقریباً هرکس در آن تور نجات کسی دیگر است.',
            ps: 'نو دا پاڼه دوه حقیقتونه څنګ په څنګ ساتي، ځکه دواړه مستند دي: سختي اندازه شوې، نېټه لرونکې او رښتینې ده — او وقار هم. هغه هېواد چې نږدې نیم خلک یې بېوزلي دي هماغه هېواد دی چې نږدې هر څوک پکې د بل چا د ژغورنې جال دی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The World Bank’s welfare survey put monetary poverty at 48.3 percent in the spring of 2023.', fa: 'بررسی رفاه بانک جهانی فقر پولی را در بهار ۲۰۲۳ برابر ۴۸٫۳ درصد گذاشت.', ps: 'د نړیوال بانک د رفاه سروې پیسي فقر د ۲۰۲۳ په پسرلي کې ۴۸٫۳ سلنه کېښود.' },
        source: 'World Bank — Afghanistan Welfare Monitoring Survey, Round 3 (2023)',
      },
      {
        text: { en: 'For 2025, the UN’s humanitarian plan counted 22.9 million people in need of assistance in Afghanistan.', fa: 'برای ۲۰۲۵، برنامهٔ بشردوستانهٔ سازمان ملل ۲۲٫۹ میلیون انسان نیازمند کمک در افغانستان شمرد.', ps: 'د ۲۰۲۵ لپاره د ملګرو ملتونو بشري پروګرام په افغانستان کې ۲۲٫۹ میلیونه انسانان مرستو ته اړ وشمېرل.' },
        source: 'UN OCHA — Afghanistan Humanitarian Needs and Response Plan 2025',
      },
      {
        text: { en: 'In September 2021 UNDP warned that up to 97 percent of Afghans could be living in poverty by mid-2022 in its worst case — a warning, not a count.', fa: 'در سپتمبر ۲۰۲۱ برنامهٔ توسعهٔ سازمان ملل هشدار داد که در بدترین حالت ممکن است تا ۹۷ درصد افغان‌ها تا نیمهٔ ۲۰۲۲ در فقر زندگی کنند — هشداری، نه شماری.', ps: 'د ۲۰۲۱ په سپټمبر کې د ملګرو ملتونو پراختیایي پروګرام خبرداری ورکړ چې په تر ټولو بد حالت کې ښايي تر ۹۷ سلنې پورې افغانان د ۲۰۲۲ تر نیمایي پورې په فقر کې ژوند وکړي — یو خبرداری، نه شمېر.' },
        source: 'UNDP — Rapid Appraisal, 9 September 2021',
      },
    ],
    sources: [
      { label: 'World Bank — Poverty & Equity Brief: Afghanistan (October 2026)', url: 'https://documents.worldbank.org/curated/en/099721104222535712/pdf/IDU-f3d68eb8-1255-475e-94c4-267f6aa1463d.pdf' },
      { label: 'UN OCHA — Afghanistan Humanitarian Needs and Response Plan 2025: Summary', url: 'https://www.unocha.org/publications/report/afghanistan/afghanistan-humanitarian-needs-and-response-plan-2025-summary' },
      { label: 'UNDP — 97 percent of Afghans could plunge into poverty by mid 2022 (9 September 2021)', url: 'https://www.undp.org/press-releases/97-percent-afghans-could-plunge-poverty-mid-2022-says-undp' },
    ],
    credits: [
      'Photographs: Hogai Aryoubi — Public domain — via Wikimedia Commons.',
      'Section photograph: ANBI — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['the-chaikhana', 'qabuli-palaw', 'mantu'],
  },
  {
    slug: 'mahmud-hotak',
    sections: [
      {
        heading: { en: 'A teenage succession, 1717', fa: 'جانشینی نوجوان، ۱۷۱۷', ps: 'یو تنکي ځایناستی، ۱۷۱۷' },
        body: [
          {
            en: 'Mirwais Hotak died in 1715, and his brother Abdul Aziz succeeded him in Kandahar — a cautious man, inclined to settle with Persia. In 1717 the founder’s son Mahmud, still in his teens, seized the throne from his uncle. What his father had made a free province, Mahmud intended to make an empire.',
            fa: 'میرویس هوتک در ۱۷۱۵ درگذشت، و برادرش عبدالعزیز در قندهار جانشینش شد — مردی محتاط، مایل به سازش با فارس. در ۱۷۱۷ پسر بنیان‌گذار، محمود، هنوز نوجوان، تخت را از عمویش گرفت. آنچه پدرش ولایتی آزاد ساخته بود، محمود بر آن بود امپراتوری بسازد.',
            ps: 'میرویس هوتک په ۱۷۱۵ کې مړ شو، او ورور یې عبدالعزیز په کندهار کې یې ځایناستی شو — یو احتیاطي سړی، له فارس سره جوړجاړي ته لېوال. په ۱۷۱۷ کې د بنسټګر زوی، محمود، لا تنکی، تخت له خپل اکا څخه واخیست. هغه څه چې پلار یې ازاد ولایت جوړ کړی و، محمود غوښتل امپراتوري ترې جوړه کړي.',
          },
        ],
      },
      {
        heading: { en: 'The road west — Kerman', fa: 'راه به سوی غرب — کرمان', ps: 'لویدیځ ته لار — کرمان' },
        body: [
          {
            en: 'His first campaigns reached Kerman, in south-eastern Persia, in 1720–21. The pattern of the Afghan invasions was already visible, and the 1911 Encyclopaedia Britannica’s history states it plainly: the towns fell, but the citadels — provisioned stone strongholds — held out. Mahmud could win ground faster than he could hold it. He went west anyway, toward the capital itself.',
            fa: 'نخستین لشکرکشی‌هایش در ۱۷۲۰–۲۱ به کرمان، در جنوب‌خاوری فارس، رسید. الگوی تاختن‌های افغان از هم‌اکنون آشکار بود، و تاریخ دانشنامهٔ بریتانیکا ۱۹۱۱ آن را روشن می‌گوید: شهرها می‌افتادند، اما ارگ‌ها — دژهای سنگی آذوقه‌دار — می‌ایستادند. محمود زمین را تندتر از آن‌که نگهش دارد می‌برد. با این همه به سوی غرب رفت، به سوی خود پایتخت.',
            ps: 'لومړني لښکرونه یې په ۱۷۲۰–۲۱ کې کرمان ته ورسېدل، د فارس په سویل ختیځ کې. د افغان یرغلونو بېلګه له اوسه ښکاره وه، او د ۱۹۱۱ د بریتانیکا پوهنغونډ تاریخ هغه روښانه وايي: ښارونه لوېدل، خو کلاګانې — ډبرینې کلاوې چې خوراک یې درلود — درېدلې. محمود ځمکه تر هغه ګړندۍ ګټله چې ساتلای یې شوه. بیا هم هغه لویدیځ ته لاړ، پخپله پلازمېنې ته.',
          },
        ],
      },
      {
        heading: { en: 'Gulnabad, 8 March 1722 — the outnumbered victory', fa: 'گلون‌آباد، ۸ مارچ ۱۷۲۲ — پیروزی کمترها', ps: 'ګلون اباد، د ۱۷۲۲ د مارچ ۸مه — د لږو بریا' },
        body: [
          {
            en: 'The Safavid court sent its grand army to stop him, and the two forces met at Gulnabad, east of Isfahan, on 8 March 1722. The 1911 Britannica gives the Persian force as fifty thousand men and says of the Afghans that they “could not count half that number.” Sir Percy Sykes, in his History of Persia, put the Afghan army at “perhaps twenty thousand” — his estimate, printed here as his. Outnumbered either way, Mahmud won the battle outright.',
            fa: 'دربار صفوی سپاه بزرگش را فرستاد تا بازش دارد، و دو نیرو در گلون‌آباد، خاور اصفهان، در ۸ مارچ ۱۷۲۲ به هم رسیدند. بریتانیکای ۱۹۱۱ نیروی فارس را پنجاه هزار تن می‌دهد و دربارهٔ افغان‌ها می‌گوید که «نیم آن شمار را هم نمی‌توانستند داشته باشند». سر پرسی سایکس، در تاریخ فارس خود، سپاه افغان را «شاید بیست هزار» گذاشت — برآورد او، اینجا چون از آن او چاپ‌شده. در هر دو شمار کمتر، محمود نبرد را یکسره برد.',
            ps: 'صفوي دربار خپل لوی پوځ ولېږه چې هغه ودروي، او دواړه ځواکونه په ګلون اباد کې، د اصفهان ختیځ ته، د ۱۷۲۲ د مارچ په ۸مه سره مخ شول. د ۱۹۱۱ بریتانیکا فارسي ځواک پنځوس زره سړي ورکوي او د افغانانو په اړه وايي چې «هغوی د هغه شمېر نیمایي هم نه شو درلودای». سر پرسي سایکس، په خپل د فارس تاریخ کې، افغان پوځ «ښايي شل زره» کېښود — د هغه اټکل، دلته د هغه په توګه چاپ شوی. په دواړو شمېرو کې لږ، محمود جګړه په بشپړه توګه وګټله.',
          },
        ],
      },
      {
        heading: { en: 'The siege of Isfahan — a crown handed over', fa: 'محاصرهٔ اصفهان — تاجی سپرده‌شده', ps: 'د اصفهان محاصره — یو سپارل شوی تاج' },
        body: [
          {
            en: 'Then came the siege. For months Isfahan starved behind its walls, and in October 1722 Shah Sultan Husayn surrendered his crown to the Afghan. The 1911 Britannica preserves the scene as the age told it: the Shah came out, and with his own hand fixed the royal plume upon Mahmud’s turban. The Encyclopaedia Iranica dates the act the same way: in 1135/1722 Mahmud deposed Sultan Husayn and proclaimed himself Shah of Persia at Isfahan.',
            fa: 'سپس محاصره آمد. ماه‌ها اصفهان پشت دیوارهایش گرسنه ماند، و در اکتبر ۱۷۲۲ شاه سلطان حسین تاجش را به افغان سپرد. بریتانیکای ۱۹۱۱ صحنه را چنان‌که روزگار می‌گفت نگه داشته است: شاه بیرون آمد و با دست خود پر شاهی را بر دستار محمود بست. ایرانیکا کار را همان‌گونه تاریخ می‌گذارد: در ۱۱۳۵/۱۷۲۲ محمود سلطان حسین را برکنار کرد و خود را در اصفهان شاه فارس خواند.',
            ps: 'بیا محاصره راغله. میاشتې اصفهان د خپلو دېوالونو شاته وږی پاتې شو، او د ۱۷۲۲ په اکتوبر کې شاه سلطان حسین خپل تاج افغان ته وسپاره. د ۱۹۱۱ بریتانیکا هغه صحنه لکه څنګه چې زمانې ویلې ساتلې ده: شاه راووت او په خپل لاس یې شاهي بڼکه د محمود په پګړۍ وتړله. ایرانیکا کار په هماغه ډول تاریخوي: په ۱۱۳۵/۱۷۲۲ کې محمود سلطان حسین لرې کړ او ځان یې په اصفهان کې د فارس شاه اعلان کړ.',
          },
          {
            en: 'The coin below is the claim struck in metal: Mahmud’s silver, minted in his name as Shah, carrying the year 1136 of the Hijra — 1723–24. A Kandahar mayor’s son had put his name on the money of Persia.',
            fa: 'سکهٔ زیر همان ادعاست که در فلز زده شده: نقرهٔ محمود، به نامش چون شاه ضرب‌شده، با سال ۱۱۳۶ هجری — ۱۷۲۳–۲۴. پسر کلانتری از قندهار نامش را بر پول فارس گذاشته بود.',
            ps: 'لاندې سکه هماغه دعوه ده چې په فلز وهل شوې: د محمود سپین زر، د شاه په نوم یې وهل شوي، د هجرت ۱۱۳۶ کال پرې — ۱۷۲۳–۲۴. د کندهار د یوه کلانتر زوی خپل نوم د فارس پر پیسو ایښی و.',
          },
        ],
        image: {
          src: worldMedia('mahmud-hotak/s1.webp'),
          credit: P('M.samei', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mahmud_Hotak_Coin.jpg'),
          caption: {
            en: 'Both faces of Mahmud Hotak’s silver coin — struck in his name as Shah of Persia; the date 1136 AH (1723–24) is visible on the left face.',
            fa: 'هر دو روی سکهٔ نقرهٔ محمود هوتک — به نامش چون شاه فارس زده‌شده؛ تاریخ ۱۱۳۶ هجری (۱۷۲۳–۲۴) بر روی چپ دیده می‌شود.',
            ps: 'د محمود هوتک د سپینو زرو سکې دواړه مخونه — د فارس د شاه په نوم یې وهل شوې؛ ۱۱۳۶ هجري (۱۷۲۳–۲۴) نېټه په کیڼ مخ ښکاري.',
          },
        },
      },
      {
        heading: { en: 'A short, violent coda', fa: 'پایان‌بندی کوتاه و خشن', ps: 'یو لنډ، تاوتریخوالی ډک پای' },
        body: [
          {
            en: 'Mahmud’s reign in Persia lasted two and a half years. The 1911 Britannica records his death on 22 April 1725, aged twenty-seven. His cousin Ashraf succeeded him — Iranica dates Ashraf’s taking of the throne to 26 April 1725 — and held the Afghan conquest together until Nader Qoli Beg destroyed his army at Damghan on 29 September 1729.',
            fa: 'فرمانروایی محمود در فارس دو سال و نیم دوام آورد. بریتانیکای ۱۹۱۱ مرگش را در ۲۲ اپریل ۱۷۲۵ ثبت می‌کند، در بیست‌وهفت‌سالگی. پسرعمویش اشرف جانشینش شد — ایرانیکا گرفتن تخت از سوی اشرف را ۲۶ اپریل ۱۷۲۵ می‌گذارد — و گشودن افغان را تا آن‌گاه نگه داشت که نادر قلی بیگ سپاهش را در دامغان در ۲۹ سپتمبر ۱۷۲۹ نابود کرد.',
            ps: 'په فارس کې د محمود واکمني دوه نېم کاله وپاېده. د ۱۹۱۱ بریتانیکا یې مړینه د ۱۷۲۵ د اپریل په ۲۲مه ثبتوي، په اوویشت کلنۍ کې. تره زوی یې اشرف یې ځایناستی شو — ایرانیکا د اشرف د تخت اخیستل د ۱۷۲۵ د اپریل ۲۶مه ږدي — او افغان نیونه یې تر هغه وساتله چې نادر قلي بېګ یې پوځ په دامغان کې د ۱۷۲۹ د سپتمبر په ۲۹مه له منځه یوړ.',
          },
          {
            en: 'The dynasty itself died at home: in 1738 Nader, now Shah of Persia, took Kandahar from the last Hotak, Hussain — ending the house Mirwais had founded twenty-nine years before. Persia had been ruled from Kandahar for seven of those years. It would not happen again.',
            fa: 'خود سلسله در خانه مرد: در ۱۷۳۸ نادر، اکنون شاه فارس، قندهار را از واپسین هوتک، حسین، گرفت — و خانه‌ای را پایان داد که میرویس بیست‌ونه سال پیش بنیاد گذاشته بود. فارس هفت سال از آن سال‌ها از قندهار فرمان رانده شده بود. دیگر هرگز پیش نیامد.',
            ps: 'لړۍ پخپله په کور کې مړه شوه: په ۱۷۳۸ کې نادر، اوس د فارس شاه، کندهار له وروستي هوتک، حسین، څخه واخیست — او هغه کور یې پای ته ورساوه چې میرویس نهه ویشت کاله مخکې بنسټ کړی و. فارس د هغو کلونو اووه کاله له کندهار څخه چلېدلی و. بیا هېڅکله ونه شو.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('mahmud-hotak/closer.webp'),
      caption: {
        en: 'One face of Mahmud’s coin — the name of a Kandahar family, struck as the money of an empire.',
        fa: 'یک روی سکهٔ محمود — نام خانواده‌ای قندهاری، زده‌شده چون پول امپراتوری.',
        ps: 'د محمود د سکې یو مخ — د یوې کندهارۍ کورنۍ نوم، د یوې امپراتورۍ د پیسو په توګه وهل شوی.',
      },
      credit: P('M.samei', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mahmud_Hotak_Coin.jpg'),
    },
    facts: [
      {
        text: { en: 'At Gulnabad on 8 March 1722 Mahmud’s Afghans defeated a Persian army the 1911 Britannica puts at 50,000 — “could not count half that number” themselves.', fa: 'در گلون‌آباد در ۸ مارچ ۱۷۲۲ افغان‌های محمود سپاهی فارسی را شکست دادند که بریتانیکای ۱۹۱۱ آن را ۵۰٬۰۰۰ می‌گذارد — خودشان «نیم آن شمار را هم نمی‌توانستند داشته باشند».', ps: 'په ګلون اباد کې د ۱۷۲۲ د مارچ په ۸مه د محمود افغانانو یوه فارسي پوځ ته ماتې ورکړه چې د ۱۹۱۱ بریتانیکا هغه ۵۰٬۰۰۰ ږدي — خپله یې «د هغه شمېر نیمایي هم نه شو درلودای».' },
        source: 'Encyclopaedia Britannica (1911) — Persia: History',
      },
      {
        text: { en: 'In October 1722, after the siege of Isfahan, Sultan Husayn surrendered and Mahmud was proclaimed Shah of Persia.', fa: 'در اکتبر ۱۷۲۲، پس از محاصرهٔ اصفهان، سلطان حسین تسلیم شد و محمود شاه فارس خوانده شد.', ps: 'د ۱۷۲۲ په اکتوبر کې، د اصفهان له محاصرې وروسته، سلطان حسین تسلیم شو او محمود د فارس شاه اعلان شو.' },
        source: 'Encyclopaedia Iranica — AŠRAF ḠILZAY · Encyclopaedia Britannica (1911)',
      },
      {
        text: { en: 'Mahmud died on 22 April 1725, aged 27; his cousin Ashraf took the throne on 26 April 1725 and was destroyed at Damghan on 29 September 1729.', fa: 'محمود در ۲۲ اپریل ۱۷۲۵، در ۲۷سالگی، درگذشت؛ پسرعمویش اشرف در ۲۶ اپریل ۱۷۲۵ تخت را گرفت و در ۲۹ سپتمبر ۱۷۲۹ در دامغان نابود شد.', ps: 'محمود د ۱۷۲۵ د اپریل په ۲۲مه، په ۲۷ کلنۍ کې، مړ شو؛ تره زوی یې اشرف د ۱۷۲۵ د اپریل په ۲۶مه تخت واخیست او د ۱۷۲۹ د سپتمبر په ۲۹مه په دامغان کې له منځه لاړ.' },
        source: 'Encyclopaedia Britannica (1911) — Persia: History · Encyclopaedia Iranica — AŠRAF ḠILZAY',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — AŠRAF ḠILZAY', url: 'https://www.iranicaonline.org/articles/asraf-gilzay-the-afghan-chief-who-ruled-as-shah-over-part-of-iran-from-1137-1725-to-1142-1729/' },
      { label: 'Encyclopaedia Britannica (1911) — Persia: History (Wikisource)' },
      { label: 'EBSCO Research Starters — Persian-Afghan Wars' },
    ],
    credits: [
      'Hero photograph: M.samei — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph: M.samei — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['mirwais-hotak', 'ahmad-shah-baba', 'the-first-anglo-afghan-war'],
  },
  {
    slug: 'the-first-anglo-afghan-war',
    sections: [
      {
        heading: { en: 'The Simla Manifesto — October 1838', fa: 'مانیفست سیملا — اکتبر ۱۸۳۸', ps: 'د سیملا اعلامیه — اکتوبر ۱۸۳۸' },
        body: [
          {
            en: 'The war began as paperwork. In October 1838 the governor-general, Lord Auckland, issued the Simla Manifesto: it accused Emir Dost Mohammad of hostility, renounced the treaty with him, and announced that Shah Shuja — a Sadozai prince in British exile for thirty years — would be put back on the throne of Kabul, with British support. The Library of Congress’s history names the whole enterprise from its other end: “Auckland’s Folly,” it says, “would turn out to be an unmitigated disaster.”',
            fa: 'جنگ چون کاغذبازی آغاز شد. در اکتبر ۱۸۳۸ والی کل، لرد اوکلند، مانیفست سیملا را داد: امیر دوست‌محمد را به دشمنی متهم کرد، پیمان با او را برید، و اعلام کرد که شاه شجاع — شاهزادهٔ صدوزایی سی سال در تبعید بریتانیا — با پشتیبانی بریتانیا بر تخت کابل بازگردانده می‌شود. تاریخ کتابخانهٔ کنگره همهٔ کار را از سر دیگرش می‌نامد: «نادانی اوکلند»، می‌گوید، «فاجعه‌ای بی‌کم‌وکاست از آب درمی‌آمد».',
            ps: 'جګړه د کاغذبازۍ په توګه پیل شوه. د ۱۸۳۸ په اکتوبر کې لوی والي، لارډ اکلنډ، د سیملا اعلامیه ورکړه: امیر دوست محمد یې په دښمنۍ تورن کړ، له هغه سره یې تړون پرې کړ، او اعلان یې وکړ چې شاه شجاع — یو سدوزی شاهزاده چې دېرش کاله د بریتانیا په جلاوطنۍ کې و — به د بریتانیا په ملاتړ د کابل پر تخت بېرته کېنول شي. د کانګرس کتابتون تاریخ ټول کار له بل سر څخه نوموي: «د اکلنډ ناداني»، هغه وايي، «یو بشپړ ناورین به شي».',
          },
        ],
      },
      {
        heading: { en: 'The easy half — 1839', fa: 'نیمهٔ آسان — ۱۸۳۹', ps: 'اسانه نیمه — ۱۸۳۹' },
        body: [
          {
            en: 'The Army of the Indus reached Quetta in late March 1839, took Kandahar without a battle in April, and stormed the great fortress of Ghazni in July — the print below shows that assault, the war’s one clean triumph. In August, Shah Shuja was enthroned at Kabul. On paper, the manifesto had worked perfectly.',
            fa: 'سپاه سند در پایان مارچ ۱۸۳۹ به کویته رسید، قندهار را در اپریل بی‌نبرد گرفت، و در جولای بر دژ بزرگ غزنی تاخت — چاپ زیر آن یورش را نشان می‌دهد، تنها پیروزی پاک جنگ. در اگست، شاه شجاع در کابل بر تخت نشست. بر کاغذ، مانیفست بی‌نقص کار کرده بود.',
            ps: 'د سند پوځ د ۱۸۳۹ د مارچ په پای کې کویټې ته ورسېد، کندهار یې په اپریل کې بې جګړې ونیو، او په جولای کې یې د غزني پر لویې کلا برید وکړ — لاندې چاپ هغه برید ښيي، د جګړې یوازېنۍ پاکه بریا. په اګست کې، شاه شجاع په کابل کې پر تخت کېناست. پر کاغذ، اعلامیې بشپړ کار کړی و.',
          },
        ],
      },
      {
        heading: { en: 'A throne held up by foreign money', fa: 'تختی بر پول بیگانه استوار', ps: 'یو تخت پر بهرنیو پیسو ولاړ' },
        body: [
          {
            en: 'It had not. The Library of Congress states the occupation’s fatal fact in one sentence: “Shah Shuja’s power rested entirely on British money and arms.” The subsidies that bought the tribal chiefs were cut as an economy measure; the chiefs, unpaid, turned. By 1840 the British were paying for a puppet whose strings everyone could see.',
            fa: 'نکرده بود. کتابخانهٔ کنگره واقعیت کشندهٔ اشغال را در یک جمله می‌گوید: «قدرت شاه شجاع یکسره بر پول و سلاح بریتانیا استوار بود». مقرری‌هایی که سرداران قبیله را می‌خرید، به بهانهٔ صرفه‌جویی بریده شد؛ سرداران، بی‌پول، برگشتند. تا ۱۸۴۰ بریتانیا برای دست‌نشانده‌ای پول می‌داد که رشته‌هایش را همه می‌دیدند.',
            ps: 'نه و کړی. د کانګرس کتابتون د اشغال وژونکی حقیقت په یوه جمله کې وايي: «د شاه شجاع واک په بشپړه توګه د بریتانیا پر پیسو او وسلو ولاړ و». هغه معاشونه چې قبیلوي مشران یې اخیستل، د سپما په پلمه پرې شول؛ مشرانو، بې پیسو، مخ واړوه. تر ۱۸۴۰ پورې بریتانیا د یوه ګوډاګي لپاره پیسې ورکولې چې تارونه یې هرچا لیدل.',
          },
        ],
        image: {
          src: worldMedia('the-first-anglo-afghan-war/s1.webp'),
          credit: P('Louis Haghe after James Atkinson', 'Public domain', 'https://commons.wikimedia.org/wiki/File:The_Balla_Hissar_and_city_of_Caubul_from_the_upper_part_of_the_citadel_LCCN95509498.jpg'),
          caption: {
            en: 'The Bala Hissar fortress and the city of Kabul, from James Atkinson’s Sketches in Afghanistan (1842) — the capital the occupation held, and could not keep.',
            fa: 'دژ بالاحصار و شهر کابل، از «طرح‌هایی در افغانستان» جیمز اتکینسون (۱۸۴۲) — پایتختی که اشغال نگه داشت، و نتوانست نگه دارد.',
            ps: 'د بالاحصار کلا او د کابل ښار، د جیمز اتکینسون له «په افغانستان کې انځورونه» (۱۸۴۲) څخه — هغه پلازمېنه چې اشغال ونیوله، او وې نه شو ساتلای.',
          },
        },
      },
      {
        heading: { en: 'Dost Mohammad’s strange surrender — Parwan, 1840', fa: 'تسلیم شگفت دوست‌محمد — پروان، ۱۸۴۰', ps: 'د دوست محمد عجیبه تسلیمي — پروان، ۱۸۴۰' },
        body: [
          {
            en: 'The deposed emir had escaped his first captivity and was raising the country from the north. At Parwan on 2 November 1840 his men met the British — and Britannica’s account holds the war’s strangest moment: Dost Mohammad “had the upper hand, but the next day he surrendered to the British authorities in Kabul.” He rode in and gave himself up, and was exiled to India with honour. Historians still argue over why. The fact itself is not in dispute.',
            fa: 'امیر برکنارشده از نخستین اسارتش گریخته بود و کشور را از شمال برمی‌انگیخت. در پروان در ۲ نومبر ۱۸۴۰ مردانش با بریتانیا روبه‌رو شدند — و روایت بریتانیکا شگفت‌ترین دم جنگ را نگه داشته است: دوست‌محمد «دست بالا را داشت، اما روز پس از آن خود را به مقامات بریتانیا در کابل سپرد». سوار درآمد و خود را تسلیم کرد، و با ارج به هند تبعید شد. تاریخ‌نگاران هنوز بر سر چرایش بحث می‌کنند. خود واقعیت محل بحث نیست.',
            ps: 'لرې کړای شوي امیر له خپل لومړي بند څخه تښتېدلی و او هېواد یې له شمال څخه راپاڅوه. په پروان کې د ۱۸۴۰ د نومبر په ۲مه یې سړي له بریتانیا سره مخ شول — او د بریتانیکا روایت د جګړې تر ټولو عجیبه شېبه ساتي: دوست محمد «پورته لاس درلود، خو بله ورځ یې ځان په کابل کې برتانوي چارواکو ته وسپاره». هغه سپور راغی او ځان یې وسپاره، او په درناوي هند ته جلاوطن شو. تاریخپوهان لا هم د هغه په لامل بحث کوي. پخپله حقیقت په بحث کې نه دی.',
          },
        ],
      },
      {
        heading: { en: 'October 1841 — the floor gives way', fa: 'اکتبر ۱۸۴۱ — کف فرو می‌ریزد', ps: 'اکتوبر ۱۸۴۱ — فرش لویږي' },
        body: [
          {
            en: 'In October 1841 the tribes of the Kohistan rallied to Dost Mohammad’s son Akbar Khan, who advanced from Bamiyan. Kabul rose. The political officers were murdered, the garrison besieged in its cantonments — and the occupation entered its final winter, the one told in the next story: the retreat of January 1842.',
            fa: 'در اکتبر ۱۸۴۱ قبیله‌های کوهستان گرد پسر دوست‌محمد، اکبر خان، آمدند که از بامیان پیش می‌آمد. کابل برخاست. افسران سیاسی کشته شدند، پادگان در اردوگاه‌هایش محاصره شد — و اشغال به واپسین زمستانش درآمد، همان که در داستان پسین گفته می‌شود: عقب‌نشینی جنوری ۱۸۴۲.',
            ps: 'د ۱۸۴۱ په اکتوبر کې د کوهستان قبیلې د دوست محمد د زوی، اکبر خان، په شاوخوا راټولې شوې چې له بامیان څخه راتله. کابل راپاڅېد. سیاسي افسران ووژل شول، پوځي اډه په خپلو کمپونو کې محاصره شوه — او اشغال خپل وروستي ژمي ته ننوت، هغه چې په بله کیسه کې ویل کېږي: د ۱۸۴۲ د جنوري په شا تګ.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('the-first-anglo-afghan-war/closer.webp'),
      caption: {
        en: 'The storming of Ghazni, July 1839 — the war’s easy half, before the occupation began to fail.',
        fa: 'تاختن بر غزنی، جولای ۱۸۳۹ — نیمهٔ آسان جنگ، پیش از آن‌که اشغال شکست‌خوردن گیرد.',
        ps: 'پر غزني برید، جولای ۱۸۳۹ — د جګړې اسانه نیمه، مخکې له دې چې اشغال ناکامېدل پیل کړي.',
      },
      credit: P('W. Taylor', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Storming_Column_entering_Fortress_at_Ghuznee.jpg'),
    },
    facts: [
      {
        text: { en: 'The Simla Manifesto of October 1838 announced Shah Shuja’s restoration and renounced the treaty with Dost Mohammad — the First Anglo-Afghan War’s founding document.', fa: 'مانیفست سیملا در اکتبر ۱۸۳۸ بازگشت شاه شجاع را اعلام کرد و پیمان با دوست‌محمد را برید — سند بنیادگذار جنگ نخست افغان و انگلیس.', ps: 'د ۱۸۳۸ د اکتوبر د سیملا اعلامیې د شاه شجاع راستنېدل اعلان کړل او له دوست محمد سره یې تړون پرې کړ — د لومړۍ انګلیس-افغان جګړې بنسټیز سند.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
      {
        text: { en: 'In 1839 the British took Kandahar without a battle, stormed Ghazni in July, and enthroned Shuja at Kabul in August — but “Shah Shuja’s power rested entirely on British money and arms.”', fa: 'در ۱۸۳۹ بریتانیا قندهار را بی‌نبرد گرفت، در جولای بر غزنی تاخت، و در اگست شجاع را در کابل بر تخت نشاند — اما «قدرت شاه شجاع یکسره بر پول و سلاح بریتانیا استوار بود».', ps: 'په ۱۸۳۹ کې بریتانیا کندهار بې جګړې ونیو، په جولای کې یې پر غزني برید وکړ، او په اګست کې یې شجاع په کابل کې پر تخت کېناوه — خو «د شاه شجاع واک په بشپړه توګه د بریتانیا پر پیسو او وسلو ولاړ و».' },
        source: 'U.S. Library of Congress — Country Studies',
      },
      {
        text: { en: 'At Parwan on 2 November 1840 Dost Mohammad had the upper hand — and surrendered the next day, the war’s most debated decision.', fa: 'در پروان در ۲ نومبر ۱۸۴۰ دوست‌محمد دست بالا را داشت — و روز پس از آن تسلیم شد، پر بحث‌ترین تصمیم جنگ.', ps: 'په پروان کې د ۱۸۴۰ د نومبر په ۲مه دوست محمد پورته لاس درلود — او بله ورځ تسلیم شو، د جګړې تر ټولو بحث شوې پرېکړه.' },
        source: 'Encyclopaedia Britannica — Afghanistan: Dōst Moḥammad',
      },
    ],
    sources: [
      { label: 'U.S. Library of Congress — Country Studies: The First Anglo-Afghan War', url: 'https://countrystudies.us/afghanistan/13.htm' },
      { label: 'Encyclopaedia Britannica — Afghanistan: Dōst Moḥammad (1826–39, 1843–63)' },
    ],
    credits: [
      'Hero photograph: W. Taylor — public domain — via Wikimedia Commons.',
      'Section photograph: Louis Haghe after James Atkinson, 1842 — public domain — via Wikimedia Commons.',
    ],
    related: ['the-1842-retreat', 'dost-mohammad', 'gandamak-and-cavagnari'],
  },
  {
    slug: 'the-1842-retreat',
    sections: [
      {
        heading: { en: '1 January 1842 — a negotiated exodus', fa: '۱ جنوری ۱۸۴۲ — کوچی پیمان‌بسته', ps: 'د ۱۸۴۲ د جنوري ۱مه — یو تړون شوی وتل' },
        body: [
          {
            en: 'The occupation ended in a contract. On 1 January 1842 the British command signed an agreement with the Afghan chiefs: the garrison would evacuate Kabul and march out to India, unmolested. The Library of Congress gives the column’s size, and the number is the story: “more than 16,000 people — about 4,500 military personnel and as many as 12,000 camp followers.” An army was a minority of its own retreat.',
            fa: 'اشغال با پیمانی پایان یافت. در ۱ جنوری ۱۸۴۲ فرماندهی بریتانیا با سرداران افغان پیمانی بست: پادگان کابل را خالی می‌کرد و بی‌آزار به سوی هند می‌رفت. کتابخانهٔ کنگره شمار ستون را می‌دهد، و همان شمار داستان است: «بیش از ۱۶٬۰۰۰ تن — نزدیک ۴٬۵۰۰ پرسنل نظامی و تا ۱۲٬۰۰۰ دنباله‌رو اردوگاه». سپاه اقلیت عقب‌نشینی خودش بود.',
            ps: 'اشغال په یوه تړون پای ته ورسېد. د ۱۸۴۲ د جنوري په ۱مه برتانوي قوماندې له افغان مشرانو سره یو تړون لاسلیک کړ: پوځي اډه به کابل تش کړي او بې ځورونې به هند ته ولاړه شي. د کانګرس کتابتون د ستون شمېر ورکوي، او هماغه شمېر کیسه ده: «له ۱۶٬۰۰۰ څخه ډېر خلک — شاوخوا ۴٬۵۰۰ پوځي پرسونل او تر ۱۲٬۰۰۰ پورې د لښکر ملګري». یو پوځ د خپل په شا تګ لږکی و.',
          },
        ],
      },
      {
        heading: { en: '6 January — into the snow, in her own words', fa: '۶ جنوری — به سوی برف، با سخن خودش', ps: '۶ جنوري — واورې ته، په خپلو ټکو کې' },
        body: [
          {
            en: 'They marched out on 6 January, into deep winter. Lady Sale — wife of Brigadier Robert Sale, who was fighting with the Jalalabad garrison — kept a journal through the whole catastrophe, and her entry for the first day is the retreat’s most famous sentence: “Thursday, 6th January, 1842 — We marched from Cabul at 9 A.M., consisting of about 4500 fighting men, and 12,000 followers. As we passed the Mahomed Ruffee’s fort, the matchlock men on it fired at the troops.”',
            fa: 'در ۶ جنوری، به ژرفای زمستان، بیرون رفتند. لیدی سیل — همسر بریگادیر رابرت سیل، که با پادگان جلال‌آباد می‌جنگید — در سراسر فاجعه روزنامه‌ای نگه داشت، و نوشته‌اش برای روز نخست نامورترین جملهٔ عقب‌نشینی است: «پنجشنبه، ۶ جنوری ۱۸۴۲ — ما ساعت ۹ صبح از کابل رفتیم، نزدیک ۴٬۵۰۰ مرد جنگی و ۱۲٬۰۰۰ دنباله‌رو. چون از کنار قلعهٔ محمد رفیع گذشتیم، تفنگ‌داران فتیله‌ای بر آن به سوی سپاه آتش گشودند.»',
            ps: 'هغوی د جنوري په ۶مه، د ژمي په ژورو کې، ووتو. لیډي سیل — د بریګاډیر رابرټ سیل مېرمن، چې د جلال اباد له پوځي اډې سره جنګېده — د ټول ناورین په اوږدو کې یوه ورځپاڼه وساتله، او د لومړۍ ورځې لپاره یې لیکنه د په شا تګ تر ټولو مشهوره جمله ده: «پنجشنبه، د ۱۸۴۲ د جنوري ۶مه — موږ د سهار په ۹ بجو له کابل څخه ووتو، شاوخوا ۴٬۵۰۰ جنګي سړي او ۱۲٬۰۰۰ ملګري. کله چې موږ د محمد رفیع له کلا تېر شو، پر هغې فتیله یي ټوپکوالو پر سرتېرو ډزې وکړې.»',
          },
        ],
        image: {
          src: worldMedia('the-1842-retreat/s1.webp'),
          credit: P('Elizabeth Thompson (Lady Butler)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Remnants_of_an_army.jpg'),
          caption: {
            en: '“Remnants of an Army” (1879), by Elizabeth Thompson, Lady Butler — Dr Brydon rides into Jalalabad on a dying horse. The painting made him a legend; the footnote below matters more.',
            fa: '«بازمانده‌های یک سپاه» (۱۸۷۹)، از الیزابت تامپسون، لیدی باتلر — دکتر برایدن بر اسبی در حال مرگ به جلال‌آباد درمی‌آید. نقاشی او را افسانه کرد؛ یادداشت زیر مهم‌تر است.',
            ps: '«د یوه پوځ پاتې شوني» (۱۸۷۹)، د الیزابت ټامپسون، لیډي بټلر — ډاکټر برایډن پر یوه مړ کېدونکي اس جلال اباد ته ننوځي. انځور هغه افسانه کړ؛ لاندې یادښت ډېر مهم دی.',
          },
        },
      },
      {
        heading: { en: 'The passes — and the last stand', fa: 'گردنه‌ها — و واپسین ایستادگی', ps: 'کوتلونه — او وروستی درېدل' },
        body: [
          {
            en: 'The passes between Kabul and Jalalabad did the rest. Snow, hunger and Ghilzai marksmen cut the column down day by day; the promised safe passage dissolved; Akbar Khan took hostages, Lady Sale among them. By mid-January the column had ceased to exist as an army — its last organised stand came at Gandamak, painted below by William Barnes Wollen in 1898: the remnant of the 44th Foot, on a bare hill, refusing to the end.',
            fa: 'گردنه‌های میان کابل و جلال‌آباد کار را به پایان رساندند. برف، گرسنگی و نشانه‌گیران غلجایی ستون را روزبه‌روز بریدند؛ وعدهٔ گذر امن از هم پاشید؛ اکبر خان گروگان‌ها گرفت، لیدی سیل در میان‌شان. تا میانهٔ جنوری ستون دیگر چون سپاه وجود نداشت — واپسین ایستادگی سازمان‌یافته‌اش در گندمک آمد، در نقاشی زیر از ویلیام بارنز وولن در ۱۸۹۸: بازماندهٔ پیاده‌نظام ۴۴، بر تپه‌ای برهنه، تا پایان نپذیرفته.',
            ps: 'د کابل او جلال اباد ترمنځ کوتلونو پاتې کار وکړ. واورې، لوږې او غلجي نښه ویشتونکو ستون ورځ په ورځ پرې کړ؛ د خوندي تېرېدو ژمنه ونړېده؛ اکبر خان یرغمل واخیستل، لیډي سیل په کې وه. د جنوري تر مینځ پورې ستون د پوځ په توګه نور شتون نه درلود — وروستی منظم درېدل یې په ګندمک کې راغلل، په لاندې انځور کې د ویلیم بارنز وولن له خوا په ۱۸۹۸ کې: د ۴۴م پلي ځواک پاتې شوني، پر یوه لوڅه غونډۍ، تر پایه نه منونکي.',
          },
        ],
        image: {
          src: worldMedia('the-1842-retreat/s2.webp'),
          credit: P('William Barnes Wollen', 'Public domain', ''),
          caption: {
            en: '“The Last Stand” — Wollen’s 1898 painting of the 44th Foot’s remnant at Gandamak, the retreat’s final organised resistance.',
            fa: '«واپسین ایستادگی» — نقاشی وولن در ۱۸۹۸ از بازماندهٔ پیاده‌نظام ۴۴ در گندمک، واپسین مقاومت سازمان‌یافتهٔ عقب‌نشینی.',
            ps: '«وروستی درېدل» — د وولن د ۱۸۹۸ انځور د ګندمک کې د ۴۴م پلي ځواک د پاتې شونو، د په شا تګ وروستی منظم مقاومت.',
          },
        },
      },
      {
        heading: { en: 'Dr Brydon — and the honest footnote', fa: 'دکتر برایدن — و یادداشت صادقانه', ps: 'ډاکټر برایډن — او رښتینی یادښت' },
        body: [
          {
            en: 'On 13 January a lone rider on a dying horse reached the walls of Jalalabad: assistant surgeon William Brydon. He entered British memory as “the sole survivor” — and the Library of Congress corrects the legend in the same breath: Brydon is “frequently mentioned as the only survivor of the army,” but “a few more survived as prisoners and hostages” — Lady Sale and the other captives among them, freed the following autumn. The painting above is the legend. This paragraph is the fact.',
            fa: 'در ۱۳ جنوری سواری تنها بر اسبی در حال مرگ به دیوارهای جلال‌آباد رسید: جراح دستیار ویلیام برایدن. او در یاد بریتانیا چون «تنها بازمانده» درآمد — و کتابخانهٔ کنگره در همان دم افسانه را درست می‌کند: برایدن «بارها تنها بازماندهٔ سپاه خوانده می‌شود»، اما «چند تن دیگر چون اسیر و گروگان ماندند» — لیدی سیل و اسیران دیگر در میان‌شان، که پاییز پس از آن آزاد شدند. نقاشی بالا افسانه است. این پاراگراف واقعیت است.',
            ps: 'د جنوري په ۱۳مه یو یوازېنی سپور پر یوه مړ کېدونکي اس د جلال اباد دېوالونو ته ورسېد: مرستیال جراح ویلیم برایډن. هغه د بریتانیا په یاد کې د «یوازېني ژوندي پاتې» په توګه ننوت — او د کانګرس کتابتون په هماغه دم افسانه سمي: برایډن «ډېری وخت د پوځ یوازېنی ژوندی پاتې بلل کېږي»، خو «څو نور د بندیانو او یرغملو په توګه ژوندي پاتې شول» — لیډي سیل او نور بندیان په کې، چې راتلونکی منی ازاد شول. پورته انځور افسانه ده. دا پراګراف حقیقت دی.',
          },
        ],
      },
      {
        heading: { en: 'The woman who wrote it down', fa: 'زنی که آن را نوشت', ps: 'هغه ښځه چې هغه یې ولیکه' },
        body: [
          {
            en: 'Lady Sale survived her captivity — and published. Her Journal of the Disasters in Affghanistan, 1841–2 appeared in London in 1843, from the publisher John Murray, and became the war’s defining first-hand account: written by a participant, a hostage and a widow of the empire’s illusions — her husband died in 1845, still on campaign. When this library tells the retreat, it is her dates and her numbers that anchor it.',
            fa: 'لیدی سیل از اسارتش جان به در برد — و چاپ کرد. «روزنامهٔ فاجعه‌ها در افغانستان، ۱۸۴۱–۲» او در ۱۸۴۳ در لندن، از ناشر جان موری، درآمد و روایت دست‌اول تعریف‌کنندهٔ جنگ شد: نوشتهٔ شرکت‌کننده‌ای، گروگانی و بیوهٔ توهم‌های امپراتوری — شوهرش در ۱۸۴۵ درگذشت، هنوز در لشکرکشی. چون این کتابخانه عقب‌نشینی را می‌گوید، تاریخ‌ها و شمارهای اوست که لنگرش می‌اندازد.',
            ps: 'لیډي سیل له خپل بند څخه ژوندۍ پاتې شوه — او چاپ یې کړ. د هغې «په افغانستان کې د ناورینونو ورځپاڼه، ۱۸۴۱–۲» په ۱۸۴۳ کې په لندن کې، د خپرونکي جان موري څخه، راووتله او د جګړې تعریفوونکی لومړی لاس روایت شو: د یوې ګډونوالې، یوې یرغملې او د امپراتورۍ د وهمونو د یوې کونډې لیکنه — مېړه یې په ۱۸۴۵ کې مړ شو، لا په لښکر کې. کله چې دا کتابتون په شا تګ وايي، د هغې نېټې او شمېرې دي چې هغه تړي.',
          },
        ],
      },
      {
        heading: { en: 'Autumn 1842 — the return, and the departure', fa: 'پاییز ۱۸۴۲ — بازگشت، و رفتن', ps: 'منی ۱۸۴۲ — راستنېدل، او وتل' },
        body: [
          {
            en: 'Shah Shuja, the king the British had installed, was assassinated in April 1842. That autumn a British army returned to Kabul — rescued the prisoners, including Lady Sale, burned the city’s great covered bazaar in reprisal, and then left Afghanistan altogether. Dost Mohammad came back from exile to the throne he had never stopped claiming. The first war was over; its lesson had forty years to wait for its second telling.',
            fa: 'شاه شجاع، پادشاهی که بریتانیا نشانده بود، در اپریل ۱۸۴۲ کشته شد. آن پاییز سپاهی بریتانیایی به کابل بازگشت — اسیران را، لیدی سیل در میان‌شان، رهانید، بازار بزرگ سرپوشیدهٔ شهر را به تلافی سوختاند، و سپس افغانستان را یکسره ترک کرد. دوست‌محمد از تبعید به تختی بازگشت که هرگز از ادعایش باز نایستاده بود. جنگ نخست پایان یافته بود؛ درسش چهل سال در انتظار بازگویی دومش ماند.',
            ps: 'شاه شجاع، هغه پاچا چې بریتانیا کېنولی و، د ۱۸۴۲ په اپریل کې ووژل شو. هغه منی یو برتانوي پوځ کابل ته راستون شو — بندیان یې، لیډي سیل په کې، وژغورل، د ښار لوی پټ بازار یې په غچ کې وسوځوه، او بیا یې افغانستان په بشپړه توګه پرېښود. دوست محمد له جلاوطنۍ هغه تخت ته راستون شو چې هېڅکله یې له دعوې لاس نه و اخیستی. لومړۍ جګړه پای ته رسېدلې وه؛ درس یې څلوېښت کاله د خپل دویم ویلو په تمه پاتې شو.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('the-1842-retreat/closer.webp'),
      caption: {
        en: 'The last stand at Gandamak, detail — of more than 16,000 who marched out of Kabul, the prisoners and hostages were nearly all who lived.',
        fa: 'واپسین ایستادگی در گندمک، جزئیات — از بیش از ۱۶٬۰۰۰ تن که از کابل بیرون رفتند، اسیران و گروگان‌ها نزدیک همهٔ زنده‌ماندگان بودند.',
        ps: 'په ګندمک کې وروستی درېدل، تفصیل — له هغو ۱۶٬۰۰۰ څخه ډېرو چې له کابل څخه ووتل، بندیان او یرغمل نږدې ټول ژوندي پاتې شوي وو.',
      },
      credit: P('William Barnes Wollen', 'Public domain', ''),
    },
    facts: [
      {
        text: { en: 'The retreating column numbered more than 16,000 — about 4,500 soldiers and as many as 12,000 camp followers.', fa: 'ستون عقب‌نشینی بیش از ۱۶٬۰۰۰ تن بود — نزدیک ۴٬۵۰۰ سرباز و تا ۱۲٬۰۰۰ دنباله‌رو اردوگاه.', ps: 'په شا تلونکی ستون له ۱۶٬۰۰۰ څخه ډېر و — شاوخوا ۴٬۵۰۰ سرتېري او تر ۱۲٬۰۰۰ پورې د لښکر ملګري.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
      {
        text: { en: 'Dr Brydon is “frequently mentioned as the only survivor” — but a few more survived as prisoners and hostages, Lady Sale among them.', fa: 'دکتر برایدن «بارها تنها بازمانده خوانده می‌شود» — اما چند تن دیگر چون اسیر و گروگان ماندند، لیدی سیل در میان‌شان.', ps: 'ډاکټر برایډن «ډېری وخت یوازېنی ژوندی پاتې بلل کېږي» — خو څو نور د بندیانو او یرغملو په توګه پاتې شول، لیډي سیل په کې وه.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
      {
        text: { en: 'Lady Sale’s Journal of the Disasters in Affghanistan was published in London in 1843 — the retreat’s defining first-hand account, opening on 6 January 1842.', fa: '«روزنامهٔ فاجعه‌ها در افغانستان» لیدی سیل در ۱۸۴۳ در لندن چاپ شد — روایت دست‌اول تعریف‌کنندهٔ عقب‌نشینی، آغازشده در ۶ جنوری ۱۸۴۲.', ps: 'د لیډي سیل «په افغانستان کې د ناورینونو ورځپاڼه» په ۱۸۴۳ کې په لندن کې چاپ شوه — د په شا تګ تعریفوونکی لومړی لاس روایت، د ۱۸۴۲ د جنوري په ۶مه پیل شوی.' },
        source: 'Lady Sale, Journal (John Murray, London, 1843)',
      },
    ],
    sources: [
      { label: 'U.S. Library of Congress — Country Studies: The First Anglo-Afghan War', url: 'https://countrystudies.us/afghanistan/13.htm' },
      { label: 'Lady Sale — A Journal of the Disasters in Affghanistan, 1841–2 (London, 1843)', url: 'https://www.e-rara.ch/zut/doi/10.3931/e-rara-83677' },
    ],
    credits: [
      'Hero photograph: Louis Haghe after James Atkinson, 1842 — public domain — via Wikimedia Commons.',
      'Section photographs: Elizabeth Thompson (Lady Butler), 1879; William Barnes Wollen, 1898 — public domain — via Wikimedia Commons.',
    ],
    related: ['the-first-anglo-afghan-war', 'dost-mohammad', 'maiwand-and-malalai'],
  },
  {
    slug: 'gandamak-and-cavagnari',
    sections: [
      {
        heading: { en: '22 July 1878 — an uninvited mission', fa: '۲۲ جولای ۱۸۷۸ — هیئتی ناخوانده', ps: 'د ۱۸۷۸ د جولای ۲۲مه — یو نه بلل شوی پلاوی' },
        body: [
          {
            en: 'The Second Anglo-Afghan War began with a visit nobody in Kabul had asked for. On 22 July 1878, Iranica’s history of the treaty records, a Russian mission under General Stoletov arrived in Kabul and was received by Emir Sher Ali — while the Emir was still refusing to receive a British mission at all. London read the visit as a Russian hand on Afghanistan, and demanded the same welcome for its own envoy.',
            fa: 'جنگ دوم افغان و انگلیس با دیداری آغاز شد که هیچ‌کس در کابل نخواسته بودش. در ۲۲ جولای ۱۸۷۸، تاریخ پیمان در ایرانیکا ثبت می‌کند، هیئتی روسی زیر فرمان جنرال ستولیتوف به کابل رسید و امیر شیرعلی پذیرفتش — در حالی که امیر هنوز از پذیرفتن هیئتی بریتانیایی یکسره سر باز می‌زد. لندن آن دیدار را دستی روسی بر افغانستان خواند، و همان پذیرش را برای فرستادهٔ خود خواست.',
            ps: 'دویمه انګلیس-افغان جګړه په یوه لیدنه پیل شوه چې په کابل کې هېچا نه وه غوښتې. د ۱۸۷۸ د جولای په ۲۲مه، د تړون تاریخ په ایرانیکا کې ثبتوي، یو روسي پلاوی د جنرال سټولیټوف تر مشرۍ لاندې کابل ته ورسېد او امیر شیرعلي هغه ومنه — په داسې حال کې چې امیر لا هم د یوه برتانوي پلاوي له منلو په بشپړه توګه ډډه کوله. لندن هغه لیدنه پر افغانستان یو روسي لاس وباله، او د خپل استازي لپاره یې هماغه منل وغوښتل.',
          },
        ],
      },
      {
        heading: { en: 'Turned back at Ali Masjid — the road to war', fa: 'بازگردانده در علی‌مسجد — راه به سوی جنگ', ps: 'په علي مسجد کې بېرته ګرځول شوی — جګړې ته لار' },
        body: [
          {
            en: 'The British mission under Neville Chamberlain set out — and on 21 September 1878 was turned back at Ali Masjid, at the mouth of the Khyber Pass, by an Afghan officer acting on the Emir’s orders. An ultimatum followed, expiring 20 November; it was not met; and on 21 November 1878 Roberts set three British columns in motion. The second war had begun over the right to be received.',
            fa: 'هیئت بریتانیایی زیر فرمان نویل چمبرلین به راه افتاد — و در ۲۱ سپتمبر ۱۸۷۸ در علی‌مسجد، در دهانهٔ گذرگاه خیبر، از سوی افسری افغان به دستور امیر بازگردانده شد. اولتیماتومی آمد، پایانش ۲۰ نومبر؛ برآورده نشد؛ و در ۲۱ نومبر ۱۸۷۸ رابرتس سه ستون بریتانیایی را به حرکت درآورد. جنگ دوم بر سر حق پذیرفته‌شدن آغاز شده بود.',
            ps: 'برتانوي پلاوی د نیویل چمبرلین تر مشرۍ لاندې روان شو — او د ۱۸۷۸ د سپتمبر په ۲۱مه په علي مسجد کې، د خیبر کوتل په خوله کې، د یوه افغان افسر له خوا د امیر په امر بېرته وګرځول شو. یو الټیمېټم راغی، پای یې د نومبر ۲۰مه؛ پوره نه شو؛ او د ۱۸۷۸ د نومبر په ۲۱مه رابرټس درې برتانوي ستونونه په حرکت راوستل. دویمه جګړه د منل کېدو د حق پر سر پیل شوې وه.',
          },
        ],
      },
      {
        heading: { en: 'Sher Ali flees — and dies in the north', fa: 'شیرعلی می‌گریزد — و در شمال می‌میرد', ps: 'شیرعلي تښتي — او په شمال کې مړ کېږي' },
        body: [
          {
            en: 'Sher Ali left Kabul on 23 December 1878, hoping for Russian help that never came, and died near Balkh on 21 February 1879. His son Yaqub Khan inherited a lost war — and went to negotiate with the invader at a village called Gandamak.',
            fa: 'شیرعلی در ۲۳ دسمبر ۱۸۷۸ کابل را ترک کرد، به امید یاری روسیه که هرگز نیامد، و در ۲۱ فبروری ۱۸۷۹ نزدیک بلخ درگذشت. پسرش یعقوب خان جنگی باخته را به ارث برد — و رفت تا در روستایی به نام گندمک با مهاجم گفت‌وگو کند.',
            ps: 'شیرعلي د ۱۸۷۸ د ډسمبر په ۲۳مه کابل پرېښود، د روسیې د مرستې په تمه چې هېڅکله رانه غله، او د ۱۸۷۹ د فبروري په ۲۱مه بلخ ته نږدې مړ شو. زوی یې یعقوب خان یوه بایللې جګړه په میراث یوړه — او لاړ چې په یوه کلي کې چې ګندمک نومېده له یرغلګر سره خبرې وکړي.',
          },
        ],
      },
      {
        heading: { en: 'Gandamak, 26 May 1879 — the treaty', fa: 'گندمک، ۲۶ می ۱۸۷۹ — پیمان', ps: 'ګندمک، د ۱۸۷۹ د می ۲۶مه — تړون' },
        body: [
          {
            en: 'The Treaty of Gandamak, signed on 26 May 1879, is summarised by Iranica in terms that still sting: Yaqub accepted British control of Afghanistan’s foreign relations; a permanent British envoy with a military escort would reside at Kabul; Britain took control of the Kurram, Pishin and Sibi districts and of the Khyber and Michni passes; in return came protection, and a subsidy of 60,000 rupees. The Afghan historian Ghulam Muhammad Ghubar’s verdict, quoted by Iranica’s treaty article, is that no Afghan ruler had ever signed anything more humiliating.',
            fa: 'پیمان گندمک، بسته‌شده در ۲۶ می ۱۸۷۹، در ایرانیکا با سخنانی خلاصه می‌شود که هنوز می‌سوزاند: یعقوب فرمان بریتانیا بر روابط خارجی افغانستان را پذیرفت؛ فرستاده‌ای همیشگی بریتانیا با همراهی نظامی در کابل می‌نشست؛ بریتانیا فرمان نواحی کرم، پشین و سیبی و گذرگاه‌های خیبر و میچنی را گرفت؛ در برابرش حمایت آمد، و مقرری ۶۰٬۰۰۰ روپیه. داوری تاریخ‌نگار افغان غلام محمد غبار، نقل‌شده در مقالهٔ پیمان ایرانیکا، این است که هیچ فرمانروای افغانی هرگز چیزی خوارکننده‌تر از آن را امضا نکرده بود.',
            ps: 'د ګندمک تړون، د ۱۸۷۹ د می په ۲۶مه لاسلیک شوی، په ایرانیکا کې په هغو ټکو لنډېږي چې لا سوځوي: یعقوب د افغانستان پر بهرنیو اړیکو د بریتانیا واک ومانه؛ یو دایمي برتانوي استازی به له پوځي ملګرتوب سره په کابل کې اوسي؛ بریتانیا د کرم، پشین او سیبي سیمو او د خیبر او میچني کوتلونو واک واخیست؛ په بدل کې یې ساتنه راغله، او ۶۰٬۰۰۰ روپۍ معاش. د افغان تاریخپوه غلام محمد غبار پرېکړه، د ایرانیکا د تړون په مقاله کې نقل شوې، دا ده چې هېڅ افغان واکمن هېڅکله تر هغه سپکوونکی شی نه و لاسلیک کړی.',
          },
        ],
        image: {
          src: worldMedia('gandamak-and-cavagnari/s1.webp'),
          credit: P('John Burke', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Highlanders_of_Amir_Yaqub_at_Gandamak.jpg'),
          caption: {
            en: 'British soldiers of the 51st Light Infantry at Gandamak, photographed by John Burke in May 1879 — the occupying force at the place where Amir Yaqub Khan\'s treaty was signed. (The old album title called them \'the Amir\'s Highlanders\'; they were a British regiment.)',
            fa: 'سربازان بریتانیایی پیاده‌نظام سبک ۵۱ در گندمک، عکس‌گرفته‌شده توسط جان برک در می ۱۸۷۹ — نیروی اشغالگر در جایی که پیمان امیر یعقوب خان امضا شد. (عنوان کهنهٔ آلبوم آن‌ها را «کوه‌نشینان امیر» می‌خواند؛ آن‌ها یک هنگ بریتانیایی بودند.)',
            ps: 'په ګندمک کې د ۵۱ سپک پلي پوځ بریتانوي سرتېري، د جان برک لخوا په می ۱۸۷۹ کې انځور شوي — اشغالګر ځواک په هغه ځای کې چې د امیر یعقوب خان تړون لاسلیک شو. (د البوم زاړه سرلیک هغوی «د امیر غرني» بلل؛ هغوی یو بریتانوي کنډک و.)',
          },
        },
      },
      {
        heading: { en: '3 September 1879 — the residency burns', fa: '۳ سپتمبر ۱۸۷۹ — اقامتگاه می‌سوزد', ps: 'د ۱۸۷۹ د سپتمبر ۳مه — استوګنځی سوځي' },
        body: [
          {
            en: 'The envoy the treaty had installed, Major Louis Cavagnari, reached Kabul in July. On 3 September 1879 mutinous Afghan soldiers and a Kabul crowd stormed the British residency in the Bala Hissar; Cavagnari and his whole mission were killed. Iranica’s war history records the consequence in one line: Roberts reoccupied Kabul within six weeks, and Yaqub was deposed. The treaty’s central clause — a resident envoy — had lasted five weeks.',
            fa: 'فرستاده‌ای که پیمان نشانده بود، میجر لویی کاوانیاری، در جولای به کابل رسید. در ۳ سپتمبر ۱۸۷۹ سربازان شورشی افغان و انبوهی کابلی بر اقامتگاه بریتانیا در بالاحصار تاختند؛ کاوانیاری و همهٔ هیئتش کشته شدند. تاریخ جنگ ایرانیکا پیامد را در یک سطر ثبت می‌کند: رابرتس در شش هفته کابل را باز اشغال کرد، و یعقوب برکنار شد. بند مرکزی پیمان — فرستاده‌ای مقیم — پنج هفته دوام آورده بود.',
            ps: 'هغه استازی چې تړون کېنولی و، مېجر لویس کاوانیاري، په جولای کې کابل ته ورسېد. د ۱۸۷۹ د سپتمبر په ۳مه یاغي افغان سرتېرو او د کابل یوې ډلې په بالاحصار کې پر برتانوي استوګنځي برید وکړ؛ کاوانیاري او ټول پلاوی یې ووژل شول. د ایرانیکا د جګړې تاریخ پایله په یوه کرښه کې ثبتوي: رابرټس په شپږو اونیو کې کابل بېرته ونیو، او یعقوب لرې کړای شو. د تړون مرکزي بند — یو مېشت استازی — پنځه اونۍ پاېدلی و.',
          },
        ],
      },
      {
        heading: { en: 'The exit Britain could live with', fa: 'رفتی که بریتانیا می‌توانست با آن زیست کند', ps: 'هغه وتل چې بریتانیا پرې ژوند کولای شو' },
        body: [
          {
            en: 'Britain did not try the residency twice. In July 1880 it recognised Abdur Rahman — Dost Mohammad’s grandson, returned from exile — as ruler, and the settlement that followed dropped the resident envoy altogether: Afghanistan’s internal sovereignty would be Afghan; its foreign relations stayed in British hands. That compromise, born at Gandamak and burned into shape by Cavagnari’s death, held for forty years.',
            fa: 'بریتانیا اقامتگاه را دو بار نیازمود. در جولای ۱۸۸۰ عبدالرحمن را — نوهٔ دوست‌محمد، بازگشته از تبعید — چون فرمانروا شناخت، و توافقی که پس از آن آمد، فرستادهٔ مقیم را یکسره انداخت: فرمانروایی درونی افغانستان افغان می‌ماند؛ روابط خارجی‌اش در دست بریتانیا ماند. آن سازش، زادهٔ گندمک و سوخته‌شده به شکل از مرگ کاوانیاری، چهل سال دوام آورد.',
            ps: 'بریتانیا استوګنځی دویم ځل ونه ازمایه. د ۱۸۸۰ په جولای کې یې عبدالرحمن — د دوست محمد لمسی، له جلاوطنۍ راستون شوی — د واکمن په توګه وپېژانده، او هغه جوړجاړی چې وروسته راغی، مېشت استازی یې په بشپړه توګه وغورځاوه: د افغانستان دنني واک به افغان پاتې کېږي؛ بهرنۍ اړیکې یې د بریتانیا په لاس کې پاتې شوې. هغه جوړجاړی، په ګندمک کې زېږېدلی او د کاوانیاري په مړینه په بڼه سوځېدلی، څلوېښت کاله وپاېد.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('gandamak-and-cavagnari/closer.webp'),
      caption: {
        en: 'Yaqub Khan and Cavagnari at Gandamak, May 1879 — the envoy, seated second from left, had five weeks to live in Kabul.',
        fa: 'یعقوب خان و کاوانیاری در گندمک، می ۱۸۷۹ — فرستاده، نشسته دوم از چپ، پنج هفته در کابل زنده می‌ماند.',
        ps: 'یعقوب خان او کاوانیاري په ګندمک کې، می ۱۸۷۹ — استازی، له کیڼ څخه دویم ناست، په کابل کې پنځه اونۍ ژوند درلود.',
      },
      credit: P('John Burke', 'Public domain', ''),
    },
    facts: [
      {
        text: { en: 'The Treaty of Gandamak (26 May 1879) gave Britain control of Afghanistan’s foreign relations, the Kurram, Pishin and Sibi districts and the Khyber and Michni passes.', fa: 'پیمان گندمک (۲۶ می ۱۸۷۹) فرمان روابط خارجی افغانستان، نواحی کرم، پشین و سیبی و گذرگاه‌های خیبر و میچنی را به بریتانیا داد.', ps: 'د ګندمک تړون (د ۱۸۷۹ د می ۲۶مه) بریتانیا ته د افغانستان د بهرنیو اړیکو، د کرم، پشین او سیبي سیمو او د خیبر او میچني کوتلونو واک ورکړ.' },
        source: 'Encyclopaedia Iranica — Treaty of Gandomak',
      },
      {
        text: { en: 'On 3 September 1879 the British envoy Cavagnari and his mission were killed at Kabul; Roberts reoccupied the capital within six weeks and Yaqub was deposed.', fa: 'در ۳ سپتمبر ۱۸۷۹ فرستادهٔ بریتانیا کاوانیاری و هیئتش در کابل کشته شدند؛ رابرتس در شش هفته پایتخت را باز اشغال کرد و یعقوب برکنار شد.', ps: 'د ۱۸۷۹ د سپتمبر په ۳مه د بریتانیا استازی کاوانیاري او پلاوی یې په کابل کې ووژل شول؛ رابرټس په شپږو اونیو کې پلازمېنه بېرته ونیوله او یعقوب لرې کړای شو.' },
        source: 'Encyclopaedia Iranica — Anglo-Afghan Wars',
      },
      {
        text: { en: 'The war began on 21 November 1878, after the British mission was turned back at Ali Masjid and London’s ultimatum expired unmet.', fa: 'جنگ در ۲۱ نومبر ۱۸۷۸ آغاز شد، پس از آن‌که هیئت بریتانیا در علی‌مسجد بازگردانده شد و اولتیماتوم لندن بی‌پاسخ پایان یافت.', ps: 'جګړه د ۱۸۷۸ د نومبر په ۲۱مه پیل شوه، وروسته له دې چې برتانوي پلاوی په علي مسجد کې بېرته وګرځول شو او د لندن الټیمېټم بې ځوابه پای ته ورسېد.' },
        source: 'Encyclopaedia Iranica — Anglo-Afghan Wars',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Treaty of Gandomak' },
      { label: 'Encyclopaedia Iranica — Anglo-Afghan Wars', url: 'https://www.iranicaonline.org/articles/anglo-afghan-wars/' },
      { label: 'Encyclopaedia Britannica — Anglo-Afghan Wars' },
    ],
    credits: [
      'Hero photograph: John Burke, May 1879 — public domain — via Wikimedia Commons.',
      'Section photograph: John Burke, 1879 — public domain — via Wikimedia Commons.',
    ],
    related: ['the-kandahar-march', 'abdur-rahman', 'the-first-anglo-afghan-war'],
  },
  {
    slug: 'the-kandahar-march',
    sections: [
      {
        heading: { en: 'After Maiwand — a garrison besieged', fa: 'پس از میوند — پادگانی محاصره‌شده', ps: 'له میوند وروسته — یوه محاصره شوې پوځي اډه' },
        body: [
          {
            en: 'On 27 July 1880 Ayub Khan — the Emir’s brother, marching from Herat — destroyed a British-Indian brigade at Maiwand, in the battle this library tells through Malalai’s story. The survivors fell back into Kandahar’s walls and were besieged there. Kabul, 300 miles north, held the only army that could relieve them — and between the two cities lay Ayub’s victorious force and the Afghan summer.',
            fa: 'در ۲۷ جولای ۱۸۸۰ ایوب خان — برادر امیر، از هرات آمده — تیپی بریتانیایی-هندی را در میوند نابود کرد، در نبردی که این کتابخانه از راه داستان ملالی می‌گوید. بازماندگان به درون دیوارهای قندهار پس نشستند و همان‌جا محاصره شدند. کابل، ۳۰۰ میل به شمال، تنها سپاهی را داشت که می‌توانست نجات‌شان دهد — و میان دو شهر نیروی پیروز ایوب و تابستان افغان بود.',
            ps: 'د ۱۸۸۰ د جولای په ۲۷مه ایوب خان — د امیر ورور، له هرات څخه راغلی — په میوند کې یوه برتانوي-هندي لوا له منځه یوړه، په هغه جګړه کې چې دا کتابتون یې د ملالۍ په کیسه کې وايي. ژوندي پاتې شوي د کندهار دېوالونو ته په شا شول او هلته محاصره شول. کابل، ۳۰۰ میله شمال ته، یوازېنی پوځ درلود چې هغوی ژغورلای شو — او د دوو ښارونو ترمنځ د ایوب بریالی ځواک او افغان اوړی وو.',
          },
        ],
      },
      {
        heading: { en: 'Roberts volunteers', fa: 'رابرتس داوطلب می‌شود', ps: 'رابرټس داوطلب کېږي' },
        body: [
          {
            en: 'General Frederick Roberts — the commander who had retaken Kabul after Cavagnari’s murder — offered to march to the relief himself, with a picked flying column of some ten thousand men. He left his sick and his heavy guns behind. What he proposed had no supply line: the column would carry its food and live off speed.',
            fa: 'جنرال فردریک رابرتس — فرماندهی که پس از کشته‌شدن کاوانیاری کابل را باز گرفته بود — خود پیشنهاد کرد به نجات برود، با ستونی برگزیده و سبک نزدیک ده هزار تن. بیماران و توپ‌های سنگینش را پشت سر گذاشت. آنچه پیشنهاد می‌کرد هیچ خط تدارکاتی نداشت: ستون خوراکش را با خود می‌برد و از سرعت می‌زیست.',
            ps: 'جنرال فریډریک رابرټس — هغه قومندان چې د کاوانیاري له وژنې وروسته یې کابل بېرته نیولی و — پخپله وړاندیز وکړ چې ژغورنې ته ولاړ شي، د شاوخوا لسو زرو سړیو په یوه غوره شوي سپک ستون سره. هغه خپل ناروغان او درانه ټوپونه شاته پرېښودل. هغه څه چې ده وړاندیز کړل هېڅ اکمالاتي کرښه نه درلوده: ستون به خپل خوراک له ځان سره وړي او په ګړندیتوب به ژوند کوي.',
          },
        ],
      },
      {
        heading: { en: '225 miles in fourteen days — then 88 more', fa: '۲۲۵ میل در چهارده روز — سپس ۸۸ میل دیگر', ps: '۲۲۵ میله په څوارلسو ورځو کې — بیا ۸۸ نور' },
        body: [
          {
            en: 'The sources date the march slightly differently, and this page prints both: Iranica’s Kandahar history gives 8–31 August, “more than 300 miles… in only 23 days”; Roberts’s Dictionary of National Biography entry breaks the journey into its legs — the column left Kabul on 9 August, covered 225 miles in 14 days, then 88 miles more, and entered Kandahar on 31 August. Twenty-three days, no supply line, in August. The Victorian world made it the most famous march of the age, and Roberts became “Roberts of Kandahar.”',
            fa: 'منابع تاریخ لشکرکشی را اندکی متفاوت می‌گذارند، و این صفحه هر دو را چاپ می‌کند: تاریخ قندهار ایرانیکا ۸ تا ۳۱ اگست می‌دهد، «بیش از ۳۰۰ میل… در تنها ۲۳ روز»؛ مدخل رابرتس در فرهنگ زندگی‌نامهٔ ملی سفر را به پاره‌هایش می‌شکند — ستون در ۹ اگست از کابل رفت، ۲۲۵ میل را در ۱۴ روز پیمود، سپس ۸۸ میل دیگر، و در ۳۱ اگست به قندهار درآمد. بیست‌وسه روز، بی‌خط تدارکات، در اگست. جهان ویکتوریایی آن را نامورترین لشکرکشی روزگار کرد، و رابرتس «رابرتس قندهار» شد.',
            ps: 'سرچینې د لښکر نېټه لږ بېله ږدي، او دا پاڼه دواړه چاپوي: د ایرانیکا د کندهار تاریخ له ۸ څخه تر ۳۱ اګست پورې ورکوي، «له ۳۰۰ میلو څخه ډېر… یوازې په ۲۳ ورځو کې»؛ د ملي ژوندلیک په قاموس کې د رابرټس لیکنه سفر په خپلو پړاوونو وېشي — ستون د اګست په ۹مه له کابل څخه ووت، ۲۲۵ میله یې په ۱۴ ورځو کې ووهل، بیا ۸۸ میله نور، او د اګست په ۳۱مه کندهار ته ننوت. درویشت ورځې، بې اکمالاتي کرښې، په اګست کې. ویکتوریایي نړۍ هغه د زمانې تر ټولو مشهور لښکر وګرځاوه، او رابرټس «د کندهار رابرټس» شو.',
          },
        ],
      },
      {
        heading: { en: '1 September — the last battle of the war', fa: '۱ سپتمبر — واپسین نبرد جنگ', ps: 'د سپتمبر ۱مه — د جګړې وروستۍ جګړه' },
        body: [
          {
            en: 'The column did not rest. On 1 September 1880, the morning after it arrived, Roberts attacked Ayub Khan’s army in its positions outside Kandahar and defeated it — Iranica and the DNB agree on the date and the result. The siege was lifted, Ayub fled toward Herat, and the Second Anglo-Afghan War was, in military terms, finished.',
            fa: 'ستون نیاسود. در ۱ سپتمبر ۱۸۸۰، بامداد پس از رسیدنش، رابرتس بر سپاه ایوب خان در جایگاه‌هایش بیرون قندهار تاخت و شکستش داد — ایرانیکا و فرهنگ زندگی‌نامهٔ ملی بر تاریخ و نتیجه هم‌داستانند. محاصره برداشته شد، ایوب به سوی هرات گریخت، و جنگ دوم افغان و انگلیس، به زبان نظامی، پایان یافته بود.',
            ps: 'ستون ونه درېد. د ۱۸۸۰ د سپتمبر په ۱مه، له رسېدو یې بله سهار، رابرټس د کندهار بهر په خپلو ځایونو کې د ایوب خان پر پوځ برید وکړ او ماتې یې ورکړه — ایرانیکا او د ملي ژوندلیک قاموس په نېټه او پایله یوه خوله دي. محاصره پورته شوه، ایوب هرات ته وتښتېد، او دویمه انګلیس-افغان جګړه، په پوځي ژبه، پای ته رسېدلې وه.',
          },
        ],
        image: {
          src: worldMedia('the-kandahar-march/s1.webp'),
          credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Battle_of_Kandahar_1880.JPG'),
          caption: {
            en: 'A contemporary map of the Battle of Kandahar, 1 September 1880 — the war\'s last battle, fought the morning after the march ended.',
            fa: 'نقشه‌ای هم‌عصر از نبرد قندهار، ۱ سپتامبر ۱۸۸۰ — واپسین نبرد جنگ، که بامداد پس از پایان راهپیمایی درگرفت.',
            ps: 'د کندهار د جګړې هم‌عصره نقشه، ۱ سپتمبر ۱۸۸۰ — د جګړې وروستۍ نښته، چې د مارش له پای ته رسېدو سهار وروسته وشوه.',
          },
        },
      },
      {
        heading: { en: 'What the march became', fa: 'آنچه لشکرکشی شد', ps: 'هغه څه چې لښکر شو' },
        body: [
          {
            en: 'In Britain the march became legend — the painting at this story’s head shows its other face, the “Last Eleven” of the 66th Foot at Maiwand, whose stand the relief column arrived too late to save. In Afghanistan the war’s end meant something else: the British withdrew, and the ruler they had recognised in July — Abdur Rahman — began the twenty-year building of the centralised state. The march is remembered in two countries for opposite reasons. Both memories are true.',
            fa: 'در بریتانیا لشکرکشی افسانه شد — نقاشی سر این داستان روی دیگرش را نشان می‌دهد، «یازده تن واپسین» پیاده‌نظام ۶۶ در میوند، که ایستادگی‌شان را ستون نجات دیر رسید و نتوانست برهاند. در افغانستان پایان جنگ معنای دیگری داشت: بریتانیا رفت، و فرمانروایی که در جولای شناخته بودند — عبدالرحمن — ساختن بیست‌سالهٔ دولت مرکزی را آغاز کرد. لشکرکشی در دو کشور به دلیل‌های وارونه یاد می‌شود. هر دو یاد راست است.',
            ps: 'په بریتانیا کې لښکر افسانه شو — د دې کیسې په سر کې انځور یې بل مخ ښيي، په میوند کې د ۶۶م پلي ځواک «وروستي یوولس»، چې ژغورونکی ستون یې درېدو ته ناوخته ورسېد او وې نه شو ژغورلای. په افغانستان کې د جګړې پای بل معنا درلوده: بریتانیا ووتله، او هغه واکمن چې په جولای کې یې پېژندلی و — عبدالرحمن — د مرکزي دولت شل کلن جوړول پیل کړل. لښکر په دوو هېوادونو کې د وارونه لاملونو لپاره یادېږي. دواړه یادونه رښتیا دي.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('the-kandahar-march/closer.webp'),
      caption: {
        en: 'The Last Eleven at Maiwand, detail — the eleven men whose stand the great march set out, too late, to answer.',
        fa: 'یازده تن واپسین در میوند، جزئیات — یازده مردی که ایستادگی‌شان را لشکرکشی بزرگ به راه افتاد، دیر، تا پاسخ دهد.',
        ps: 'په میوند کې وروستي یوولس، تفصیل — هغه یوولس سړي چې لوی لښکر یې درېدو ته، ناوخته، د ځواب لپاره ووت.',
      },
      credit: P('Frank Feller', 'Public domain', 'https://commons.wikimedia.org/wiki/File:The_Last_Eleven_at_Maiwand.jpg'),
    },
    facts: [
      {
        text: { en: 'Roberts’s relief column marched from Kabul to Kandahar in 23 days — more than 300 miles, per Iranica — arriving 31 August 1880.', fa: 'ستون نجات رابرتس از کابل تا قندهار در ۲۳ روز رفت — بیش از ۳۰۰ میل، به گفتهٔ ایرانیکا — و در ۳۱ اگست ۱۸۸۰ رسید.', ps: 'د رابرټس ژغورونکی ستون له کابل څخه کندهار ته په ۲۳ ورځو کې لاړ — له ۳۰۰ میلو څخه ډېر، د ایرانیکا په وینا — او د ۱۸۸۰ د اګست په ۳۱مه ورسېد.' },
        source: 'Encyclopaedia Iranica — KANDAHAR i. Historical Geography to 1979',
      },
      {
        text: { en: 'The DNB breaks the march into legs: 225 miles in 14 days, then 88 miles more — Kabul left on 9 August, Kandahar entered on 31 August.', fa: 'فرهنگ زندگی‌نامهٔ ملی لشکرکشی را به پاره‌ها می‌شکند: ۲۲۵ میل در ۱۴ روز، سپس ۸۸ میل دیگر — کابل در ۹ اگست ترک شد، قندهار در ۳۱ اگست گرفته شد.', ps: 'د ملي ژوندلیک قاموس لښکر په پړاوونو وېشي: ۲۲۵ میله په ۱۴ ورځو کې، بیا ۸۸ میله نور — کابل د اګست په ۹مه پرېښودل شو، کندهار د اګست په ۳۱مه ونیول شو.' },
        source: 'Dictionary of National Biography — Roberts, Frederick Sleigh',
      },
      {
        text: { en: 'On 1 September 1880 Roberts defeated Ayub Khan outside Kandahar, lifting the siege and ending the war’s fighting.', fa: 'در ۱ سپتمبر ۱۸۸۰ رابرتس ایوب خان را بیرون قندهار شکست داد، محاصره را برداشت و نبرد جنگ را پایان داد.', ps: 'د ۱۸۸۰ د سپتمبر په ۱مه رابرټس ایوب خان ته د کندهار بهر ماتې ورکړه، محاصره یې پورته کړه او د جګړې جګړه یې پای ته ورسوله.' },
        source: 'Encyclopaedia Iranica — KANDAHAR i · Dictionary of National Biography',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — KANDAHAR i. Historical Geography to 1979', url: 'https://www.iranicaonline.org/articles/kandahar-historical-geography-to-1979/' },
      { label: 'Dictionary of National Biography — Roberts, Frederick Sleigh' },
      { label: 'Encyclopaedia Iranica — Anglo-Afghan Wars' },
    ],
    credits: [
      'Hero photograph: Frank Feller — public domain — via Wikimedia Commons.',
      'Section photograph: Unknown author — public domain — via Wikimedia Commons.',
    ],
    related: ['gandamak-and-cavagnari', 'maiwand-and-malalai', 'abdur-rahman'],
  },
  {
    slug: 'kalakani-and-nadir-shah',
    sections: [
      {
        heading: { en: 'January 1929 — Kabul falls to a water-carrier’s son', fa: 'جنوری ۱۹۲۹ — کابل به دست پسر سقو می‌افتد', ps: 'جنوري ۱۹۲۹ — کابل د یوه سقاو زوی ته لویږي' },
        body: [
          {
            en: 'He came from Kalakan, a village thirty kilometres north of Kabul, and the Library of Congress introduces him with the two names history kept: he “dubbed himself Habibullah Khan, but others called him Bacha-i Saqqao — Son of the Water Carrier.” His attack on Kabul was timed to weakness: the Shinwari rebellion had broken out in the east, and Amanullah’s army was defecting. In January 1929 the capital fell to him.',
            fa: 'او از کلکان آمد، روستایی سی کیلومتر شمال کابل، و کتابخانهٔ کنگره او را با دو نامی می‌شناساند که تاریخ نگه داشته است: او «خود را حبیب‌الله خان خواند، اما دیگران او را بچهٔ سقو — پسر آب‌رسان — می‌خواندند». تاختنش بر کابل به هنگام ناتوانی بود: شورش شینواری در خاور برخاسته بود، و سپاه امان‌الله می‌گریخت. در جنوری ۱۹۲۹ پایتخت به دست او افتاد.',
            ps: 'هغه له کلکان څخه راغی، یو کلی د کابل شمال ته دېرش کیلومتره، او د کانګرس کتابتون هغه په هغو دوو نومونو پېژني چې تاریخ ساتلي دي: هغه «ځان حبیب الله خان باله، خو نورو هغه بچه سقاو — د اوبو وړونکي زوی — باله». پر کابل یې برید د کمزورۍ په وخت کې و: د شینوارو پاڅون په ختیځ کې راپورته شوی و، او د امان‌الله پوځ تښتېده. د ۱۹۲۹ په جنوري کې پلازمېنه هغه ته ولوېده.',
          },
          {
            en: 'The Library of Congress adds a line Afghan memory sometimes forgets: Kalakani was a Tajik, “probably the first Tajik ruler of Afghanistan since before the arrival of the Greeks more than 2,000 years before.”',
            fa: 'کتابخانهٔ کنگره سطری می‌افزاید که یاد افغان گاه فراموشش می‌کند: کلکانی تاجیک بود، «شاید نخستین فرمانروای تاجیک افغانستان از پیش از آمدن یونانیان بیش از ۲٬۰۰۰ سال پیش از آن».',
            ps: 'د کانګرس کتابتون یوه کرښه ورزیاتوي چې افغان یاد کله ناکله هېروي: کلکاني تاجیک و، «ښايي د افغانستان لومړی تاجیک واکمن له هغه راهیسې چې یونانیان له ۲٬۰۰۰ څخه ډېر کاله مخکې راغلي وو».',
          },
        ],
        image: {
          src: worldMedia('kalakani-and-nadir-shah/s1.webp'),
          credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Habibull%C4%81h_Kalak%C4%81ni_with_other.jpg'),
          caption: {
            en: 'Habibullah Kalakani (standing, centre) with followers during his nine months on the throne, 1929 — the only photograph of his court this library could verify.',
            fa: 'حبیب‌الله کلکانی (ایستاده، میانه) با پیروانش در نه ماهش بر تخت، ۱۹۲۹ — تنها عکس دربارش که این کتابخانه توانست راستی‌آزمایی کند.',
            ps: 'حبیب الله کلکاني (ولاړ، مینځ) له خپلو ملګرو سره په تخت د خپلو نهو میاشتو پر مهال، ۱۹۲۹ — د هغه د دربار یوازېنی عکس چې دې کتابتون تصدیق کړای شو.',
          },
        },
      },
      {
        heading: { en: 'Nine months', fa: 'نه ماه', ps: 'نهه میاشتې' },
        body: [
          {
            en: 'His rule never became a government. The Library of Congress records that Pashtun tribes grew discontented under a non-Pashtun ruler, that the tribes of the south and east withheld allegiance, and that Amanullah’s own attempt to retake Kabul failed. Kalakani held the capital and little else — a king of one city, waiting for the answer the tribes were organising.',
            fa: 'فرمانروایی‌اش هرگز دولت نشد. کتابخانهٔ کنگره ثبت می‌کند که قبیله‌های پشتون زیر فرمانروایی ناپشتون ناخشنود شدند، که قبیله‌های جنوب و خاور وفاداری ندادند، و کوشش خود امان‌الله برای بازپس‌گیری کابل ناکام ماند. کلکانی پایتخت را داشت و چندان بیش از آن نه — پادشاه یک شهر، در انتظار پاسخی که قبیله‌ها سازمانش می‌دادند.',
            ps: 'د هغه واکمني هېڅکله دولت نه شوه. د کانګرس کتابتون ثبتوي چې پښتنې قبیلې د یوه ناپښتون واکمن لاندې ناخوښه شوې، چې د سویل او ختیځ قبیلو وفاداري ورنه کړه، او د کابل د بېرته نیولو لپاره د امان‌الله خپله هڅه ناکامه شوه. کلکاني پلازمېنه درلوده او تر هغې ډېر څه نه — د یوه ښار پاچا، د هغه ځواب په تمه چې قبیلو یې تنظیم کاوه.',
          },
        ],
      },
      {
        heading: { en: 'The brothers return', fa: 'برادران بازمی‌گردند', ps: 'وروڼه راستنېږي' },
        body: [
          {
            en: 'The answer came from the Musahiban brothers — Muhammadzai Barakzai, of Dost Mohammad’s own line, whose eldest, Nadir Khan, had been Amanullah’s war minister before their 1924 quarrel. The Library of Congress records how they worked: they returned through India’s North-West Frontier Province with official restrictions placed on them — restrictions the Pashtun tribes simply ignored, escorting them through the tribal areas to raise the lashkar that would retake the capital.',
            fa: 'پاسخ از برادران مصاحبان آمد — محمدزایی برکزایی، از دودمان خود دوست‌محمد، که بزرگ‌ترین‌شان، نادر خان، پیش از ستیز ۱۹۲۴شان وزیر جنگ امان‌الله بود. کتابخانهٔ کنگره چگونگی کارشان را ثبت می‌کند: آنان از راه ایالت مرزی شمال‌غربی هند بازگشتند با محدودیت‌های رسمی گذاشته بر ایشان — محدودیت‌هایی که قبیله‌های پشتون به‌سادگی نادیده گرفتند، و ایشان را از میان مناطق قبیله‌ای گذراندند تا لشکری برانگیزند که پایتخت را بازمی‌گرفت.',
            ps: 'ځواب د مصاحبانو وروڼو څخه راغی — محمدزي برکزي، د دوست محمد له خپلې لړۍ څخه، چې مشر یې، نادر خان، د ۱۹۲۴ له شخړې مخکې د امان‌الله د جګړې وزیر و. د کانګرس کتابتون د هغوی د کار څرنګوالی ثبتوي: هغوی د هند د شمال لویدیځ سرحدي ایالت له لارې راستانه شول په داسې حال کې چې رسمي محدودیتونه پرې ایښودل شوي وو — هغه محدودیتونه چې پښتنو قبیلو په ساده توګه له پامه وغورځول، او هغوی یې د قبیلوي سیمو له لارې تېر کړل چې هغه لښکر راپاڅوي چې پلازمېنه به بېرته ونیسي.',
          },
        ],
      },
      {
        heading: { en: 'October 1929 — the corrected dates', fa: 'اکتبر ۱۹۲۹ — تاریخ‌های درست‌شده', ps: 'اکتوبر ۱۹۲۹ — سمې شوې نېټې' },
        body: [
          {
            en: 'On 10 October 1929 Nadir Khan’s forces took Kabul. Six days later Nadir was proclaimed monarch. Kalakani fled, was captured in Kohistan, brought back to the capital, and executed on 3 November 1929. These dates matter, and this library prints the Library of Congress’s originals: later summaries often give 13 October and 1 November, and they are wrong.',
            fa: 'در ۱۰ اکتبر ۱۹۲۹ نیروهای نادر خان کابل را گرفتند. شش روز پس از آن نادر پادشاه خوانده شد. کلکانی گریخت، در کوهستان گرفته شد، به پایتخت بازگردانده شد، و در ۳ نومبر ۱۹۲۹ اعدام شد. این تاریخ‌ها مهم‌اند، و این کتابخانه اصل‌های کتابخانهٔ کنگره را چاپ می‌کند: خلاصه‌های پسین بیشتر ۱۳ اکتبر و ۱ نومبر می‌دهند، و نادرست‌اند.',
            ps: 'د ۱۹۲۹ د اکتوبر په ۱۰مه د نادر خان ځواکونو کابل ونیو. شپږ ورځې وروسته نادر پاچا اعلان شو. کلکاني وتښتېد، په کوهستان کې ونیول شو، پلازمېنې ته بېرته راوستل شو، او د ۱۹۲۹ د نومبر په ۳مه اعدام شو. دا نېټې مهمې دي، او دا کتابتون د کانګرس کتابتون اصلي نېټې چاپوي: وروستي لنډیزونه ډېری وخت د اکتوبر ۱۳مه او د نومبر ۱مه ورکوي، او هغه ناسمې دي.',
          },
        ],
      },
      {
        heading: { en: 'The counter-settlement', fa: 'سازش وارونه', ps: 'برعکس جوړجاړی' },
        body: [
          {
            en: 'Nadir Shah built the opposite of Amanullah’s state — carefully, and on purpose. A loya jirgah of 286 confirmed his accession in September 1930; his ten-member cabinet was drawn mostly from his own family; and the 1931 constitution, in the Library of Congress’s blunt verdict, “officially instituted a royal oligarchy, and popular participation was merely an illusion.” Most of Amanullah’s social reforms were abolished. In their place: the Great North Road, a national banking system, schools run slowly — and an army rebuilt, by his death in 1933, to 40,000 men from almost nothing.',
            fa: 'نادر شاه وارونهٔ دولت امان‌الله را ساخت — با احتیاط، و به عمد. لویه جرگه‌ای ۲۸۶ تن در سپتمبر ۱۹۳۰ نشستنش را تأیید کرد؛ کابینهٔ ده‌عضوی‌اش بیشتر از خانوادهٔ خودش بود؛ و قانون اساسی ۱۹۳۱، در داوری بی‌پردهٔ کتابخانهٔ کنگره، «رسمی گروه‌سالاری شاهی را نهاد، و مشارکت مردم تنها توهمی بود». بیشتر اصلاحات اجتماعی امان‌الله برداشته شد. به جایشان: راه بزرگ شمال، نظامی بانکی ملی، مکتب‌هایی آهسته‌گردانده — و سپاهی بازساخته، تا مرگش در ۱۹۳۳، به ۴۰٬۰۰۰ تن از نزدیک هیچ.',
            ps: 'نادر شاه د امان‌الله د دولت برعکس یې جوړ کړ — په احتیاط، او په قصد. د ۲۸۶ تنو یوې لویې جرګې د ۱۹۳۰ په سپتمبر کې د هغه کېناستل تایید کړل؛ لس کسیزه کابینه یې ډېری له خپلې کورنۍ څخه وه؛ او ۱۹۳۱ اساسي قانون، د کانګرس کتابتون په روښانه پرېکړه کې، «په رسمي توګه یوه شاهي لږه واکي بنسټ کړه، او د خلکو ګډون یوازې یو وهم و». د امان‌الله ډېری ټولنیز اصلاحات لرې شول. د هغو پر ځای: لوی شمالي سړک، یو ملي بانکي سیسټم، ورو چلېدونکي ښوونځي — او یو بېرته جوړ شوی پوځ، تر مړینې پورې یې په ۱۹۳۳ کې، له نږدې هېڅ څخه ۴۰٬۰۰۰ سړیو ته.',
          },
          {
            en: 'The study’s balance-sheet is fair to him: he “reunited a fragmented Afghanistan and established a government that ran reasonably smoothly.”',
            fa: 'تراز پژوهش با او منصف است: او «افغانستانی ازهم‌پاشیده را باز یکپارچه کرد و دولتی برپا کرد که نسبتاً هموار می‌گشت».',
            ps: 'د څېړنې حساب له هغه سره عادلانه دی: هغه «یو وېشل شوی افغانستان بېرته یو موټی کړ او یو داسې حکومت یې جوړ کړ چې نسبتاً په هموارۍ چلېده».',
          },
        ],
        image: {
          src: worldMedia('kalakani-and-nadir-shah/s2.webp'),
          credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Mohammed_Nadir_Shah.jpg'),
          caption: {
            en: 'Mohammad Nadir Shah — Amanullah’s former war minister, who returned in 1929 to end the interregnum and found a dynasty’s second act.',
            fa: 'محمد نادر شاه — وزیر جنگ پیشین امان‌الله، که در ۱۹۲۹ بازگشت تا میان‌پادشاهی را پایان دهد و پردهٔ دوم سلسله‌ای را بنیاد گذارد.',
            ps: 'محمد نادر شاه — د امان‌الله پخوانی د جګړې وزیر، چې په ۱۹۲۹ کې راستون شو چې منځ پاچاهي پای ته ورسوي او د یوې لړۍ دویمه کړنه بنسټ کړي.',
          },
        },
      },
      {
        heading: { en: '8 November 1933', fa: '۸ نومبر ۱۹۳۳', ps: 'د ۱۹۳۳ د نومبر ۸مه' },
        body: [
          {
            en: 'At a school graduation ceremony in Kabul on 8 November 1933, a young man named Abdul Khaliq shot the king dead — the Library of Congress notes the assassin’s family had been feuding with Nadir Shah. The throne passed the same day to his nineteen-year-old son, Zahir Shah, whose forty-year reign — the monarchy’s last — begins in the next story.',
            fa: 'در مراسم فراغت مکتبی در کابل در ۸ نومبر ۱۹۳۳، جوانی به نام عبدالخالق شاه را با گلوله کشت — کتابخانهٔ کنگره یاد می‌کند که خانوادهٔ قاتل با نادر شاه دشمنی داشت. تخت همان روز به پسر نوزده‌ساله‌اش، ظاهر شاه، رسید، که فرمانروایی چهل‌ساله‌اش — واپسین پادشاهی — در داستان پسین آغاز می‌شود.',
            ps: 'په کابل کې د یوه ښوونځي د فراغت په مراسمو کې د ۱۹۳۳ د نومبر په ۸مه، یوه ځوان چې عبدالخالق نومېده پاچا په ډزو ووژاه — د کانګرس کتابتون یادوي چې د وژونکي کورنۍ له نادر شاه سره دښمني درلوده. تخت هماغه ورځ یې نولس کلن زوی، ظاهر شاه، ته ورسېد، چې څلوېښت کلنه واکمني یې — د پاچاهۍ وروستۍ — په بله کیسه کې پیلېږي.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('kalakani-and-nadir-shah/closer.webp'),
      caption: {
        en: 'Kalakani’s face — the water-carrier’s son who held Kabul for nine months between two kings.',
        fa: 'چهرهٔ کلکانی — پسر سقو که نه ماه میان دو پادشاه کابل را نگه داشت.',
        ps: 'د کلکاني مخ — د سقاو زوی چې د دوو پاچاهانو ترمنځ یې نهه میاشتې کابل وساته.',
      },
      credit: P('Unknown author', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Habibull%C4%81h_Kalak%C4%81ni_Portrait.png'),
    },
    facts: [
      {
        text: { en: 'Kalakani — “Bacha-i Saqqao,” son of the water carrier — took Kabul in January 1929; the Library of Congress calls him probably the first Tajik ruler of Afghanistan in over 2,000 years.', fa: 'کلکانی — «بچهٔ سقو»، پسر آب‌رسان — در جنوری ۱۹۲۹ کابل را گرفت؛ کتابخانهٔ کنگره او را شاید نخستین فرمانروای تاجیک افغانستان در بیش از ۲٬۰۰۰ سال می‌خواند.', ps: 'کلکاني — «بچه سقاو»، د اوبو وړونکي زوی — د ۱۹۲۹ په جنوري کې کابل ونیو؛ د کانګرس کتابتون هغه ښايي په ۲٬۰۰۰ څخه ډېرو کلونو کې د افغانستان لومړی تاجیک واکمن بولي.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
      {
        text: { en: 'Nadir Khan’s forces retook Kabul on 10 October 1929; he was proclaimed king six days later, and Kalakani was executed on 3 November 1929.', fa: 'نیروهای نادر خان در ۱۰ اکتبر ۱۹۲۹ کابل را باز گرفتند؛ او شش روز پس از آن پادشاه خوانده شد، و کلکانی در ۳ نومبر ۱۹۲۹ اعدام شد.', ps: 'د نادر خان ځواکونو د ۱۹۲۹ د اکتوبر په ۱۰مه کابل بېرته ونیو؛ هغه شپږ ورځې وروسته پاچا اعلان شو، او کلکاني د ۱۹۲۹ د نومبر په ۳مه اعدام شو.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
      {
        text: { en: 'Nadir Shah’s 1931 constitution “officially instituted a royal oligarchy”; by 1933 he had rebuilt the army to 40,000 men and reunited a fragmented country.', fa: 'قانون اساسی ۱۹۳۱ نادر شاه «رسمی گروه‌سالاری شاهی را نهاد»؛ تا ۱۹۳۳ او سپاه را به ۴۰٬۰۰۰ تن بازساخته و کشوری ازهم‌پاشیده را باز یکپارچه کرده بود.', ps: 'د نادر شاه ۱۹۳۱ اساسي قانون «په رسمي توګه یوه شاهي لږه واکي بنسټ کړه»؛ تر ۱۹۳۳ پورې هغه پوځ ۴۰٬۰۰۰ سړیو ته بېرته جوړ کړی و او یو وېشل شوی هېواد یې بېرته یو موټی کړی و.' },
        source: 'U.S. Library of Congress — Country Studies',
      },
    ],
    sources: [
      { label: 'U.S. Library of Congress — Country Studies: Tajik Rule, January–October 1929', url: 'https://countrystudies.us/afghanistan/20.htm' },
      { label: 'U.S. Library of Congress — Country Studies: Muhammad Nadir Shah, 1929–33', url: 'https://countrystudies.us/afghanistan/21.htm' },
    ],
    credits: [
      'Hero photograph: Unknown author — public domain — via Wikimedia Commons.',
      'Section photographs: Unknown authors — public domain — via Wikimedia Commons.',
    ],
    related: ['amanullah', 'zahir-shah', 'daoud-khan'],
  },
  {
    slug: 'the-shahnamehs-composition',
    sections: [
      {
        heading: { en: 'A prose book first', fa: 'نخست کتابی نثری', ps: 'لومړی یو نثري کتاب' },
        body: [
          {
            en: 'The Shahnameh began as prose. In 957, for the patron Abu Mansur, scholars at Tus compiled a Persian “Book of Kings” from the old sources — behind it stood the Sasanian Khwaday-namag, the lost “Book of Lords.” Its preface survives, and with it the first thread of the chain.',
            fa: 'شاهنامه با نثر آغاز شد. در ۹۵۷، برای پشتیبان ابومنصور، دانشمندان توس «شاهنامه»ای فارسی از سرچشمه‌های کهن گرد آوردند — پشت آن خدای‌نامهٔ ساسانی بود، «کتاب خداوندان» گمشده. پیشگفتارش مانده است، و با آن نخستین رشتهٔ زنجیر.',
            ps: 'شاهنامه په نثر پیل شوه. په ۹۵۷ کې، د ملاتړي ابو منصور لپاره، د توس عالمانو له پخوانیو سرچینو څخه یو فارسي «د پاچاهانو کتاب» راټول کړ — تر شا یې ساساني خدای نامه و، ورک شوی «د څښتنانو کتاب». سريزه یې پاتې ده، او ورسره د ځنځیر لومړی تار.',
          },
        ],
      },
      {
        heading: { en: 'The poet who was murdered', fa: 'شاعری که کشته شد', ps: 'هغه شاعر چې ووژل شو' },
        body: [
          {
            en: 'The turning into verse began with Daqiqi of Tus. He versified about a thousand couplets — the coming of Goshtasp and of Zoroaster — and then was murdered by a servant. The thousand couplets survive; the poet does not.',
            fa: 'گردش به نظم با دقیقی توسی آغاز شد. نزدیک هزار بیت را به نظم درآورد — آمدن گشتاسپ و زرتشت — و سپس به دست خادمی کشته شد. هزار بیت مانده است؛ شاعر نه.',
            ps: 'شعر ته بدلېدل له دقیقي توسي سره پیل شول. هغه نږدې زر بیتونه په نظم کړل — د ګشتاسپ او زردشت راتګ — او بیا د یوه خادم له خوا ووژل شو. زر بیتونه پاتې دي؛ شاعر نه.',
          },
        ],
      },
      {
        heading: { en: 'Ferdowsi keeps another man’s lines', fa: 'فردوسی بیت‌های مرد دیگری را نگاه می‌دارد', ps: 'فردوسي د بل سړي بیتونه ساتي' },
        body: [
          {
            en: 'Ferdowsi — born about 940, a dehqan, a landowner of Tus — took up the work about 977. He did something rare for a poet: he kept Daqiqi’s thousand couplets in the poem under Daqiqi’s name, while saying plainly in his own voice that he found them weak. The first version of the Shahnameh was completed about 994.',
            fa: 'فردوسی — زادهٔ نزدیک ۹۴۰، دهقانی، زمین‌داری از توس — کار را نزدیک ۹۷۷ به دست گرفت. کاری نادر برای شاعری کرد: هزار بیت دقیقی را در شعر زیر نام دقیقی نگاه داشت، و با صدای خودش آشکارا گفت که آن‌ها را سست می‌یابد. نخستین نسخهٔ شاهنامه نزدیک ۹۹۴ به پایان رسید.',
            ps: 'فردوسي — نږدې ۹۴۰ زېږېدلی، یو دهقان، د توس ځمکې خاوند — کار نږدې ۹۷۷ ته په لاس کې واخیست. هغه یو نادر کار د یوه شاعر لپاره وکړ: د دقیقي زر بیتونه یې په شعر کې د دقیقي په نوم وساتل، په داسې حال کې چې په خپل غږ یې په ښکاره وویل چې هغه کمزوري بولي. د شاهنامې لومړۍ نسخه نږدې ۹۹۴ بشپړه شوه.',
          },
        ],
      },
      {
        heading: { en: 'Dated by the poem itself', fa: 'با تاریخ از خود شعر', ps: 'پخپله د شعر په نېټه' },
        body: [
          {
            en: 'The final form carries its own date: the poem’s closing lines give the year 400 of the Hijra — 1010 CE. The finished Shahnameh holds some fifty thousand couplets in the motaqareb metre — the World History Encyclopedia counts 62 stories in 990 chapters — running from the first mythical king to the fall of the Sasanian empire in 651. One lifetime of verse: from the first king ever told to the last king before Islam.',
            fa: 'شکل نهایی تاریخ خودش را دارد: سطرهای پایانی شعر سال ۴۰۰ هجری را می‌دهند — ۱۰۱۰ میلادی. شاهنامهٔ پایان‌یافته نزدیک پنجاه هزار بیت در بحر متقارب دارد — دانشنامهٔ تاریخ جهان ۶۲ داستان در ۹۹۰ باب می‌شمرد — از نخستین شاه افسانه‌ای تا افتادن امپراتوری ساسانی در ۶۵۱. یک عمر شعر: از نخستین شاهی که هرگز گفته شد تا واپسین شاه پیش از اسلام.',
            ps: 'وروستی شکل خپله نېټه لري: د شعر پای کرښې د هجري ۴۰۰ کال ورکوي — ۱۰۱۰ میلادي. بشپړه شاهنامه نږدې پنځوس زره بیتونه په متقارب بحر کې لري — د نړۍ تاریخ پوهنغونډ ۶۲ کیسې په ۹۹۰ بابونو کې شمېري — له لومړي افسانوي پاچا څخه د ساساني امپراتورۍ تر لوېدو پورې په ۶۵۱ کې. د شعر یو عمر: له لومړي پاچا څخه چې کله ویل شوی تر اسلام څخه مخکې وروستي پاچا پورې.',
          },
        ],
      },
      {
        heading: { en: 'The afterlife in paint', fa: 'زندگی پسین در نقاشی', ps: 'په رنګ کې وروستی ژوند' },
        body: [
          {
            en: 'The poem outgrew its book. For centuries, kings and workshops copied the Shahnameh in painted manuscripts — the folio on this page, Rustam taking aim at Ashkabus, was painted in Sultanate India about 1425–1450, four centuries after Ferdowsi, in a land he never saw.',
            fa: 'شعر از کتابش بزرگ‌تر شد. قرن‌ها شاهان و کارگاه‌ها شاهنامه را در نسخه‌های نقاشی‌شده رونویسی کردند — برگ این صفحه، رستم که اشکبوس را نشانه گرفته، در هند سلطنت‌نشین نزدیک ۱۴۲۵–۱۴۵۰ نقاشی شد، چهار قرن پس از فردوسی، در سرزمینی که او هرگز ندید.',
            ps: 'شعر تر خپل کتاب لوی شو. پېړۍ پېړۍ پاچاهانو او کارځایونو شاهنامه په رنګ شویو نسخو کې نقل کړه — د دې پاڼې پاڼه، رستم چې اشکبوس په نښه کوي، په سلطنتي هند کې نږدې ۱۴۲۵–۱۴۵۰ رنګ شوه، له فردوسي څخه څلور پېړۍ وروسته، په یوه ځمکه کې چې هغه هېڅکله ونه لیدله.',
          },
          {
            en: 'And the famous insult — the sultan who paid the poet in silver instead of gold — is a story written about a hundred and fifty years later, by Nizami Aruzi around 1156. Legend, not record: this book keeps the two apart, in the poem’s honour.',
            fa: 'و اهانت نام‌آور — سلطانی که به جای زر با سیم به شاعر پرداخت — داستانی است نوشته‌شده نزدیک صد و پنجاه سال پس‌تر، از نظامی عروضی نزدیک ۱۱۵۶. افسانه است، نه سند: این کتاب آن دو را جدا نگاه می‌دارد، به احترام شعر.',
            ps: 'او مشهور سپکاوی — هغه سلطان چې شاعر ته یې د سرو زرو پر ځای په سپینو زرو ورکړل — یوه کیسه ده چې نږدې یو نیم سل کاله وروسته ولیکل شوه، د نظامي عروضي له خوا نږدې ۱۱۵۶. افسانه ده، نه سند: دا کتاب هغه دوه جلا ساتي، د شعر په درناوي.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('the-shahnamehs-composition/closer.webp'),
      caption: {
        en: 'Rustam takes aim at Ashkabus — detail of a Shahnameh folio painted in Sultanate India, c. 1425–1450 (Los Angeles County Museum of Art).',
        fa: 'رستم اشکبوس را نشانه می‌گیرد — جزئی از برگ شاهنامه‌ای نقاشی‌شده در هند سلطنتی، حدود ۱۴۲۵–۱۴۵۰ (موزیم هنر شهرستان لس‌آنجلس).',
        ps: 'رستم اشکبوس په نښه کوي — د شاهنامې د یوې پاڼې برخه چې په سلطنتي هند کې رسم شوې، شاوخوا ۱۴۲۵–۱۴۵۰ (د لاس انجلس ښار د هنر موزیم).',
      },
      credit: P('Unknown artist, Sultanate India', 'Public domain', ''),
    },
    facts: [
      {
        text: { en: 'The Shahnameh’s final form is dated by the poem’s own closing lines to 400 AH / 1010 CE.', fa: 'شکل نهایی شاهنامه با سطرهای پایانی خود شعر به ۴۰۰ هجری / ۱۰۱۰ میلادی تاریخ دارد.', ps: 'د شاهنامې وروستی شکل پخپله د شعر په پای کرښو ۴۰۰ هجري / ۱۰۱۰ میلادي ته نېټه لري.' },
        source: 'Encyclopaedia Iranica — ŠĀH-NĀMA',
      },
      {
        text: { en: 'Daqiqi versified about 1,000 couplets before his murder; Ferdowsi kept them in the poem under Daqiqi’s name.', fa: 'دقیقی پیش از کشته‌شدنش نزدیک ۱٬۰۰۰ بیت را به نظم درآورد؛ فردوسی آن‌ها را در شعر زیر نام دقیقی نگاه داشت.', ps: 'دقیقي له وژل کېدو څخه مخکې نږدې ۱٬۰۰۰ بیتونه په نظم کړل؛ فردوسي هغه په شعر کې د دقیقي په نوم وساتل.' },
        source: 'Encyclopaedia Iranica — ŠĀH-NĀMA; Encyclopaedia Britannica — Ferdowsī',
      },
      {
        text: { en: 'The poem holds some 50,000 couplets in 62 stories and 990 chapters, from the first king to the fall of the Sasanians in 651.', fa: 'شعر نزدیک ۵۰٬۰۰۰ بیت در ۶۲ داستان و ۹۹۰ باب دارد، از نخستین شاه تا افتادن ساسانیان در ۶۵۱.', ps: 'شعر نږدې ۵۰٬۰۰۰ بیتونه په ۶۲ کیسو او ۹۹۰ بابونو کې لري، له لومړي پاچا څخه په ۶۵۱ کې د ساسانیانو تر لوېدو پورې.' },
        source: 'World History Encyclopedia — Shahnameh',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — ŠĀH-NĀMA', url: 'https://www.iranicaonline.org/articles/sah-nama/' },
      { label: 'Encyclopaedia Britannica — Ferdowsī', url: 'https://www.britannica.com/biography/Ferdowsi' },
      { label: 'World History Encyclopedia — Shahnameh', url: 'https://www.worldhistory.org/Shahnameh/' },
    ],
    credits: [
      'Hero image: folio from a Shahnameh, Sultanate India, c. 1425–1450 — public domain — Cleveland Museum of Art, via Wikimedia Commons.',
      'Closer image: detail of the same folio — public domain.',
    ],
    related: ['the-samanid-renaissance', 'mahmud-of-ghazni', 'nizami-aruzi'],
  },
  {
    slug: 'the-samanid-renaissance',
    sections: [
      {
        heading: { en: 'A family from a village near Balkh', fa: 'خانواده‌ای از روستایی نزدیک بلخ', ps: 'له بلخ سره نږدې له یوه کلي څخه یوه کورنۍ' },
        body: [
          {
            en: 'The dynasty that revived Persian letters began as a family from Saman, a village near Balkh. In 819 four grandsons of the founder received governorships for supporting the caliph al-Ma’mun. Within a lifetime the family held Transoxiana and Khorasan — and chose, deliberately, to rule them in Persian.',
            fa: 'سلسله‌ای که ادب فارسی را زنده کرد، چون خانواده‌ای از سامان آغاز شد، روستایی نزدیک بلخ. در ۸۱۹ چهار نوهٔ بنیان‌گذار برای پشتیبانی از خلیفه مأمون فرمانداری‌ها گرفتند. در یک عمر خانواده ماوراءالنهر و خراسان را داشت — و آگاهانه برگزید که به فارسی بر آن‌ها فرمان براند.',
            ps: 'هغه لړۍ چې فارسي ادب یې راژوندی کړ، د سامان له یوې کورنۍ په توګه پیل شوه، له بلخ سره نږدې یو کلی. په ۸۱۹ کې د بنسټګر څلورو لمسیانو د خلیفه مامون د ملاتړ لپاره والیتونه ترلاسه کړل. په یوه عمر کې کورنۍ ماوراءالنهر او خراسان درلودل — او په شعوري توګه یې وټاکله چې په فارسي پرې واکمني وکړي.',
          },
        ],
      },
      {
        heading: { en: 'Ismail makes an empire of the east', fa: 'اسماعیل امپراتوری خاور می‌سازد', ps: 'اسماعیل د ختیځ امپراتوري جوړوي' },
        body: [
          {
            en: 'Ismail (r. 892–907) united Transoxiana and Khorasan, capturing his rival Amr al-Layth at Balkh in 900, and set the capital at Bukhara. The Samanids were loyal Sunnis and kept the caliph’s name on their coins — the Persian language rose by patronage, not rebellion. A renaissance with the mint’s blessing.',
            fa: 'اسماعیل (فرمانروایی ۸۹۲–۹۰۷) ماوراءالنهر و خراسان را یکی کرد، رقیبش عمرو لیث را در ۹۰۰ در بلخ گرفت، و پایتخت را بخارا نهاد. سامانیان سنیان وفادار بودند و نام خلیفه را بر سکه‌هایشان نگاه داشتند — زبان فارسی با پشتیبانی برخاست، نه با شورش. رنسانسی با برکت ضرب‌خانه.',
            ps: 'اسماعیل (واکمني ۸۹۲–۹۰۷) ماوراءالنهر او خراسان یو کړل، خپل سیال عمرو لیث یې په ۹۰۰ کې په بلخ کې ونیو، او پلازمېنه یې بخارا کړه. سامانیان وفادار سنیان وو او د خلیفه نوم یې په خپلو سیکو وساته — فارسي ژبه په ملاتړ پورته شوه، نه په بغاوت. یو رنسانس د ضربخانې په برکت.',
          },
        ],
      },
      {
        heading: { en: 'Rudaki, the blind founder', fa: 'رودکی، بنیان‌گذار نابینا', ps: 'رودکي، ړوند بنسټګر' },
        body: [
          {
            en: 'At the court of Nasr II (r. 914–943) in Bukhara stood Rudaki — a blind poet from the Panjrud valley who founded the classical Persian tradition. The tradition calls him the father of Persian poetry; the surviving fragments, a fraction of what he sang, are enough to show why.',
            fa: 'در دربار نصر دوم (فرمانروایی ۹۱۴–۹۴۳) در بخارا رودکی بود — شاعری نابینا از درهٔ پنج‌رود که سنت کلاسیک فارسی را بنیاد گذاشت. سنت او را پدر شعر فارسی می‌خواند؛ پاره‌های بازمانده، کسری از آنچه خواند، بسنده‌اند که چرایی‌اش را نشان دهند.',
            ps: 'په بخارا کې د نصر دویم (واکمني ۹۱۴–۹۴۳) په دربار کې رودکي و — د پنجرود له درې څخه یو ړوند شاعر چې کلاسیک فارسي دود یې بنسټ کړ. دود هغه د فارسي شعر پلار بولي؛ پاتې ټوټې، د هغه څه یوه برخه چې هغه وویل، بس دي چې ولې وښيي.',
          },
        ],
      },
      {
        heading: { en: 'Prose follows verse', fa: 'نثر از پی نظم می‌آید', ps: 'نثر شعر پسې راځي' },
        body: [
          {
            en: 'The revival was not poetry alone. In 963 Bal’ami, the Samanid vizier, adapted Tabari’s great history into Persian prose. In 957 the prose Shahnameh was compiled at Tus. Across some seventy years, from the 920s to the 970s, Persian gained court poetry, prose history, Qur’an commentary, geography and medicine — the survey of the period by scholars like Frye and Lazard is a catalogue of firsts.',
            fa: 'زنده‌شدن تنها شعر نبود. در ۹۶۳ بلعمی، وزیر سامانی، تاریخ بزرگ طبری را به نثر فارسی درآورد. در ۹۵۷ شاهنامهٔ نثری در توس گرد آمد. در نزدیک هفتاد سال، از دههٔ ۹۲۰ تا ۹۷۰، فارسی شعر درباری، تاریخ نثری، تفسیر قرآن، جغرافیا و پزشکی یافت — بررسی آن دوره از دانشمندانی چون فرای و لازار فهرستی از نخستین‌هاست.',
            ps: 'راژوندي کېدل یوازې شعر نه و. په ۹۶۳ کې بلعمي، ساماني وزیر، د طبري لوی تاریخ فارسي نثر ته واړوه. په ۹۵۷ کې نثري شاهنامه په توس کې راټوله شوه. په نږدې اویا کلونو کې، له ۹۲۰مو څخه تر ۹۷۰مو پورې، فارسي درباري شعر، نثري تاریخ، د قرآن تفسیر، جغرافیه او طب ترلاسه کړل — د هغې دورې سروې د فرای او لازار په څېر عالمانو له خوا د لومړیو یو فهرست دی.',
          },
        ],
      },
      {
        heading: { en: 'The library that raised Avicenna', fa: 'کتابخانه‌ای که ابن‌سینا را پرورد', ps: 'هغه کتابتون چې ابن سینا یې وروزه' },
        body: [
          {
            en: 'The young Avicenna, in Bukhara under Nuh II, was admitted to the royal library — and describes it in his own autobiography: rooms of book chests, each room a science. The library later burned. What it raised could not: the boy who read it became the most famous physician-philosopher of the age, and he was educated by a Samanid shelf.',
            fa: 'ابن‌سینای جوان، در بخارا زیر نوح دوم، به کتابخانهٔ شاهی راه یافت — و آن را در زندگی‌نامهٔ خودش وصف می‌کند: اتاق‌هایی از صندوق‌های کتاب، هر اتاق دانشی. کتابخانه بعدها سوخت. آنچه پرورد نتوانست: پسری که آن را خواند نام‌آورترین پزشک-فیلسوف عصر شد، و او را قفسه‌ای سامانی آموخته بود.',
            ps: 'ځوان ابن سینا، په بخارا کې د نوح دویم لاندې، شاهي کتابتون ته لار ومونده — او هغه په خپل ژوندلیک کې وصفوي: د کتابونو صندوقونو کوټې، هره کوټه یو علم. کتابتون وروسته وسوځېد. هغه څه چې هغه وروزل ونه شو سوځېدای: هغه هلک چې هغه یې ولوست د وخت تر ټولو مشهور طبیب-فیلسوف شو، او هغه یوې ساماني المارۍ روزلی و.',
          },
        ],
        image: {
          src: worldMedia('the-samanid-renaissance/s1.webp'),
          credit: P('Ymblanter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bukhara_Samanid_Mausoleum_3.jpg'),
          caption: {
            en: 'The Samanid mausoleum at Bukhara from another side — fired brick patterned like woven cloth, the dynasty’s one great surviving building.',
            fa: 'آرامگاه سامانی در بخارا از سویی دیگر — خشت پخته با نقش چون پارچهٔ بافته، یگانه ساختمان بزرگ بازماندهٔ سلسله.',
            ps: 'په بخارا کې ساماني مقبره له بلې خوا څخه — پخه خښته د اوبدل شوې ټوټې په څېر نقش شوې، د لړۍ یوازېنۍ لویه پاتې ودانۍ.',
          },
        },
      },
      {
        heading: { en: 'What they left', fa: 'آنچه بر جای گذاشتند', ps: 'هغه څه چې هغوی پرېښودل' },
        body: [
          {
            en: 'Herat was among the Samanids’ first provinces, granted in that same year 819, and the Dari literary language that formed in this world is the ancestor of the Persian read in Kabul and Herat today. The Samanids fell in 999. The language they raised never fell.',
            fa: 'هرات در میان نخستین ولایت‌های سامانیان بود، داده‌شده در همان سال ۸۱۹، و زبان ادبی دری که در این جهان شکل گرفت نیای فارسی‌ای است که امروز در کابل و هرات خوانده می‌شود. سامانیان در ۹۹۹ افتادند. زبانی که برافراشتند هرگز نیفتاد.',
            ps: 'هرات د سامانیانو له لومړیو ولایتونو څخه و، په هماغه ۸۱۹ کال کې ورکړل شوی، او هغه دري ادبي ژبه چې په دې نړۍ کې جوړه شوه د هغه فارسي نیکه ده چې نن په کابل او هرات کې لوستل کېږي. سامانیان په ۹۹۹ کې ولوېدل. هغه ژبه چې هغوی پورته کړه هېڅکله ونه لوېده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'In 819 four grandsons of Saman received governorships for supporting the caliph al-Ma’mun.', fa: 'در ۸۱۹ چهار نوهٔ سامان برای پشتیبانی از خلیفه مأمون فرمانداری‌ها گرفتند.', ps: 'په ۸۱۹ کې د سامان څلورو لمسیانو د خلیفه مامون د ملاتړ لپاره والیتونه ترلاسه کړل.' },
        source: 'Encyclopaedia Iranica — SAMANIDS',
      },
      {
        text: { en: 'Ismail (r. 892–907) united Transoxiana and Khorasan and captured Amr al-Layth at Balkh in 900.', fa: 'اسماعیل (فرمانروایی ۸۹۲–۹۰۷) ماوراءالنهر و خراسان را یکی کرد و عمرو لیث را در ۹۰۰ در بلخ گرفت.', ps: 'اسماعیل (واکمني ۸۹۲–۹۰۷) ماوراءالنهر او خراسان یو کړل او عمرو لیث یې په ۹۰۰ کې په بلخ کې ونیو.' },
        source: 'Encyclopaedia Iranica — SAMANIDS',
      },
      {
        text: { en: 'Bal’ami’s Persian adaptation of Tabari’s history (963) is among the founding works of Persian prose.', fa: 'برگردان فارسی بلعمی از تاریخ طبری (۹۶۳) در میان آثار بنیان‌گذار نثر فارسی است.', ps: 'د بلعمي فارسي اړونه د طبري له تاریخ څخه (۹۶۳) د فارسي نثر له بنسټګرو اثارو څخه ده.' },
        source: 'Encyclopaedia Iranica — SAMANIDS / BALʿAMĪ',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — SAMANIDS' },
      { label: 'Encyclopaedia Britannica — Samanid dynasty', url: 'https://www.britannica.com/topic/Samanid-dynasty' },
    ],
    credits: [
      'Hero photograph: Bgag — CC0 — via Wikimedia Commons.',
      'Section photograph: Ymblanter — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['the-shahnamehs-composition', 'balkh-mother-of-cities', 'nizami-aruzi'],
  },
// Wave 3 — Story bodies (appended to STORY_STORIES by assemble_wave3.py).
  {
    slug: 'the-achaemenid-satrapies',
    sections: [
      {
        heading: { en: 'Cyrus takes the east', fa: 'کوروش شرق را می‌گیرد', ps: 'کوروش ختیځ نیسي' },
        body: [
          {
            en: 'In the 6th century BC the lands of today’s Afghanistan entered written history as provinces of an empire. Cyrus II of Persia — Cyrus the Great — drew Bactria, Aria and Arachosia into the first Persian empire, the Achaemenid, and for two centuries the roads from Balkh to Kandahar ran inside one state that stretched to the Aegean.',
            fa: 'در سدهٔ ششم پیش از میلاد سرزمین‌های افغانستان امروز چون ولایت‌هایی از یک امپراتوری به تاریخ نوشته‌شده درآمدند. کوروش دوم پارس — کوروش بزرگ — باختر، آریا و اراخوزیا را به نخستین امپراتوری پارس، هخامنشی، کشاند و دو سده راه‌های بلخ تا قندهار در درون دولتی واحد بود که تا اژه می‌رسید.',
            ps: 'له میلاد مخکې په شپږمه پېړۍ کې د ننني افغانستان خاورې د یوې سترواکۍ د ولایتونو په توګه لیکل شوي تاریخ ته ننوتې. د پارس کوروش دویم — لوی کوروش — باختر، آریا او اراخوزیا د پارس لومړۍ سترواکۍ، هخامنشي، ته راکښل او دوه پېړۍ د بلخ تر کندهاره لارې د یوه دولت دننه وې چې تر اژه پورې رسېده.',
          },
        ],
      },
      {
        heading: { en: 'Darius organises', fa: 'داریوش سامان می‌دهد', ps: 'داریوش تنظیموي' },
        body: [
          {
            en: 'Cyrus’s successor Darius I gave the empire its lasting machinery: provinces called satrapies, each under a satrap who taxed, judged and raised soldiers. On Britannica’s list, the satrapies covering Afghan ground were Aria around Herat, Bactria around Balkh, Arachosia around Kandahar, Drangiana in the south-west, and Sattagydia in the east — five provinces of one system.',
            fa: 'جانشین کوروش، داریوش یکم، سازوکار ماندگار امپراتوری را ساخت: ولایت‌هایی به نام ساتراپی، هر یک زیر ساتراپی که مالیات می‌گرفت، داوری می‌کرد و سرباز برمی‌داشت. در فهرست بریتانیکا، ساتراپی‌هایی که خاک افغانستان را می‌پوشاندند آریا گرد هرات، باختر گرد بلخ، اراخوزیا گرد قندهار، درانگیانا در جنوب‌غرب و ساتاگیدیا در شرق بودند — پنج ولایت از یک نظام.',
            ps: 'د کوروش ځایناستي، داریوش لومړي، سترواکۍ ته یې تلپاتې نظام ورکړ: ساتراپۍ نومي ولایتونه، هر یو تر ساتراپ لاندې چې مالیات یې اخیستل، قضاوت یې کاوه او سرتېري یې راپورته کول. د بریتانیکا په لړ کې، هغه ساتراپۍ چې افغان خاوره یې پوښله آریا د هرات په شاوخوا کې، باختر د بلخ په شاوخوا کې، اراخوزیا د کندهار په شاوخوا کې، درانګیانا په جنوب لوېدیځ کې او ساتاګیدیا په ختیځ کې وې — د یوه نظام پنځه ولایتونه.',
          },
        ],
      },
      {
        heading: { en: 'The empire’s own words', fa: 'سخن خود امپراتوری', ps: 'د سترواکۍ خپلې خبرې' },
        body: [
          {
            en: 'At Behistun, on a cliff in western Iran, Darius carved the empire’s roll of honour in three languages: 23 lands that “came unto me”, as the inscription puts it, dated to about 520 BC. Bactria is there. Aria is there. Gandara — Gandhara — is there. It is the first surviving document that names this region as part of a single political order, written by the order itself.',
            fa: 'در بیستون، بر صخره‌ای در غرب ایران، داریوش سیاههٔ افتخار امپراتوری را به سه زبان حک کرد: ۲۳ سرزمین که به گفتهٔ کتیبه «به سوی من آمدند»، تاریخ‌خورده به حدود ۵۲۰ پیش از میلاد. باختر آنجاست. آریا آنجاست. گنداره — گندهارا — آنجاست. این نخستین سند بازمانده است که این منطقه را بخشی از نظمی سیاسی واحد می‌نامد، نوشتهٔ خود آن نظم.',
            ps: 'په بیهستون کې، د ایران لوېدیځ پر یوه ګټ، داریوش د سترواکۍ د ویاړ لړ په درېیو ژبو حک کړ: ۲۳ خاورې چې د کتیبه په وینا «ماته راغلې»، شاوخوا ۵۲۰ له میلاد مخکې ته نېټه ورکړل شوې. باختر هلته دی. آریا هلته ده. ګنداره — ګندهارا — هلته ده. دا لومړی پاتې سند دی چې دا سیمه د یوه واحد سیاسي نظم برخه بولي، پخپله د هغه نظم په لاس لیکل شوی.',
          },
        ],
      },
      {
        heading: { en: 'Tribute in stone', fa: 'خراج در سنگ', ps: 'په ډبره کې خراج' },
        body: [
          {
            en: 'At Persepolis, the Apadana staircase carved the system as a procession: each land bringing its gift to the king. The Bactrians come with vessels in their hands and a two-humped Bactrian camel on a lead rope — camels and gold-work, the east’s calling card at court. The relief on this page is that delegation, still climbing the stairs after 2,500 years.',
            fa: 'در تخت جمشید، پلکان آپادانا نظام را چون صفوفی تراشید: هر سرزمین هدیه‌اش را نزد شاه می‌آورد. باختریان با ظرف‌هایی در دست و شتری دوکوهانهٔ باختری بر ریسمان می‌آیند — شتر و زرگری، کارت ویزیت شرق در دربار. نقش برجستهٔ این صفحه همان هیئت است، که پس از ۲٬۵۰۰ سال هنوز از پله‌ها بالا می‌رود.',
            ps: 'په تخت جمشید کې، د آپادانا زینو نظام د یوې لړۍ په توګه تراشلی و: هره خاوره خپله ډالۍ پاچا ته راوړي. باختریان په لاسونو کې لوښي او په رسۍ دوه کوپه‌یي باختري اوښ لري — اوښان او زرګري، په دربار کې د ختیځ پېژند کارت. د دې پاڼې نقش هماغه پلاوی دی، چې له ۲٬۵۰۰ کلونو وروسته لا هم له زینو پورته کېږي.',
          },
        ],
      },
      {
        heading: { en: 'Empire on the ground', fa: 'امپراتوری بر زمین', ps: 'پر ځمکه سترواکي' },
        body: [
          {
            en: 'What did Persian rule look like in Balkh itself? Encyclopaedia Iranica notes that the circular ground plan of Balkh’s Bala Hissar — the citadel mound — was probably inherited from the Achaemenid age: an empire you can still trace with your feet. Two centuries of satrapies set the board — the provinces, the roads, the royal treasuries — on which Alexander would soon play his hardest game.',
            fa: 'فرمانروایی پارس در خود بلخ چه شکلی داشت؟ دانشنامهٔ ایرانیکا یاد می‌کند که نقشهٔ دایره‌ای بالاحصار بلخ — تپهٔ ارگ — احتمالاً از عصر هخامنشی به ارث رسیده است: امپراتوری‌ای که هنوز با پا می‌توان ردش را گرفت. دو سده ساتراپی‌ها تخته را چیدند — ولایت‌ها، راه‌ها، خزانه‌های شاهی — که اسکندر به زودی سخت‌ترین بازی‌اش را بر آن بازی کرد.',
            ps: 'په خپله بلخ کې د پارس واکمني څه ډول وه؟ ایرانیکا پوهنغونډ یادونه کوي چې د بلخ د بالاحصار — د کلا غونډۍ — دایروي نقشه شاید له هخامنشي دور څخه په میراث پاتې وي: یوه سترواکي چې لا هم په پښو یې پله تعقیبېدای شي. دوو پېړیو ساتراپیو تخته کېښوده — ولایتونه، لارې، شاهي خزانې — چې سکندر ژر خپله تر ټولو سخته لوبه پرې وکړه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Aria, Bactria, Arachosia, Drangiana and Sattagydia were the Achaemenid satrapies covering today’s Afghanistan.',
          fa: 'آریا، باختر، اراخوزیا، درانگیانا و ساتاگیدیا ساتراپی‌های هخامنشی بودند که افغانستان امروز را می‌پوشاندند.',
          ps: 'آریا، باختر، اراخوزیا، درانګیانا او ساتاګیدیا هغه هخامنشي ساتراپۍ وې چې نننی افغانستان یې پوښه.',
        },
        source: 'Encyclopaedia Britannica — Achaemenid Empire',
      },
      {
        text: {
          en: 'Darius I’s Behistun inscription (c. 520 BC) names 23 lands of the empire, with Bactria, Aria and Gandara among them.',
          fa: 'کتیبهٔ بیستون داریوش یکم (حدود ۵۲۰ پیش از میلاد) ۲۳ سرزمین امپراتوری را نام می‌برد و باختر، آریا و گنداره در میانشان‌اند.',
          ps: 'د داریوش لومړي بیهستون کتیبه (شاوخوا ۵۲۰ له میلاد مخکې) د سترواکۍ ۲۳ خاورې نوموي او باختر، آریا او ګنداره پکې دي.',
        },
        source: 'The Behistun inscription of Darius I',
      },
      {
        text: {
          en: 'The circular ground plan of Balkh’s Bala Hissar was probably inherited from the Achaemenid period.',
          fa: 'نقشهٔ دایره‌ای بالاحصار بلخ احتمالاً از دورهٔ هخامنشی به ارث رسیده است.',
          ps: 'د بلخ د بالاحصار دایروي نقشه شاید له هخامنشي دور څخه په میراث پاتې وي.',
        },
        source: 'Encyclopaedia Iranica — BALḴ vi',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Achaemenid Empire; the satrapies' },
      { label: 'Encyclopaedia Iranica — BALḴ vi: the Achaemenid city' },
    ],
    credits: ['Davide Mauro, CC BY-SA 4.0, via Wikimedia Commons'],
    related: ['the-oxus-treasure', 'ancient-balkh', 'alexanders-bactrian-war'],
  },
  {
    slug: 'alexanders-bactrian-war',
    sections: [
      {
        heading: { en: 'Spring 329 BC', fa: 'بهار ۳۲۹ پیش از میلاد', ps: 'د ۳۲۹ له میلاد مخکې پسرلی' },
        body: [
          {
            en: 'Alexander had beaten the Persian empire in three great battles, and its king was dead — murdered by his own satrap of Bactria, Bessus, who seized the royal title and fled east. In the spring of 329 BC Alexander crossed the Hindu Kush in snow and hunger, into Bactria, to take the usurper. He expected a pursuit. He got a war.',
            fa: 'اسکندر امپراتوری پارس را در سه نبرد بزرگ شکست داده بود و شاهش مرده بود — کشته به دست ساتراپ خودش در باختر، بسوس، که عنوان شاهی را ربود و به شرق گریخت. در بهار ۳۲۹ پیش از میلاد اسکندر در برف و گرسنگی از هندوکش گذشت و به باختر درآمد تا غاصب را بگیرد. چشم‌به‌راه تعقیب بود. جنگ نصیبش شد.',
            ps: 'سکندر د پارس سترواکي په درېیو لویو جګړو کې ماتې کړې وه او پاچا یې مړ و — د باختر د خپل ساتراپ، بسوس، په لاس وژل شوی چې شاهي لقب یې غصب کړ او ختیځ ته وتښتېد. له میلاد مخکې د ۳۲۹ کال په پسرلي کې سکندر په واوره او لوږه کې له هندوکش څخه تېر شو او باختر ته ننوت چې غاصب ونیسي. د تعقیب تمه یې درلوده. جګړه یې په برخه شوه.',
          },
        ],
      },
      {
        heading: { en: 'The king handed over', fa: 'شاه تحویل‌داده‌شده', ps: 'وسپارل شوی پاچا' },
        body: [
          {
            en: 'Bessus’s own allies ended him: Spitamenes and Dataphernes seized him and handed him over to Alexander, who had him executed as a regicide. It changed nothing. Bactria and Sogdiana would not be ruled from a saddlebag, and the men who betrayed Bessus now raised the country against the Macedonians.',
            fa: 'یاران خود بسوس به کارش پایان دادند: سپیتامنس و داتافرنس او را گرفتند و به اسکندر سپردند و او شاه‌کش را اعدام کرد. هیچ چیز عوض نشد. باختر و سغد از توبرهٔ زین فرمان نمی‌بردند و مردانی که به بسوس خیانت کرده بودند اکنون کشور را بر ضد مقدونیان برانگیختند.',
            ps: 'د بسوس خپلو ملګرو یې کار تمام کړ: سپیتامنس او داتافرنس هغه ونیوه او سکندر ته یې وسپاره او هغه شاه وژونکی اعدام کړ. هېڅ بدل نه شول. باختر او سغد د زین له بوجۍ څخه نه اداره کېدل او هغه سړي چې له بسوس سره یې خیانت کړی و اوس یې هېواد د مقدونیانو پر ضد راپورته کړ.',
          },
        ],
      },
      {
        heading: { en: 'The river line', fa: 'خط رود', ps: 'د سیند کرښه' },
        body: [
          {
            en: 'Alexander pushed north to the Jaxartes river — the Syr Darya — and founded Alexandria Eschate, “Alexandria the Furthest”, to hold the line against the Scythian horsemen beyond it. Every mile north was a mile from home, in a country that fought by ambush, burned its own crops, and melted into the steppe.',
            fa: 'اسکندر به سوی شمال تا رود جیحونِ دیگر — سیردریا — پیش رفت و اسکندریهٔ اقصی، «اسکندریهٔ دورترین»، را بنیاد نهاد تا خط را در برابر سواران سکایی آن سو نگه دارد. هر میل به شمال میلی از خانه دور بود، در سرزمینی که با کمین می‌جنگید، کشتش را می‌سوزاند و در استپ حل می‌شد.',
            ps: 'سکندر شمال ته تر جکسارتس سینده — سیردریا — پورې ولاړ او اسکندریه اسخاته، «تر ټولو لرې اسکندریه»، یې جوړه کړه چې کرښه د هغه خوا سکایي سوارانو پر وړاندې ونیسي. شمال ته هر میل له کوره یو میل و، په هغه هېواد کې چې په کمین یې جګړه کوله، خپل فصلونه یې سوځول او په سټیپ کې ورکېده.',
          },
        ],
      },
      {
        heading: { en: 'Spitamenes’ war', fa: 'جنگ سپیتامنس', ps: 'د سپیتامنس جګړه' },
        body: [
          {
            en: 'Spitamenes fought the war Bactria demanded: no pitched battles, only raids, sieges lifted in the night, garrisons cut off. The ancient writers describe a Macedonian detachment annihilated on the Polytimetus river — the campaign’s worst disaster, told by them as total. Samarkand was taken, lost and taken again. Alexander, who had conquered an empire in three battles, spent three years on two provinces.',
            fa: 'سپیتامنس جنگی را جنگید که باختر می‌طلبید: نه نبرد روبه‌رو، تنها یورش‌ها، محاصره‌هایی که شبانه برداشته می‌شدند و پادگان‌های بریده‌شده. نویسندگان باستان از نابودی یک دستهٔ مقدونی بر رود پولی‌تیمتوس می‌گویند — بدترین فاجعهٔ لشکرکشی، که آنان کاملش روایت می‌کنند. سمرقند گرفته شد، از دست رفت و باز گرفته شد. اسکندر، که امپراتوری‌ای را در سه نبرد گرفته بود، سه سال بر دو ولایت گذاشت.',
            ps: 'سپیتامنس هغه جګړه وکړه چې باختر غوښتله: مخامخ جګړې نه، یوازې بریدونه، په شپه کې پورته شوې محاصرې او پرې شوې ګارنیزونونه. لرغوني لیکوالان پر پولیټیمتوس سیند د یوې مقدوني ډلې د له منځه تلو خبره کوي — د لښکر کشۍ تر ټولو بده پېښه، چې دوی یې بشپړه بیانوي. سمرقند ونیول شو، له لاسه ووت او بیا ونیول شو. سکندر، چې یوه سترواکي یې په درېیو جګړو کې نیولې وه، درې کاله یې پر دوو ولایتونو تېر کړل.',
          },
        ],
      },
      {
        heading: { en: 'Winter at Balkh', fa: 'زمستان در بلخ', ps: 'په بلخ کې ژمی' },
        body: [
          {
            en: 'The winter of 329–328 was spent at Zariaspa — Balkh — receiving embassies and holding a capital he could not leave unwatched. In 328 the war ground on: at Samarkand, in a drunken quarrel, Alexander killed Cleitus, the officer who had saved his life; and late that year the Massagetae killed Spitamenes and sent his head to the Macedonian camp. The revolt’s soul was gone.',
            fa: 'زمستان ۳۲۹–۳۲۸ در زریاسپه — بلخ — گذشت، با پذیرفتن سفیران و نگه‌داشتن پایتختی که نمی‌شد بی‌نگهبانش رها کرد. در ۳۲۸ جنگ فرساینده ادامه یافت: در سمرقند، در نزاعی مستانه، اسکندر کلیتوس را کشت، افسری که جانش را نجات داده بود؛ و در پایان آن سال ماساگت‌ها سپیتامنس را کشتند و سرش را به اردوگاه مقدونی فرستادند. روح شورش رفته بود.',
            ps: 'د ۳۲۹–۳۲۸ ژمی په زریاسپه — بلخ — کې تېر شو، په سفیرانو منلو او د هغې پلازمېنې په ساتلو چې بې ساتونکي نه پرېښودل کېده. په ۳۲۸ کې جګړه روانه وه: په سمرقند کې، په نشه شخړه کې، سکندر کلیټس وواژه، هغه افسر چې ژوند یې ژغورلی و؛ او د هغه کال په پای کې ماساګیتو سپیتامنس وواژه او سر یې مقدوني کمپ ته ولېږه. د پاڅون روح تللی و.',
          },
        ],
      },
      {
        heading: { en: 'The Rock and Roxana', fa: 'صخره و روشنک', ps: 'ګټ او روښانه' },
        body: [
          {
            en: 'In 327 BC Alexander stormed the Sogdian Rock, a fortress on a cliff the defenders thought untouchable, and married Roxana, daughter of the Bactrian noble Oxyartes — Roxana of Bactria, remembered in Persian as Roshanak, “the luminous”. Then he turned south over the Hindu Kush to India. The lesson of Bactria stayed with the empire he left behind: the province could be entered in a season, but it was held by years, garrisons, colonies — and a marriage.',
            fa: 'در ۳۲۷ پیش از میلاد اسکندر صخرهٔ سغدی را گرفت، دژی بر پرتگاهی که مدافعان دست‌نایافتنی‌اش می‌پنداشتند، و با روشنک، دختر اشراف باختری اکسیارتس، ازدواج کرد — روشنک باختر، که در فارسی «روشنک» خوانده می‌شود، «تابان». سپس از هندوکش به سوی هند برگشت. درس باختر با امپراتوری‌ای ماند که پشت سر گذاشت: ولایتی را در یک فصل می‌شد گرفت، اما نگهش‌داشتن سال‌ها می‌خواست و پادگان و کوچ‌نشین — و یک ازدواج.',
            ps: 'له میلاد مخکې په ۳۲۷ کې سکندر سغدي ګټ ونیوه، هغه کلا پر ګړنګ چې مدافعینو نا رسېدونکی باله، او له روښانې سره یې واده وکړ، د باختري اشراف اکسیارتس لور — د باختر روښانه، چې په فارسي کې «روشنک» بلل کېږي، «ځلېدونکې». بیا یې له هندوکش څخه جنوب ته د هند پر لور مخه کړه. د باختر درس له هغې سترواکۍ سره پاتې شو چې شا ته یې پرېښوده: ولایت په یوه موسم کې نیول کېدای شو، خو ساتل یې کلونه، ګارنیزونونه، مستعمرې — او یو واده غوښتل.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Alexander crossed the Hindu Kush into Bactria in spring 329 BC, pursuing the usurper Bessus.',
          fa: 'اسکندر در بهار ۳۲۹ پیش از میلاد از هندوکش به باختر گذشت، در پی بسوس غاصب.',
          ps: 'سکندر له میلاد مخکې د ۳۲۹ کال په پسرلي کې له هندوکش څخه باختر ته تېر شو، د غاصب بسوس په تعقیب.',
        },
        source: 'University of Warwick — Alexander the Great: chronology',
      },
      {
        text: {
          en: 'Spitamenes, leader of the Bactrian-Sogdian revolt, was killed by the Massagetae late in 328 BC.',
          fa: 'سپیتامنس، رهبر شورش باختر و سغد، در پایان ۳۲۸ پیش از میلاد به دست ماساگت‌ها کشته شد.',
          ps: 'سپیتامنس، د باختر او سغد د پاڅون مشر، له میلاد مخکې د ۳۲۸ کال په پای کې د ماساګیتو په لاس ووژل شو.',
        },
        source: 'University of Warwick — Alexander the Great: chronology',
      },
      {
        text: {
          en: 'In 327 BC Alexander stormed the Sogdian Rock and married Roxana, daughter of the Bactrian noble Oxyartes.',
          fa: 'در ۳۲۷ پیش از میلاد اسکندر صخرهٔ سغدی را گرفت و با روشنک، دختر اکسیارتس اشراف باختری، ازدواج کرد.',
          ps: 'له میلاد مخکې په ۳۲۷ کې سکندر سغدي ګټ ونیوه او له روښانې سره یې واده وکړ، د باختري اشراف اکسیارتس لور.',
        },
        source: 'University of Warwick — Alexander the Great: chronology',
      },
    ],
    sources: [
      { label: 'University of Warwick — Alexander the Great: chronology of the Bactrian campaign' },
      { label: 'Lexicon of Argead Macedonia — Alexander’s Bactrian war' },
    ],
    credits: ['The Metropolitan Museum of Art, CC0, via Wikimedia Commons'],
    related: ['ai-khanoum', 'the-greco-bactrian-kingdom', 'ancient-balkh'],
  },
  {
    slug: 'the-greco-bactrian-kingdom',
    sections: [
      {
        heading: { en: 'After Alexander', fa: 'پس از اسکندر', ps: 'له سکندر وروسته' },
        body: [
          {
            en: 'Alexander died in 323 BC, and his eastern provinces passed, after the wars of his successors, to the Seleucid kings of Syria. For a generation Bactria was the far end of someone else’s empire — rich, distant, and garrisoned by Greeks who were becoming Bactrians.',
            fa: 'اسکندر در ۳۲۳ پیش از میلاد مرد و ولایت‌های شرقی‌اش، پس از جنگ‌های جانشینانش، به شاهان سلوکی سوریه رسید. نسلی تمام، باختر دورترین سر امپراتوری دیگری بود — ثروتمند، دور و در دست یونانیانی که کم‌کم باختری می‌شدند.',
            ps: 'سکندر له میلاد مخکې په ۳۲۳ کې مړ شو او ختیځ ولایتونه یې، د ځایناستو له جګړو وروسته، د سوریې سلوکي پاچاهانو ته ورسېدل. یو نسل ټول، باختر د بل چا د سترواکۍ لرې پای و — شتمن، لرې او د یونانیانو په لاس کې چې ورو ورو باختریان کېدل.',
          },
        ],
      },
      {
        heading: { en: 'The bargain of c. 304 BC', fa: 'معاملهٔ حدود ۳۰۴ پیش از میلاد', ps: 'د شاوخوا ۳۰۴ له میلاد مخکې معامله' },
        body: [
          {
            en: 'About 304 BC Seleucus I marched east to recover India and met Chandragupta, founder of the Mauryan empire. The settlement redrew the map: the lands south of the Hindu Kush were ceded to the Mauryas, in exchange for war elephants. Bactria, north of the mountains, stayed Greek — and its frontier with India became a border between two worlds that traded as much as they fought.',
            fa: 'حدود ۳۰۴ پیش از میلاد سلوکوس یکم به شرق لشکر کشید تا هند را بازگیرد و با چاندراگوپتا، بنیان‌گذار امپراتوری موریا، روبه‌رو شد. توافق نقشه را از نو کشید: سرزمین‌های جنوب هندوکش به موریاها واگذار شد، در برابر فیل‌های جنگی. باختر، شمال کوه‌ها، یونانی ماند — و مرزش با هند مرزی شد میان دو جهان که همان‌قدر تجارت می‌کردند که می‌جنگیدند.',
            ps: 'شاوخوا ۳۰۴ له میلاد مخکې سلوکوس لومړي ختیځ ته لښکر کش کړ چې هند بېرته ونیسي او له چاندراګوپتا، د موریا سترواکۍ بنسټګر، سره مخامخ شو. جوړجاړي نقشه له سره کښله: د هندوکش جنوب خاورې موریاوو ته وسپارل شوې، د جنګي فیلانو په بدل کې. باختر، د غرونو شمال، یوناني پاتې شو — او له هند سره یې پوله د دوو نړیو ترمنځ پوله شوه چې هومره سوداګري یې کوله څومره چې جګړه.',
          },
        ],
      },
      {
        heading: { en: 'Diodotus, about 250 BC', fa: 'دیودوتوس، حدود ۲۵۰ پیش از میلاد', ps: 'دیودوتوس، شاوخوا ۲۵۰ له میلاد مخکې' },
        body: [
          {
            en: 'About 250 BC the Seleucid satrap Diodotus stopped obeying Syria and made Bactria a kingdom of its own. “About” is doing real work in that sentence: scholars argue the break between roughly 255 and 246 BC, and the coins — our best witnesses — do not carry dates. What is certain is the fact: from Diodotus onward, Bactria minted its own kings.',
            fa: 'حدود ۲۵۰ پیش از میلاد دیودوتوس، ساتراپ سلوکی، از سوریه فرمان نبرد و باختر را پادشاهی‌ای از آن خود کرد. «حدود» در این جمله کار واقعی می‌کند: پژوهشگران گسست را میان تقریباً ۲۵۵ و ۲۴۶ پیش از میلاد بحث می‌کنند و سکه‌ها — بهترین شاهدان ما — تاریخ ندارند. آنچه قطعی است واقعیت است: از دیودوتوس به بعد، باختر شاهان خودش را ضرب می‌کرد.',
            ps: 'شاوخوا ۲۵۰ له میلاد مخکې سلوکي ساتراپ دیودوتوس له سوریې څخه امر وانه خیست او باختر یې خپله پاچاهي کړه. «شاوخوا» په دې جمله کې رښتینی کار کوي: څېړونکي جلا کېدنه د شاوخوا ۲۵۵ او ۲۴۶ له میلاد مخکې ترمنځ بحث کوي او سکې — زموږ غوره شاهدان — نېټې نه لري. هغه چې ډاډمن دی واقعیت دی: له دیودوتوس څخه وروسته، باختر خپل پاچاهان وهل.',
          },
        ],
      },
      {
        heading: { en: 'A kingdom rebuilt from coins', fa: 'پادشاهی‌ای بازساخته از سکه‌ها', ps: 'له سکو بېرته جوړه شوې پاچاهي' },
        body: [
          {
            en: 'The Greco-Bactrian kingdom left almost no chronicles — Justin, Strabo and Polybius mention it in fragments — so its history is rebuilt from two witnesses: its coins, portraiture of the first rank, and the stones of Ai-Khanoum, the Greek city on the Oxus excavated in the 20th century. Justin called Bactria the land of “a thousand cities”; that is his rhetoric, quoted here as his, but the coin cabinets suggest he was exaggerating a real wealth. The cabinets’ most famous portrait is Eucratides I, the conqueror-king of the 2nd century BC, whose great gold 20-stater — the largest gold coin struck in antiquity — carries his helmeted head: it is this page’s picture.',
            fa: 'پادشاهی یونانی‌باختری تقریباً هیچ سالنامه‌ای نگذاشت — ژوستین، استرابو و پولیبیوس در پاره‌هایی از آن یاد می‌کنند — پس تاریخش از دو شاهد بازساخته می‌شود: سکه‌هایش، پرتره‌سازی درجهٔ یک، و سنگ‌های آی‌خانم، شهر یونانی بر آمو که در سدهٔ بیستم کاوش شد. ژوستین باختر را سرزمین «هزار شهر» خواند؛ این بلاغت اوست و اینجا چون سخن او نقل می‌شود، اما گنجینه‌های سکه نشان می‌دهند که ثروتی واقعی را بزرگ می‌کرد. نام‌آورترین پرترهٔ گنجینه‌ها از آن اوکراتیدس یکم است، شاه فاتح سدهٔ دوم پیش از میلاد، که سکهٔ بزرگ بیست‌استاتری طلایش — بزرگ‌ترین سکهٔ طلای ضرب‌شده در جهان باستان — سر خوددار او را دارد: همان عکس این صفحه.',
            ps: 'یوناني  باختري پاچاهۍ نږدې هېڅ کال لیک نه پرېښود — ژوستین، سټرابو او پولیبیوس په ټوټو کې ترې یادونه کوي — نو تاریخ یې له دوو شاهدانو بېرته جوړېږي: سکې یې، لومړۍ درجې انځورګري، او د آی خانم ډبرې، پر آمو یوناني ښار چې په شلمه پېړۍ کې وکېندل شو. ژوستین باختر د «زر ښارونو» خاوره وبلله؛ دا د هغه بلاغت دی او دلته د هغه په توګه رانقلېږي، خو د سکو زېرمه ښيي چې رښتینې شتمني یې لویه بلله. د زېرمې تر ټولو مشهور انځور د ایوکراتیدس لومړي دی، له میلاد مخکې د دویمې پېړۍ فاتح پاچا، چې لویه شل ستاتري سرو زرو سکه یې — په لرغونې نړۍ کې وهل شوې تر ټولو لویه د سرو زرو سکه — خود لرونکی سر لري: هماغه د دې پاڼې عکس.',
          },
        ],
      },
      {
        heading: { en: 'The siege of Bactra', fa: 'محاصرهٔ باختر', ps: 'د باختر محاصره' },
        body: [
          {
            en: 'The kingdom proved itself in 208–206 BC, when the Seleucid king Antiochus III marched east to take it back and besieged King Euthydemus in Bactra — Balkh. The city held. The war ended in treaty: Antiochus recognised Euthydemus as king, sealed it with a marriage alliance, and went home with elephants. Bactria kept its crown because Bactra kept its walls.',
            fa: 'پادشاهی در ۲۰۸–۲۰۶ پیش از میلاد خودش را ثابت کرد، وقتی شاه سلوکی آنتیوخوس سوم به شرق آمد تا بازش گیرد و شاه اوتیدموس را در باختر — بلخ — محاصره کرد. شهر ایستاد. جنگ با پیمان پایان یافت: آنتیوخوس اوتیدموس را شاه شناخت، با پیوند ازدواج مهرش کرد و با فیل‌ها به خانه برگشت. باختر تاجش را نگه داشت چون باختر دیوارهایش را نگه داشت.',
            ps: 'پاچاهۍ ځان په ۲۰۸–۲۰۶ له میلاد مخکې ثابت کړ، کله چې سلوکي پاچا انټیوخوس درېیم ختیځ ته راغی چې بېرته یې ونیسي او پاچا ایوتیدیموس یې په باختر — بلخ — کې محاصره کړ. ښار ودرېد. جګړه په تړون پای ته ورسېده: انټیوخوس ایوتیدیموس پاچا ومانه، د واده په تړون یې مهر کړ او له فیلانو سره کور ته ستون شو. باختر خپل تاج وساته ځکه باختر خپل دېوالونه وساتل.',
          },
        ],
      },
      {
        heading: { en: 'South, then the steppe', fa: 'به جنوب، سپس استپ', ps: 'جنوب ته، بیا سټیپ' },
        body: [
          {
            en: 'About 180 BC Greco-Bactrian power crossed the Hindu Kush into India, seeding the Indo-Greek kingdoms whose bilingual coins would circulate for generations. But the homeland thinned: about 135 BC the Yuezhi, moving down from the steppe, took Bactria. The Greek kingdom of Bactria ended — its cities, its coinage and its art passing into the hands of the Kushans who followed.',
            fa: 'حدود ۱۸۰ پیش از میلاد قدرت یونانی‌باختری از هندوکش به هند گذشت و پادشاهی‌های هندویونانی را کاشت که سکه‌های دوزبانه‌شان نسل‌ها گردش کرد. اما زادگاه تهی شد: حدود ۱۳۵ پیش از میلاد یوئه‌ژی‌ها، فرودآمده از استپ، باختر را گرفتند. پادشاهی یونانی باختر پایان یافت — شهرها، سکه‌ضرب و هنرش به دست کوشانیانی افتاد که پس از آن آمدند.',
            ps: 'شاوخوا ۱۸۰ له میلاد مخکې یوناني  باختري ځواک له هندوکش څخه هند ته تېر شو او هندو یوناني پاچاهۍ یې وکړلې چې دوه ژبې سکې یې نسلونه وګرځېدې. خو ټاټوبی تش شو: شاوخوا ۱۳۵ له میلاد مخکې یوئه ژي، له سټیپ څخه راکوز شوي، باختر ونیوه. د باختر یوناني پاچاهي پای ته ورسېده — ښارونه، سکې وهل او هنر یې د کوشانیانو لاس ته ورغلل چې پسې راغلل.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Diodotus made Bactria independent of the Seleucids about 250 BC; scholars argue for dates between about 255 and 246 BC.',
          fa: 'دیودوتوس باختر را حدود ۲۵۰ پیش از میلاد از سلوکیان مستقل کرد؛ پژوهشگران تاریخ‌هایی میان حدود ۲۵۵ و ۲۴۶ پیش از میلاد را بحث می‌کنند.',
          ps: 'دیودوتوس باختر شاوخوا ۲۵۰ له میلاد مخکې له سلوکیانو خپلواک کړ؛ څېړونکي د شاوخوا ۲۵۵ او ۲۴۶ له میلاد مخکې ترمنځ نېټې بحث کوي.',
        },
        source: 'Encyclopaedia Britannica — Bactria',
      },
      {
        text: {
          en: 'Antiochus III besieged Euthydemus in Bactra in 208–206 BC and ended the war by treaty, recognising the Greco-Bactrian kingdom.',
          fa: 'آنتیوخوس سوم در ۲۰۸–۲۰۶ پیش از میلاد اوتیدموس را در باختر محاصره کرد و جنگ را با پیمان پایان داد و پادشاهی یونانی‌باختری را به رسمیت شناخت.',
          ps: 'انټیوخوس درېیم په ۲۰۸–۲۰۶ له میلاد مخکې ایوتیدیموس په باختر کې محاصره کړ او جګړه یې په تړون پای ته ورسوله او یوناني  باختري پاچاهي یې په رسمیت وپېژندله.',
        },
        source: 'Polybius, via Encyclopaedia Britannica — Bactria',
      },
      {
        text: {
          en: 'Bactria fell to the Yuezhi about 135 BC, ending the Greco-Bactrian kingdom.',
          fa: 'باختر حدود ۱۳۵ پیش از میلاد به دست یوئه‌ژی‌ها افتاد و پادشاهی یونانی‌باختری پایان یافت.',
          ps: 'باختر شاوخوا ۱۳۵ له میلاد مخکې د یوئه ژي لاس ته ورغی او یوناني  باختري پاچاهي پای ته ورسېده.',
        },
        source: 'Encyclopaedia Iranica — BALḴ vi',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Bactria; the Greco-Bactrian kingdom' },
      { label: 'Encyclopaedia Iranica — BALḴ vi' },
    ],
    credits: ['Bibliothèque nationale de France, Public domain, via Wikimedia Commons'],
    related: ['ai-khanoum', 'alexanders-bactrian-war', 'kanishka'],
  },
  {
    slug: 'the-hephthalites',
    sections: [
      {
        heading: { en: 'A new wave from the steppe', fa: 'موجی نو از استپ', ps: 'له سټیپ څخه نوې څپه' },
        body: [
          {
            en: 'In the 5th century AD — Britannica rounds the arrival to the year 400, and this page keeps the century, not the year — Hunnic peoples pressed south into Tokharistan, the land south of the Oxus. Among them rose the Hephthalites, called White Huns in some sources, who built the region’s next empire on the ruins of Kushan and Sasanian power.',
            fa: 'در سدهٔ پنجم میلادی — بریتانیکا آمدنشان را به سال ۴۰۰ گرد می‌کند و این صفحه سده را نگه می‌دارد، نه سال را — مردمان هونی به سوی جنوب به تخارستان، سرزمین جنوب آمو، فشار آوردند. در میانشان هپتالیان برخاستند، که در برخی منابع هون‌های سفید خوانده می‌شوند، و امپراتوری بعدی منطقه را بر ویرانه‌های قدرت کوشانی و ساسانی ساختند.',
            ps: 'په پنځمه میلادي پېړۍ کې — بریتانیکا یې راتګ ۴۰۰ کال ته راګردوي او دا پاڼه پېړۍ ساتي، نه کال — هوني ولسونو جنوب ته تخارستان ته، د آمو جنوب خاورې ته، فشار راوړ. په منځ کې یې هپتالیان راپورته شول، چې په ځینو سرچینو کې سپین هون بلل کېږي، او د کوشاني او ساساني ځواک پر کنډوالو یې د سیمې بله سترواکي جوړه کړه.',
          },
        ],
      },
      {
        heading: { en: 'Known by their coins', fa: 'شناخته‌شده با سکه‌هایشان', ps: 'په خپلو سکو پېژندل شوي' },
        body: [
          {
            en: 'The Hephthalites left no chronicle of their own, so their history is read from metal. Encyclopaedia Iranica’s verdict is bracing: knowledge of these groups’ coinage is “still vague”, and numismatic research into it “controversial” — yet the coins themselves, Sasanian silver drachms countermarked and then imitated with local rulers’ portraits, are among the most reliable primary sources the period has.',
            fa: 'هپتالیان هیچ سالنامه‌ای از خود نگذاشتند، پس تاریخشان از فلز خوانده می‌شود. داوری دانشنامهٔ ایرانیکا تکان‌دهنده است: دانش ما از سکه‌شناسی این گروه‌ها «هنوز مبهم» است و پژوهش سکه‌شناختی در آن «جنجالی» — اما خود سکه‌ها، درهم‌های نقرهٔ ساسانی که مهر خوردند و سپس با پرتره‌های فرمانروایان محلی تقلید شدند، از مطمئن‌ترین منابع دست اول این دوره‌اند.',
            ps: 'هپتالیانو خپل هېڅ کال لیک پرې نه ښود، نو تاریخ یې له فلز څخه لوستل کېږي. د ایرانیکا پوهنغونډ پرېکړه ټکان ورکوونکې ده: د دې ډلو د سکو په اړه زموږ پوهه «لا هم مبهمه» ده او سکې پېژندنې څېړنه پکې «جنجالي» — خو خپلې سکې، ساساني سپین درهمونه چې مهر شول او بیا د سیمه‌ییزو واکمنانو په انځورونو تقلید شول، د دې دورې له تر ټولو باوري لومړنیو سرچینو څخه دي.',
          },
        ],
        image: {
          src: worldMedia('the-hephthalites/s1.webp'),
          credit: P('CNG Coins', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Hephthalite_wearing_the_crown_of_Peroz_I_Late_5th_century_CE.jpg'),
          caption: {
            en: 'A Hephthalite ruler on a coin of the late 5th century, wearing the crown of the Sasanian king Peroz I — imitation as a claim to power.',
            fa: 'فرمانروایی هپتالی بر سکه‌ای از اواخر سدهٔ پنجم، با تاج پیروز یکم شاه ساسانی — تقلید چون ادعای قدرت.',
            ps: 'یو هپتالي واکمن د پنځمې پېړۍ د وروستیو پر سکه، د ساساني پاچا پیروز لومړي په تاج — تقلید د ځواک د ادعا په توګه.',
          },
        },
      },
      {
        heading: { en: 'Four waves, not one', fa: 'چهار موج، نه یکی', ps: 'څلور څپې، نه یوه' },
        body: [
          {
            en: 'Even the name needs care. Following Robert Göbl’s framework, specialists divide the Hunnic centuries into four groups — Kidarites, Alchons, Nezak and Hephthalites — successive waves with different coinages and capitals. Iranica presents the framework as the best working model, not a settled map: four waves, not one “Hun invasion”.',
            fa: 'حتی نامش دقت می‌خواهد. پیرو چارچوب روبرت گوبل، متخصصان سده‌های هونی را به چهار گروه بخش می‌کنند — کیداریان، آلخون‌ها، نیزک‌ها و هپتالیان — موج‌های پی‌درپی با سکه‌ضرب‌ها و پایتخت‌های جدا. ایرانیکا این چارچوب را بهترین الگوی کاری می‌داند، نه نقشه‌ای قطعی: چهار موج، نه یک «هجوم هون».',
            ps: 'حتی نوم یې پاملرنه غواړي. د روبرت ګوبل د چوکاټ په پیروۍ، متخصصان هوني پېړۍ په څلورو ډلو وېشي — کیداریان، آلخونان، نیزکان او هپتالیان — پرله پسې څپې په جلا سکو او پلازمېنو سره. ایرانیکا دا چوکاټ غوره کاري بېلګه بولي، نه قطعي نقشه: څلور څپې، نه یو «هوني برید».',
          },
        ],
      },
      {
        heading: { en: 'The power in Tokharistan', fa: 'قدرت در تخارستان', ps: 'په تخارستان کې ځواک' },
        body: [
          {
            en: 'From Tokharistan the Hephthalites became the power Persia feared: Sasanian armies were beaten, tribute flowed east, and King Peroz I died on campaign against them in 484. For two generations the empire of the steppe horsemen, not the empire of the shahs, decided the fate of the Oxus lands — and Balkh changed hands inside their wars.',
            fa: 'از تخارستان هپتالیان قدرتی شدند که پارس از آن می‌ترسید: سپاه‌های ساسانی شکست خوردند، خراج به سوی شرق روان شد و پیروز یکم در ۴۸۴ در لشکرکشی بر ضد آنان مرد. دو نسل، امپراتوری سواران استپ — نه امپراتوری شاهان — سرنوشت سرزمین‌های آمو را رقم زد و بلخ در جنگ‌هایشان دست‌به‌دست شد.',
            ps: 'له تخارستان څخه هپتالیان هغه ځواک شول چې پارس ترې وېرېده: ساساني پوځونه مات شول، خراج ختیځ ته روان شو او پیروز لومړی په ۴۸۴ کې د دوی پر ضد په لښکر کشۍ کې مړ شو. دوه نسلونه، د سټیپ د سوارانو سترواکۍ — نه د شاهانو سترواکۍ — د آمو د خاورو برخلیک وټاکه او بلخ یې په جګړو کې لاس په لاس شو.',
          },
        ],
      },
      {
        heading: { en: '565', fa: '۵۶۵', ps: '۵۶۵' },
        body: [
          {
            en: 'In 565 the two flanking empires combined — Sasanian Persia from the west and the Western Turks from the steppe — and destroyed the Hephthalite empire between them, dividing its lands along the Oxus. Hephthalite principalities lingered on in the hills, and pilgrims still crossed a Tokharistan of small kings; but the great power was gone, remembered longest in the coins it left in everyone’s purses.',
            fa: 'در ۵۶۵ دو امپراتوری کناری با هم شدند — پارس ساسانی از غرب و ترکان غربی از استپ — و امپراتوری هپتالی را میان خود نابود کردند و سرزمینش را در امتداد آمو بخش کردند. شاهزاده‌نشین‌های هپتالی در تپه‌ها ماندند و زائران هنوز از تخارستان شاهان خورد می‌گذشتند؛ اما قدرت بزرگ رفته بود، و درازترین یادش در سکه‌هایی ماند که در کیسهٔ همه گذاشته بود.',
            ps: 'په ۵۶۵ کې دواړو خواوو سترواکۍ سره یو شوې — له لوېدیځ څخه ساساني پارس او له سټیپ څخه لوېدیځ ترکان — او هپتالي سترواکي یې په منځ کې ویجاړه کړه او خاورې یې د آمو په اوږدو ووېشلې. هپتالي شهزاده نشینونه په غونډیو کې پاتې شول او زیارت کوونکي لا هم د کوچنیو پاچاهانو له تخارستان څخه تېرېدل؛ خو لوی ځواک تللی و، او تر ټولو اوږد یاد یې په هغو سکو کې پاتې شو چې د ټولو په جیبونو کې یې ایښې وې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Hephthalite empire was destroyed in 565 by a coalition of Sasanian Persia and the Western Turks.',
          fa: 'امپراتوری هپتالی در ۵۶۵ به دست ائتلاف پارس ساسانی و ترکان غربی نابود شد.',
          ps: 'هپتالي سترواکي په ۵۶۵ کې د ساساني پارس او لوېدیځو ترکانو په ایتلاف ویجاړه شوه.',
        },
        source: 'Encyclopaedia Britannica — Hephthalites',
      },
      {
        text: {
          en: 'Encyclopaedia Iranica calls knowledge of the Hunnic groups’ coinage “still vague” and the research “controversial”; the coins are among the period’s most reliable primary sources.',
          fa: 'دانشنامهٔ ایرانیکا دانش سکه‌شناسی گروه‌های هونی را «هنوز مبهم» و پژوهش آن را «جنجالی» می‌خواند؛ سکه‌ها از مطمئن‌ترین منابع دست اول دوره‌اند.',
          ps: 'ایرانیکا پوهنغونډ د هوني ډلو د سکو پوهه «لا هم مبهمه» او څېړنه یې «جنجالي» بولي؛ سکې د دورې له تر ټولو باوري لومړنیو سرچینو څخه دي.',
        },
        source: 'Encyclopaedia Iranica — Hunnic Coinage',
      },
      {
        text: {
          en: 'The four-group framework — Kidarites, Alchons, Nezak and Hephthalites — is a scholarly working model, not a settled map.',
          fa: 'چارچوب چهارگروهی — کیداریان، آلخون‌ها، نیزک‌ها و هپتالیان — الگویی کاری از پژوهشگران است، نه نقشه‌ای قطعی.',
          ps: 'څلور ډلې چوکاټ — کیداریان، آلخونان، نیزکان او هپتالیان — د څېړونکو کاري بېلګه ده، نه قطعي نقشه.',
        },
        source: 'Encyclopaedia Iranica — Hunnic Coinage',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Hephthalites' },
      { label: 'Encyclopaedia Iranica — Hunnic Coinage in Central and South Asia' },
    ],
    credits: ['Gary Todd, CC0, via Wikimedia Commons', 'CNG Coins, CC BY-SA 3.0, via Wikimedia Commons'],
    related: ['the-arab-arrival', 'bamiyan', 'kanishka'],
  },
  {
    slug: 'the-arab-arrival',
    sections: [
      {
        heading: { en: 'Before the Arabs', fa: 'پیش از عرب‌ها', ps: 'له عربانو مخکې' },
        body: [
          {
            en: 'When the first Arab armies reached the Oxus in the 7th century, they did not enter an empty land or a single kingdom. Arezou Azad’s history of Balkh stresses how light the Sasanian footprint east of Merv had been: Tokharistan was a patchwork of local kings, Hephthalite princes and Turk shahs, each valley ready to bargain, resist or submit on its own terms.',
            fa: 'وقتی نخستین سپاه‌های عرب در سدهٔ هفتم به آمو رسیدند، به سرزمینی خالی یا پادشاهی‌ای واحد درنیامدند. تاریخ بلخ آرزو آزاد تأکید می‌کند که ردپای ساسانیان در شرق مرو چه سبک بود: تخارستان تکه‌تکه‌ای از شاهان محلی، شاهزادگان هپتالی و شاهان ترک بود، هر دره آمادهٔ چانه‌زنی، مقاومت یا تسلیم بر شرایط خودش.',
            ps: 'کله چې لومړیو عرب پوځونو په اوومه پېړۍ کې آمو ته ورسېدل، تشې خاورې یا واحدې پاچاهۍ ته نه ننوتل. د بلخ تاریخ لیکواله آرزو آزاد ټینګار کوي چې د مرو ختیځ ته ساساني پله څومره سپکه وه: تخارستان د سیمه‌ییزو پاچاهانو، هپتالي شهزادګانو او ترک شاهانو ټوټه ټوټه و، هره دره په خپلو شرطونو چمتو وه چې معامله، مقاومت یا تسلیمي وکړي.',
          },
        ],
      },
      {
        heading: { en: 'The long approach', fa: 'نزدیک‌شدن دراز', ps: 'اوږد نږدې کېدل' },
        body: [
          {
            en: 'The 7th century brought raids, tribute agreements and garrisons that came and went: cities taken, lost to revolt, and taken again. Conquest here was not an event but a rhythm — an army’s arrival, a treaty, a rebellion when the army left. Only under the Umayyads did the rhythm become a system.',
            fa: 'سدهٔ هفتم یورش‌ها، پیمان‌های خراج و پادگان‌هایی آورد که می‌آمدند و می‌رفتند: شهرها گرفته می‌شدند، به شورش از دست می‌رفتند و باز گرفته می‌شدند. فتح اینجا رویداد نبود، آهنگ بود — آمدن سپاه، پیمانی، شورشی وقتی سپاه می‌رفت. تنها زیر امویان بود که آهنگ نظام شد.',
            ps: 'اوومې پېړۍ بریدونه، د خراج تړونونه او ګارنیزونونه راوړل چې راتلل او تلل: ښارونه نیول کېدل، په پاڅون له لاسه وتل او بیا نیول کېدل. فتح دلته پېښه نه وه، یو تال و — د پوځ راتګ، یو تړون، پاڅون کله چې پوځ ولاړ. یوازې تر امویانو لاندې تال نظام شو.',
          },
        ],
      },
      {
        heading: { en: 'Qutayba', fa: 'قتیبه', ps: 'قتیبه' },
        body: [
          {
            en: 'The system had a name: Qutayba ibn Muslim, governor of Khorasan from 704, who campaigned, says Britannica, with an army of some 50,000. His decade redrew the map — Bukhara between 706 and 709, Samarkand in 710–712, Ferghana by 715. Even Balkh’s date is fought over: Britannica has Qutayba recovering the city in 705, while Azad dates its final conquest to 708–9. Both are printed here, because the sources, not this page, disagree.',
            fa: 'نظام نامی داشت: قتیبه بن مسلم، والی خراسان از ۷۰۴، که بریتانیکا می‌گوید با سپاهی نزدیک ۵۰٬۰۰۰ لشکر کشید. دههٔ او نقشه را از نو کشید — بخارا میان ۷۰۶ و ۷۰۹، سمرقند در ۷۱۰–۷۱۲، فرغانه تا ۷۱۵. حتی تاریخ بلخ محل دعواست: بریتانیکا بازپس‌گیری شهر را ۷۰۵ می‌داند، آزاد فتح نهایی‌اش را ۷۰۸–۹ می‌نهد. هر دو اینجا چاپ شده‌اند، زیرا منابع با هم اختلاف دارند، نه این صفحه.',
            ps: 'نظام یو نوم درلود: قتیبه بن مسلم، له ۷۰۴ څخه د خراسان والي، چې بریتانیکا وايي په شاوخوا ۵۰٬۰۰۰ پوځ یې لښکر کشي کوله. د هغه لسیزې نقشه له سره کښله — بخارا د ۷۰۶ او ۷۰۹ ترمنځ، سمرقند په ۷۱۰–۷۱۲ کې، فرغانه تر ۷۱۵ پورې. حتی د بلخ نېټه جنجالي ده: بریتانیکا د ښار بېرته نیول ۷۰۵ بولي، خو آزاد یې وروستی فتح ۷۰۸–۹ ښيي. دواړه دلته چاپ شوي، ځکه سرچینې سره اختلاف لري، نه دا پاڼه.',
          },
        ],
      },
      {
        heading: { en: 'Resistance', fa: 'مقاومت', ps: 'مقاومت' },
        body: [
          {
            en: 'The land did not simply receive him. In Tokharistan the prince Nizak Tarkhan raised revolt after revolt, and Balkh’s own loyalties were divided — the city’s great shrine of Naw Bahar was headed by the barmak, a hereditary chief whose family, the Barmakids, would later run the Abbasid empire’s administration from Baghdad. Conquered Balkh, within two generations, was helping to govern its conquerors.',
            fa: 'سرزمین او را به سادگی نپذیرفت. در تخارستان شاهزاده نیزک ترخان شورش پس از شورش برانگیخت و وفاداری‌های خود بلخ دوپاره بود — زیارتگاه بزرگ شهر، نوبهار، را برمک اداره می‌کرد، سرداری موروثی که خاندانش، برمکیان، بعدها ادارهٔ امپراتوری عباسی را از بغداد به دست گرفتند. بلخ فتح‌شده، در دو نسل، به حکومت بر فاتحانش یاری می‌رساند.',
            ps: 'خاورې هغه په اسانه ونه مانه. په تخارستان کې شهزاده نیزک ترخان پاڅون پسې پاڅون راپورته کړ او د بلخ خپلې وفادارۍ وېشل شوې وې — د ښار لوی زیارت، نوبهار، برمک اداره کاوه، هغه میراثي مشر چې کورنۍ یې، برمکیانو، وروسته له بغداد څخه د عباسي سترواکۍ اداره په لاس کې واخیسته. فتح شوی بلخ، په دوو نسلونو کې، د خپلو فاتحانو په حکومت کې مرسته کوله.',
          },
        ],
      },
      {
        heading: { en: 'The in-between money', fa: 'پول میان‌راه', ps: 'منځنۍ پیسې' },
        body: [
          {
            en: 'For a century the money itself was bilingual: Arab-Sasanian dirhams, silver coins that kept the Sasanian king’s portrait and fire altar on one side and added Arabic words — “in the name of God” — in the margin. Struck in the name of commanders like al-Hajjaj ibn Yusuf, Qutayba’s own superior in the east, they are the conquest’s honest portrait: Persian silver, Arabic script, neither yet fully the other.',
            fa: 'یک سده خود پول دوزبانه بود: درهم‌های عرب‌ساسانی، سکه‌های نقره‌ای که پرترهٔ شاه ساسانی و آتشدان را بر یک رو نگه داشتند و واژه‌های عربی — «بسم الله» — را در حاشیه افزودند. ضرب‌شده به نام فرماندهانی چون حجاج بن یوسف، بالادست خود قتیبه در شرق، آن‌ها پرترهٔ صادقانهٔ فتح‌اند: نقرهٔ پارسی، خط عربی، هیچ‌یک هنوز کاملاً دیگری نشده.',
            ps: 'یوه پېړۍ خپلې پیسې دوه ژبې وې: عرب  ساساني درهمونه، سپینې سکې چې د ساساني پاچا انځور او اورتون یې پر یوه مخ وساتل او عربي ټکي — «بسم الله» — یې په څنډه کې ورزیات کړل. د حجاج بن یوسف په څېر قومندانانو په نوم وهل شوې، د قتیبه خپل پورته مشر په ختیځ کې، هغه د فتح رښتینی انځور دی: فارسي سپین زر، عربي لیک، هېڅ یو لا په بشپړ ډول بل نه دی شوی.',
          },
        ],
        image: {
          src: worldMedia('the-arab-arrival/s2.webp'),
          credit: P('Cplakidas', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Arab-Sasanian_Dirham_in_the_name_of_al-Hajjaj_ibn_Yusuf.jpg'),
          caption: {
            en: 'An Arab-Sasanian dirham in the name of al-Hajjaj ibn Yusuf: a Sasanian king’s portrait, an Arabic margin — the conquest’s in-between money.',
            fa: 'درهمی عرب‌ساسانی به نام حجاج بن یوسف: پرترهٔ شاه ساسانی، حاشیه‌ای عربی — پول میان‌راه فتح.',
            ps: 'د حجاج بن یوسف په نوم یو عرب  ساساني درهم: د ساساني پاچا انځور، عربي څنډه — د فتح منځنۍ پیسې.',
          },
        },
      },
      {
        heading: { en: 'Not conversion by the sword', fa: 'نه اسلام‌آوری با شمشیر', ps: 'نه په توره اسلام کېدنه' },
        body: [
          {
            en: 'Armies took cities in a decade; the faith took centuries. Azad calls Islamisation “a centuries-long process of acculturation” — of intermarriage, patronage, Sufi networks and slowly shifting law — and the region was not completely Islamised until the 10th–12th centuries, under the Ghaznavids and Ghurids. Yet by the 9th century Balkh was already honoured as the Dome of Islam, and its Noh Gonbad mosque — the Nine Domes — raised carved stucco of a refinement Iraq itself envied.',
            fa: 'سپاهیان شهرها را در یک دهه گرفتند؛ دین سده‌ها برد. آزاد اسلام‌آوری را «فرایندی چندسده‌ای از فرهنگ‌پذیری» می‌خواند — از ازدواج‌های درهم، حمایت، شبکه‌های صوفی و حقوقی که آهسته دگرگون می‌شد — و منطقه تا سده‌های دهم تا دوازدهم، زیر غزنویان و غوریان، به تمامی اسلام نیاورد. اما تا سدهٔ نهم بلخ از همان زمان «قبةالاسلام» گرامی داشته می‌شد و مسجد نه‌گنبدش گچ‌بری‌ای برافراشت با ظرافتی که خود عراق به آن رشک می‌برد.',
            ps: 'پوځونو ښارونه په یوه لسیزه کې ونیول؛ دین پېړۍ واخیستې. آزاد اسلام کېدنه «د کلتور منلو څو پېړۍ اوږد بهیر» بولي — له ګډو ودونو، ملاتړ، صوفي شبکو او ورو بدلېدونکي قانون څخه — او سیمه تر لسمې  دولسمې پېړۍ پورې، تر غزنویانو او غوریانو لاندې، په بشپړ ډول اسلامي نه شوه. خو تر نهمې پېړۍ پورې بلخ لا له مخکې «قبهالاسلام» بلل کېده او د نه ګنبد جومات یې داسې ګچ بري پورته کړه چې پخپله عراق پرې کینه کوله.',
          },
        ],
        image: {
          src: worldMedia('the-arab-arrival/s1.webp'),
          credit: P('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:No_gunbad_Balkh_Mazar-e_Sharif_Afghanistan.jpg'),
          caption: {
            en: 'Carved stucco inside the Noh Gonbad mosque at Balkh, photographed during its restoration — 9th-century craft under a protective shelter.',
            fa: 'گچ‌بری درون مسجد نه‌گنبد بلخ، عکاسی‌شده هنگام مرمتش — هنر سدهٔ نهم زیر سرپناهی حفاظتی.',
            ps: 'د بلخ د نهه ګنبدونو جومات دننه تراشل شوی ګچ، د بیارغونې پر مهال اخیستل شوی — د نهمې پېړۍ هنر تر حفاظتي چت لاندې.',
          },
        },
      },
      {
        heading: { en: 'Two legal worlds', fa: 'دو جهان حقوقی', ps: 'دوه قانوني نړۍ' },
        body: [
          {
            en: 'The slowest evidence is paperwork. From the Rob valley in the Hindu Kush foothills survives an archive of some 250 legal documents — in Bactrian, written in Greek letters, and in Arabic — spanning the very centuries of transition. One valley, two scripts, two legal worlds running side by side: that, more than any battle, is what the Arab arrival actually looked like on the ground.',
            fa: 'کندترین شاهد، کاغذبازی است. از درهٔ روب در دامنه‌های هندوکش بایگانی‌ای از نزدیک ۲۵۰ سند حقوقی بازمانده است — به باختری، نوشته با حروف یونانی، و به عربی — در همان سده‌های گذار. یک دره، دو خط، دو جهان حقوقی کنار هم: این، بیش از هر نبردی، آن چیزی است که آمدن عرب‌ها بر زمین واقعاً شبیهش بود.',
            ps: 'تر ټولو ورو شاهد کاغذي کار دی. د هندوکش په لمنو کې د روب له درې څخه شاوخوا ۲۵۰ قانوني سندونه پاتې دي — په باختري، په یوناني تورو لیکل شوي، او په عربي — د هماغو لېږد پېړیو په اوږدو کې. یوه دره، دوه لیکونه، دوه قانوني نړۍ څنګ په څنګ روانې: دا، له هرې جګړې ډېر، هغه څه دي چې د عربانو راتګ په رښتیا پر ځمکه ورته ښکارېده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Qutayba ibn Muslim became governor of Khorasan in 704 and campaigned with an army of about 50,000.',
          fa: 'قتیبه بن مسلم در ۷۰۴ والی خراسان شد و با سپاهی نزدیک ۵۰٬۰۰۰ لشکر کشید.',
          ps: 'قتیبه بن مسلم په ۷۰۴ کې د خراسان والي شو او په شاوخوا ۵۰٬۰۰۰ پوځ یې لښکر کشي وکړه.',
        },
        source: 'Encyclopaedia Britannica — Qutaybah ibn Muslim',
      },
      {
        text: {
          en: 'Britannica dates Qutayba’s recovery of Balkh to 705; Azad dates its final conquest to 708–9 — the sources differ, and both dates are printed.',
          fa: 'بریتانیکا بازپس‌گیری بلخ به دست قتیبه را ۷۰۵ می‌داند؛ آزاد فتح نهایی‌اش را ۷۰۸–۹ می‌نهد — منابع اختلاف دارند و هر دو تاریخ چاپ شده‌اند.',
          ps: 'بریتانیکا د قتیبه په لاس د بلخ بېرته نیول ۷۰۵ بولي؛ آزاد یې وروستی فتح ۷۰۸–۹ ښيي — سرچینې اختلاف لري او دواړه نېټې چاپ شوې دي.',
        },
        source: 'Encyclopaedia Britannica; Azad, Sacred Landscape of Bactria',
      },
      {
        text: {
          en: 'The region was not completely Islamised until the 10th–12th centuries.',
          fa: 'منطقه تا سده‌های دهم تا دوازدهم به تمامی اسلام نیاورد.',
          ps: 'سیمه تر لسمې  دولسمې پېړۍ پورې په بشپړ ډول اسلامي نه شوه.',
        },
        source: 'Arezou Azad — Sacred Landscape of Bactria (UC Press)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Qutaybah ibn Muslim' },
      { label: 'Arezou Azad — Sacred Landscape of Bactria (University of California Press)' },
      { label: 'Encyclopaedia Iranica — BALḴ vi: Noh Gonbad' },
    ],
    credits: [
      'AhmadElhan, CC BY-SA 4.0, via Wikimedia Commons',
      'Cplakidas, CC BY-SA 2.5, via Wikimedia Commons',
    ],
    related: ['ancient-balkh', 'the-samanid-renaissance', 'rumi-of-balkh'],
  },
  {
    slug: 'tepe-fullol',
    sections: [
      {
        heading: { en: '5 July 1966', fa: '۵ جولای ۱۹۶۶', ps: 'د ۱۹۶۶ کال د جولای ۵ مه' },
        body: [
          {
            en: 'The British Museum’s exhibition guide gives the find a date as precise as a birthday: “On 5 July 1966 a group of Afghan farmers discovered a buried hoard of gold and silver near a mound (tepe), just outside the village of Fullol” in Baghlan province. Nothing about the day suggested that the farmers had just opened the door on a civilisation nobody knew existed.',
            fa: 'راهنمای نمایشگاه موزیم بریتانیا برای یافتنش تاریخی به دقت روز تولد می‌دهد: «در ۵ جولای ۱۹۶۶ گروهی از دهقانان افغان گنجینه‌ای دفن‌شده از طلا و نقره را نزدیک تپه‌ای، درست بیرون روستای فلول» در ولایت بغلان یافتند. هیچ چیز آن روز نشان نمی‌داد که دهقانان دری را به روی تمدنی گشوده‌اند که هیچ‌کس از بودنش خبر نداشت.',
            ps: 'د بریتانیا موزیم د نندارتون لارښود یې موندنې ته د زېږېدنې د ورځې په څېر دقیقه نېټه ورکوي: «د ۱۹۶۶ کال د جولای په ۵ مه د افغان بزګرانو یوې ډلې د بغلان ولایت د فلول کلي بهر، یوې غونډۍ (تپې) ته نږدې، د سرو او سپینو زرو خښه شوې خزانه ومونده». د هغې ورځې هېڅ څه نه ښودل چې بزګرانو د هغه تمدن دروازه پرانستې وه چې هېڅوک یې له شتون څخه خبر نه وو.',
          },
        ],
      },
      {
        heading: { en: 'Divided by hand and blade', fa: 'تقسیم‌شده با دست و تیغ', ps: 'په لاس او چاړه وېشل شوې' },
        body: [
          {
            en: 'The gold did not reach archaeologists intact. Accounts of the find describe the discoverers cutting pieces up to divide the treasure among themselves — exhibition reporting tells of fragments chopped apart with an axe so every finder got a share. What the authorities recovered was a masterpiece in pieces, and the pieces are eloquent enough.',
            fa: 'طلا دست‌نخورده به باستان‌شناسان نرسید. روایت‌های یافتنش از یابندگانی می‌گویند که قطعه‌ها را بریدند تا گنجینه را میان خود بخش کنند — گزارش‌های نمایشگاه از پاره‌هایی می‌گویند که با تبر بریده شدند تا هر یابنده سهمی ببرد. آنچه مقامات بازیافتند شاهکاری تکه‌تکه بود، و تکه‌ها به اندازهٔ کافی گویا هستند.',
            ps: 'سره زر لرغونپوهانو ته روغ ونه رسېدل. د موندنې روایتونه له هغو موندونکو وايي چې ټوټې یې پرې کړې چې خزانه په خپل منځ کې ووېشي — د نندارتون راپورونه له هغو ټوټو وايي چې په تبر پرې شوې وې چې هر موندونکی خپله برخه واخلي. هغه چې چارواکو بېرته ترلاسه کړل ټوټه ټوټه شاهکار و، او ټوټې په کافي اندازه ګویا دي.',
          },
        ],
      },
      {
        heading: { en: 'Seventeen vessels', fa: 'هفده ظرف', ps: 'اوولس لوښي' },
        body: [
          {
            en: 'Working from what was saved, archaeologists recovered the remains of seventeen gold and silver vessels — the British Museum’s number, printed here as the museum gives it. Three of them travelled to London in 2011 for the Museum’s Afghanistan exhibition, carrying a Baghlan farmer’s field into one of the world’s great galleries.',
            fa: 'باستان‌شناسان با کار بر آنچه نجات یافته بود، بازماندهٔ هفده ظرف طلا و نقره را بازیافتند — عدد موزیم بریتانیا، که اینجا چنان چاپ می‌شود که موزیم می‌دهد. سه‌تایشان در ۲۰۱۱ به لندن سفر کردند برای نمایشگاه افغانستان موزیم، و کشتزار دهقانی از بغلان را به یکی از گالری‌های بزرگ جهان بردند.',
            ps: 'لرغونپوهانو له هغه څه څخه چې ژغورل شوي وو په کار سره، د سرو او سپینو زرو د اوولسو لوښو پاتې شوني بېرته ترلاسه کړل — د بریتانیا موزیم شمېر، چې دلته هغسې چاپېږي لکه موزیم یې ورکوي. درې یې په ۲۰۱۱ کې لندن ته سفر وکړ د موزیم د افغانستان نندارتون لپاره، او د بغلان د یوه بزګر پټی یې د نړۍ یوې لویې ګالري ته یوړ.',
          },
        ],
      },
      {
        heading: { en: 'Bearded bulls', fa: 'گاوهای ریش‌دار', ps: 'ږیره لرونکي غوايي' },
        body: [
          {
            en: 'The finest fragment is a bowl’s side, worked in repoussé with a procession of bearded bulls — a motif at home in Mesopotamia, four thousand kilometres of desert and mountain away, yet struck, the specialists judge, probably by a local craftsman’s hand. Beside it: a goblet with geometric designs, and a beaker fragment carrying a boar. The hoard is dated to about 2200–1900 BC — older than Babylon’s fame, contemporary with the first cities of the Oxus plain.',
            fa: 'بهترین پاره پهلوِ جامی است، برجسته‌کاری‌شده با صف گاوهای ریش‌دار — نقشی خانگی در میان‌رودان، چهار هزار کیلومتر بیابان و کوه دورتر، اما به داوری متخصصان احتمالاً به دست پیشه‌وری محلی زده شده. کنارش: جامی با نقش‌های هندسی و پارهٔ پیاله‌ای با گرازی. گنجینه به حدود ۲۲۰۰–۱۹۰۰ پیش از میلاد تاریخ می‌خورد — کهن‌تر از آوازهٔ بابل، هم‌عصر نخستین شهرهای جلگهٔ آمو.',
            ps: 'تر ټولو ښکلې ټوټه د یوه جام اړخ دی، په برجسته کارۍ کې د ږیره لرونکو غوایو په لړۍ سره — هغه نقش چې په بین النهرین کې کورنی دی، څلور زره کیلومتره دښته او غرونه لرې، خو د متخصصانو په قضاوت شاید د یوه سیمه‌ییز کسبګر په لاس وهل شوی وي. تر څنګ یې: په هندسي نقشونو یو جام او د سویر لرونکې پیالې ټوټه. خزانه شاوخوا ۲۲۰۰–۱۹۰۰ له میلاد مخکې ته نېټه ورکول کېږي — د بابل له شهرت څخه زړه، د آمو د دښتې د لومړیو ښارونو همعصره.',
          },
        ],
      },
      {
        heading: { en: 'A civilisation nobody knew', fa: 'تمدنی که هیچ‌کس نمی‌شناخت', ps: 'هغه تمدن چې هېڅوک نه پېژانده' },
        body: [
          {
            en: 'The Museum’s guide calls the hoard “the first signs of a previously unknown and wealthy civilisation in the region” — the Oxus world that Shortughai, across the mountains, also serves. The Met adds a quieter clue: the nearby Oxus riverbed may itself have provided the gold. The vessels rest today in the National Museum of Afghanistan in Kabul — seventeen survivors of a rich, literate-age world that left no writing at all.',
            fa: 'راهنمای موزیم گنجینه را «نخستین نشانه‌های تمدنی پیشتر ناشناخته و ثروتمند در منطقه» می‌خواند — همان جهان آمو که شورتوغای، آن سوی کوه‌ها، نیز در خدمتش بود. مت سرنخی آرام‌تر می‌افزاید: شاید خود بستر نزدیک آمو طلا را داده باشد. ظرف‌ها امروز در موزیم ملی افغانستان در کابل آرمیده‌اند — هفده بازماندهٔ جهانی ثروتمند و هم‌عصر خط، که هیچ نوشته‌ای از خود نگذاشت.',
            ps: 'د موزیم لارښود خزانه «په سیمه کې د مخکې ناپېژندل شوي او شتمن تمدن لومړۍ نښې» بولي — هماغه د آمو نړۍ چې شورتوغای، د غرونو هغه خوا، هم ورته خدمت کاوه. مېټ یوه ارامه نښه ورزیاتوي: شاید نږدې د آمو سیند بستر پخپله سره زر ورکړي وي. لوښي نن د کابل د افغانستان په ملي موزیم کې پراته دي — د یوه شتمن، د لیک همعصرې نړۍ اوولس پاتې شوني، چې هېڅ لیک یې له ځانه پرې نه ښود.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Tepe Fullol hoard was discovered by Afghan farmers on 5 July 1966, near the village of Fullol in Baghlan.',
          fa: 'گنجینهٔ تپهٔ فلول را دهقانان افغان در ۵ جولای ۱۹۶۶، نزدیک روستای فلول در بغلان، یافتند.',
          ps: 'د تپه فلول خزانه افغان بزګرانو د ۱۹۶۶ کال د جولای په ۵ مه، د بغلان د فلول کلي ته نږدې، ومونده.',
        },
        source: 'British Museum — Afghanistan exhibition large-print guide (2011)',
      },
      {
        text: {
          en: 'Archaeologists recovered the remains of seventeen gold and silver vessels from the hoard.',
          fa: 'باستان‌شناسان بازماندهٔ هفده ظرف طلا و نقره را از گنجینه بازیافتند.',
          ps: 'لرغونپوهانو له خزانې څخه د سرو او سپینو زرو د اوولسو لوښو پاتې شوني بېرته ترلاسه کړل.',
        },
        source: 'British Museum — Afghanistan exhibition large-print guide (2011)',
      },
      {
        text: {
          en: 'The Tepe Fullol hoard is dated to about 2200–1900 BC.',
          fa: 'گنجینهٔ تپهٔ فلول به حدود ۲۲۰۰–۱۹۰۰ پیش از میلاد تاریخ می‌خورد.',
          ps: 'د تپه فلول خزانه شاوخوا ۲۲۰۰–۱۹۰۰ له میلاد مخکې ته نېټه ورکول کېږي.',
        },
        source: 'British Museum (2011); The Metropolitan Museum of Art',
      },
    ],
    sources: [
      { label: 'British Museum — Afghanistan: Crossroads of the Ancient World, large-print guide (2011)' },
      { label: 'The Metropolitan Museum of Art — Tepe Fullol exhibition materials' },
    ],
    credits: ['Ninara, CC BY 2.0, via Wikimedia Commons'],
    related: ['mundigak', 'shortughai', 'lapis-lazuli'],
  },
  {
    slug: 'aq-kupruk',
    sections: [
      {
        heading: { en: '20,000 tools in the hills', fa: '۲۰٬۰۰۰ ابزار در تپه‌ها', ps: 'په غونډیو کې ۲۰٬۰۰۰ وسایل' },
        body: [
          {
            en: 'Aq Kupruk is a site in the broken foothills south of Balkh, where the plain rises toward the Hindu Kush. The Encyclopaedia Iranica’s entry on the archaeologist Louis Dupree records what his excavations found there: an Upper Paleolithic station that yielded more than 20,000 flint tools — scrapers, blades and cores struck by hunters who sheltered in these hills at the end of the last Ice Age.',
            fa: 'آق‌کوپروک محوطه‌ای است در دامنه‌های شکستهٔ جنوب بلخ، جایی که دشت به سوی هندوکش برمی‌خیزد. مدخل دانشنامهٔ ایرانیکا دربارهٔ باستان‌شناس لویی دوپری ثبت می‌کند که کاوش‌هایش در آنجا چه یافت: ایستگاهی از پارینه‌سنگی بالا که بیش از ۲۰٬۰۰۰ ابزار سنگ چخماق داد — تراشه‌ها، تیغه‌ها و هسته‌هایی که شکارچیانی کوبیده بودند که در پایان واپسین عصر یخبندان در این تپه‌ها پناه می‌گرفتند.',
            ps: 'اق کوپروک د بلخ په سویلي ماتو لمنو کې یو ځای دی، چېرته چې میدان د هندوکش پر لور پورته کېږي. د لرغونپوه لویس ډوپري په اړه د ایرانیکا په ثبت کې هغه څه دي چې د هغه کیندنو هلته وموندل: د پورته ډبرین پېر یو تمځای چې له ۲۰٬۰۰۰ زیات چکمقي وسایل یې ورکړل — توږونکي، تیغونه او هستې چې هغو ښکاریانو وهلې وې چې د وروستي کنګل پېر په پای کې په دې غونډیو کې پناه اخیسته.',
          },
        ],
        image: {
          src: worldMedia('aq-kupruk/s1.webp'),
          credit: P('JialiangGao', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tangi-e_Shadian_Balkh_Afghanistan.jpg'),
          caption: {
            en: 'Tangi-e Shadian, a rocky gorge in the same Balkh foothills — the broken hill country that shelters Aq Kupruk.',
            fa: 'تنگی شادیان، تنگه‌ای سنگی در همان دامنه‌های بلخ — سرزمین تپه‌های شکسته که آق‌کوپروک را پناه می‌دهد.',
            ps: 'تنګي شادیان، په هماغو بلخي لمنو کې یوه ډبرینه تنګه — د ماتو غونډیو هغه خاوره چې اق کوپروک ته پناه ورکوي.',
          },
        },
      },
      {
        heading: { en: 'One small carved face', fa: 'یک چهرهٔ خورد تراشیده', ps: 'یو کوچنی توږل شوی مخ' },
        body: [
          {
            en: 'Among the thousands of tools was a single object of another kind: a limestone pebble carved with a human face. Iranica’s entry reports it as the oldest piece of portable cave art found in Asia. The claim is printed here as the encyclopaedia reports it — a reported first, from a dig whose finds were counted in the tens of thousands and whose smallest stone may be its most famous.',
            fa: 'میان هزاران ابزار، یک شیء از گونه‌ای دیگر بود: سنگریزه‌ای آهکی تراشیده با چهره‌ای انسانی. مدخل ایرانیکا آن را کهن‌ترین قطعهٔ هنر غاری قابل‌حمل یافته‌شده در آسیا گزارش می‌کند. این ادعا در اینجا همان‌گونه که دانشنامه گزارشش می‌کند چاپ می‌شود — نخستینی گزارش‌شده، از کاوشی که یافته‌هایش به ده‌ها هزار می‌رسید و خوردترین سنگش شاید مشهورترینش باشد.',
            ps: 'د زرګونو وسایلو په منځ کې، له بل ډول یو شی و: یوه چونې تیږه په انساني مخ توږل شوې. د ایرانیکا ثبت دا په اسیا کې موندل شوې د وړ وړ غار هنر تر ټولو پخوانۍ ټوټه راپوروي. دا ادعا دلته هماغسې چاپېږي لکه ایرانیکا چې راپور کړې — یو راپور شوی لومړیتوب، له یوې کېندنې څخه چې موندنې یې په لسګونو زرو وې او کوچنۍ تیږه یې ښايي تر ټولو مشهوره وي.',
          },
        ],
      },
      {
        heading: { en: 'The man who dug', fa: 'مردی که کاوید', ps: 'هغه سړی چې وکینده' },
        body: [
          {
            en: 'Louis Dupree (1925–1989) was the American archaeologist who, with his wife Nancy Hatch Dupree, made Afghanistan’s deep past his life’s work. Aq Kupruk was one of his northern excavations — the dig that pushed the human story of the Balkh hills back past farming, past cities, to the hunters of the Ice Age’s end.',
            fa: 'لویی دوپری (۱۹۲۵–۱۹۸۹) باستان‌شناس آمریکایی بود که با همسرش نانسی هچ دوپری گذشتهٔ ژرف افغانستان را کار زندگی‌اش کرد. آق‌کوپروک یکی از کاوش‌های شمالی او بود — کاوشی که داستان انسانی تپه‌های بلخ را از کشاورزی و شهرها فراتر برد، تا شکارچیان پایان عصر یخبندان.',
            ps: 'لویس ډوپري (۱۹۲۵–۱۹۸۹) هغه امریکایي لرغونپوه و چې له خپلې مېرمنې نانسي هچ ډوپري سره یې د افغانستان ژور تېر خپل د ژوند کار وګرځاوه. اق کوپروک د هغه له شمالي کیندنو څخه یوه وه — هغه کیندنه چې د بلخ د غونډیو انساني کیسه یې له کرنې او ښارونو ورهاخوا یوړه، د کنګل پېر د پای تر ښکاریانو پورې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Dupree’s excavations south of Balkh found more than 20,000 Upper Paleolithic flint tools.', fa: 'کاوش‌های دوپری در جنوب بلخ بیش از ۲۰٬۰۰۰ ابزار سنگ چخماق پارینه‌سنگی بالا یافت.', ps: 'د بلخ په سویل کې د ډوپري کیندنو له ۲۰٬۰۰۰ زیات د پورته ډبرین پېر چکمقي وسایل وموندل.' },
        source: 'Encyclopaedia Iranica, “Dupree, Louis”',
      },
      {
        text: { en: 'A limestone pebble carved with a face from the site is reported by Iranica as the oldest piece of portable cave art found in Asia.', fa: 'سنگریزه‌ای آهکی تراشیده با چهره از این محوطه را ایرانیکا کهن‌ترین قطعهٔ هنر غاری قابل‌حمل یافته‌شده در آسیا گزارش می‌کند.', ps: 'له دې ځایه په مخ توږل شوې چونې تیږه ایرانیکا په اسیا کې موندل شوې د وړ وړ غار هنر تر ټولو پخوانۍ ټوټه راپوروي.' },
        source: 'Encyclopaedia Iranica, “Dupree, Louis” (as reported there)',
      },
      {
        text: { en: 'Louis Dupree, the site’s excavator, lived 1925–1989.', fa: 'لویی دوپری، کاوشگر این محوطه، ۱۹۲۵–۱۹۸۹ زیست.', ps: 'لویس ډوپري، د دې ځای کیندونکی، ۱۹۲۵–۱۹۸۹ ژوند وکړ.' },
        source: 'Encyclopaedia Iranica, “Dupree, Louis”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — “Dupree, Louis”', url: 'https://www.iranicaonline.org/articles/dupree-louis/' },
    ],
    credits: [
      'Hero photograph: Bjoertvedt, CC BY-SA 4.0 (Wikimedia Commons) — Paleolithic flint cores and flakes of the kind gathered at Aq Kupruk, not the site’s own finds',
      'Gorge photograph: JialiangGao, CC BY-SA 4.0 (Wikimedia Commons)',
    ],
    related: ['qara-kamar-hazar-som', 'ancient-balkh', 'darra-i-kur'],
  },
  {
    slug: 'qara-kamar-hazar-som',
    sections: [
      {
        heading: { en: 'The town named Cave-Dweller', fa: 'شهری به نام غارنشین', ps: 'هغه ښار چې نوم یې غار اوسېدونکی دی' },
        body: [
          {
            en: 'The town the world now calls Samangan was Aybak — a name that means “cave dweller” in Uzbek, as Nancy Hatch Dupree’s Encyclopaedia Iranica entry on the town explains. The name is a description: the hills around it are hollow with caves, and people have sheltered in them for tens of thousands of years.',
            fa: 'شهری که جهان اکنون سمنگانش می‌خواند ایبک بود — نامی که در ازبکی یعنی «غارنشین»، چنان که مدخل نانسی هچ دوپری در دانشنامهٔ ایرانیکا دربارهٔ این شهر شرح می‌دهد. نام خود وصفی است: تپه‌های پیرامونش از غار تهی‌درون‌اند و مردمان ده‌ها هزار سال در آن‌ها پناه گرفته‌اند.',
            ps: 'هغه ښار چې نړۍ یې اوس سمنګان بولي ایبک و — یو نوم چې په ازبکي کې «غار اوسېدونکی» مانا لري، لکه څنګه چې د دې ښار په اړه د نانسي هچ ډوپري د ایرانیکا ثبت بیانوي. نوم خپله یو صفت دی: شاوخوا غونډۍ یې له غارونو ډکې تشې دي او خلکو په کې لسګونه زره کاله پناه اخیستې ده.',
          },
        ],
      },
      {
        heading: { en: 'The first Stone Age dig', fa: 'نخستین کاوش عصر حجر', ps: 'د ډبرین پېر لومړۍ کیندنه' },
        body: [
          {
            en: 'At Qara Kamar, near the town, archaeologists opened the first Paleolithic site ever excavated in Afghanistan. Iranica’s entry gives the layers their ages and their contents: Layer III, dated to about 32,000 years ago, held 82 flint tools and three bone awls; Layer I, far above it, reaches to about 10,000 years ago. Between those two floors lies most of the human story of the hills — hunters first, then the long road toward farming.',
            fa: 'در قره‌قمر، نزدیک شهر، باستان‌شناسان نخستین محوطهٔ پارینه‌سنگی را که هرگز در افغانستان کاوش شده بود گشودند. مدخل ایرانیکا لایه‌ها را با عمر و درونشان می‌دهد: لایهٔ سوم، با تاریخی حدود ۳۲٬۰۰۰ سال پیش، ۸۲ ابزار چخماقی و سه سوزن استخوانی داشت؛ لایهٔ یکم، بسیار بالاتر از آن، به حدود ۱۰٬۰۰۰ سال پیش می‌رسد. میان آن دو کف بیشتر داستان انسانی تپه‌ها خوابیده — نخست شکارچیان، سپس راه دراز به سوی کشاورزی.',
            ps: 'په قره قمر کې، ښار ته نږدې، لرغونپوهانو په افغانستان کې هېڅکله کېندل شوی لومړی ډبرین پېر ځای پرانیست. د ایرانیکا ثبت طبقو ته یې عمرونه او منځپانګې ورکوي: درېیمه طبقه، چې شاوخوا ۳۲٬۰۰۰ کاله پخوا ته رسېږي، ۸۲ چکمقي وسایل او درې هډوکي ستنې یې درلودې؛ لومړۍ طبقه، ترې ډېره پورته، شاوخوا ۱۰٬۰۰۰ کاله پخوا ته رسېږي. د هغو دوو پوړونو ترمنځ د غونډیو ډېره انساني کیسه پرته ده — لومړی ښکاریان، بیا کرنې ته اوږده لار.',
          },
        ],
        image: {
          src: worldMedia('qara-kamar-hazar-som/s-tools.webp'),
          credit: P('Marshack, 1972', 'Free Art License', 'https://commons.wikimedia.org/wiki/File:Kara-Kamar.png'),
          caption: {
            en: 'The stone tools of Qara Kamar — bladelets, bladelet-cores and blades from Layer III, about 32,000 years old. Drawn by Marshack (1972).',
            fa: 'ابزارهای سنگی قره‌قمر — تیغه‌های کوچک، هسته‌های تیغه و تیغ‌ها از لایهٔ سوم، حدود ۳۲٬۰۰۰ ساله. ترسیم مارشاک (۱۹۷۲).',
            ps: 'د قره قمر ډبرین وسایل — وړې تیغې، د تیغو هستې او تیغې له درېیمې طبقې څخه، شاوخوا ۳۲٬۰۰۰ کلنې. د مارشاک انځور (۱۹۷۲).',
          },
        },
      },
      {
        heading: { en: 'A thousand caves', fa: 'هزار غار', ps: 'زر غارونه' },
        body: [
          {
            en: 'A short way off stands Hazar Som — “Thousand Caves” — a cliff honeycombed with more than 200 dwellings, as Iranica counts them. In later centuries the caves served the road: a caravan way station whose busiest ages, the entry records, were the 2nd–3rd centuries AD and again the 7th–13th. The Chinese pilgrim Hsuan-Tsang passed this way about AD 630 — one traveller among thousands who slept in the hollow hills of Aybak.',
            fa: 'کمی دورتر هزارسُم برپاست — «هزار غار» — پرتگاهی کندوشده با بیش از ۲۰۰ خانه، چنان که ایرانیکا می‌شمارد. در سده‌های بعد غارها به راه خدمت کردند: کاروان‌سرایی که پررونق‌ترین دوره‌هایش، به ثبت مدخل، سده‌های دوم–سوم میلادی و باز هفتم–سیزدهم بود. زائر چینی شوان‌تسانگ حدود ۶۳۰ میلادی از این راه گذشت — یک مسافر میان هزارانی که در تپه‌های تهی‌درون ایبک خفتند.',
            ps: 'لږ لرې هزار سم ولاړ دی — «زر غارونه» — یوه ځاله شوې ډبرینه څنډه له ۲۰۰ زیاتو کورونو سره، لکه ایرانیکا چې شمېري. په وروستیو پېړیو کې غارونو لارې ته خدمت وکړ: یو کاروان تمځای چې تر ټولو بوخت پېرونه یې، د ثبت له مخې، دویمه–درېیمه میلادي پېړۍ او بیا اوومه–دیارلسمه وې. چینایي زیارت کوونکی شوان څانګ شاوخوا ۶۳۰ میلادي له دې لارې تېر شو — یو مسافر د زرګونو په منځ کې چې د ایبک په تشو غونډیو کې ویده شول.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Qara Kamar was the first Paleolithic site excavated in Afghanistan.', fa: 'قره‌قمر نخستین محوطهٔ پارینه‌سنگی کاوش‌شده در افغانستان بود.', ps: 'قره قمر په افغانستان کې لومړی کېندل شوی ډبرین پېر ځای و.' },
        source: 'Encyclopaedia Iranica, “Aybak”',
      },
      {
        text: { en: 'Its Layer III, about 32,000 years old, held 82 flint tools and three bone awls.', fa: 'لایهٔ سوم آن، حدود ۳۲٬۰۰۰ ساله، ۸۲ ابزار چخماقی و سه سوزن استخوانی داشت.', ps: 'درېیمې طبقې یې، شاوخوا ۳۲٬۰۰۰ کلنې، ۸۲ چکمقي وسایل او درې هډوکي ستنې درلودې.' },
        source: 'Encyclopaedia Iranica, “Aybak”',
      },
      {
        text: { en: 'Hazar Som, “Thousand Caves,” holds more than 200 dwellings and served caravans as a way station.', fa: 'هزارسُم، «هزار غار»، بیش از ۲۰۰ خانه دارد و کاروان‌ها را چون منزلگاه خدمت کرد.', ps: 'هزار سم، «زر غارونه»، له ۲۰۰ زیات کورونه لري او کاروانونو ته یې د تمځای خدمت وکړ.' },
        source: 'Encyclopaedia Iranica, “Aybak”',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — “Aybak” (Nancy Hatch Dupree)', url: 'https://www.iranicaonline.org/articles/aybak-uzbek-cave-dweller-now-called-samangan-capital-of-samangan-province-associated-with-several-important-archeol/' },
    ],
    credits: [
      'Hero photograph: U.S. Army, public domain (Wikimedia Commons) — the Samangan plain and its hills, the country of Qara Kamar and Hazar Som',
      'Section image: the stone tools of Qara Kamar, drawn by Marshack (1972) — Free Art License (Wikimedia Commons)',
    ],
    related: ['aq-kupruk', 'darra-i-kur', 'ancient-balkh'],
  },
  {
    slug: 'darra-i-kur',
    sections: [
      {
        heading: { en: 'A hundred caves in Badakhshan', fa: 'صد غار در بدخشان', ps: 'په بدخشان کې سل غارونه' },
        body: [
          {
            en: 'Darra-i Kur is a cave in Badakhshan, near the village of Chinarei Gunjus Khan, in the mountain country toward the Wakhan. A 2017 study in the Journal of Human Evolution, led by Katerina Douka, sets the scene: more than a hundred caves surveyed in the district, and this one excavated in 1966. The dig recovered over 800 stone implements, most of them made in the Levallois technique — the prepared-core knapping of the Middle Paleolithic.',
            fa: 'درهٔ کور غاری است در بدخشان، نزدیک روستای چیناری گنجوس خان، در سرزمین کوهستانی به سوی واخان. مطالعه‌ای در ۲۰۱۷ در مجلهٔ تکامل انسان، به سرپرستی کاترینا دوکا، صحنه را می‌چیند: بیش از صد غار بررسی‌شده در ولسوالی، و این یکی کاوش‌شده در ۱۹۶۶. کاوش بیش از ۸۰۰ ابزار سنگی به دست داد، بیشترشان ساخته‌شده با فن لوالوآ — تراش هستهٔ آمادهٔ پارینه‌سنگی میانه.',
            ps: 'دره کور په بدخشان کې یو غار دی، د چیناري ګنجوس خان کلي ته نږدې، د واخان پر لور په غرني هېواد کې. په ۲۰۱۷ کې د انساني تکامل په مجله کې یوه څېړنه، د کاترینا ډوکا په مشرۍ، صحنه بیانوي: په ولسوالۍ کې له سلو زیات سروې شوي غارونه، او دا یو په ۱۹۶۶ کې کېندل شوی. کېندنې له ۸۰۰ زیات ډبرین وسایل ترلاسه کړل، ډېری یې په لیوالوا تخنیک جوړ شوي — د منځني ډبرین پېر د چمتو هستې توږنه.',
          },
        ],
      },
      {
        heading: { en: 'The bone that shrank 25,000 years', fa: 'استخوانی که ۲۵٬۰۰۰ سال جوان‌تر شد', ps: 'هغه هډوکی چې ۲۵٬۰۰۰ کاله کم شو' },
        body: [
          {
            en: 'The cave’s fame rested on one fossil: a human temporal bone, long dated to about 30,000 years ago and treasured as proof that Ice Age hunters had lived in these mountains. Douka’s team dated the bone itself — and the date collapsed. The bone is about 4,500 years old, from around 2500 BCE: a much later burial that had slipped into the old layers. The famous 30,000-year figure, the study shows, came from charcoal — a date run on amalgamated carbon, not on the bone at all.',
            fa: 'شهرت غار بر یک فسیل تکیه داشت: استخوان گیجگاهی انسانی، که دیرزمانی حدود ۳۰٬۰۰۰ ساله تاریخ خورده بود و گنجی شمرده می‌شد چون گواه زندگی شکارچیان عصر یخبندان در این کوه‌ها. گروه دوکا خود استخوان را تاریخ‌گذاری کرد — و تاریخ فرو ریخت. استخوان حدود ۴٬۵۰۰ ساله است، از حدود ۲۵۰۰ پیش از میلاد: خاک‌سپاری بسیار دیرتری که به لایه‌های کهن خزیده بود. مطالعه نشان می‌دهد آن عدد مشهور ۳۰٬۰۰۰ ساله از زغال آمده بود — تاریخی بر کربن درهم‌آمیخته، نه بر خود استخوان.',
            ps: 'د غار شهرت پر یوه فوسیل تکیه درلوده: یو انساني اړخیز هډوکی، چې اوږده موده شاوخوا ۳۰٬۰۰۰ کلن ګڼل کېده او خزانه بلل کېده ځکه د کنګل پېر د ښکاریانو د ژوند ثبوت و په دې غرونو کې. د ډوکا ډلې خپله هډوکی ونېټه — او نېټه ونړېده. هډوکی شاوخوا ۴٬۵۰۰ کلن دی، له شاوخوا ۲۵۰۰ مخزېږد څخه: یو ډېر وروستی ښخول چې زړو طبقو ته ننوتلی و. څېړنه ښيي چې هغه مشهور ۳۰٬۰۰۰ کلن شمېر له سکرو راغلی و — پر ګډ شوي کاربن شوې نېټه، نه پر هډوکي.',
          },
        ],
      },
      {
        heading: { en: 'A first in the record', fa: 'نخستینی در سند', ps: 'په سند کې لومړی' },
        body: [
          {
            en: 'The correction came with a gift. From that same bone, the team read DNA — making its owner the first, and so far the only, ancient human from Afghanistan whose genome has been sequenced. Darra-i Kur’s lesson is the honest one: the cave is still extraordinary, but for what the evidence now shows — a young burial in an old cave, and a first page in Afghanistan’s genetic history.',
            fa: 'اصلاح با هدیه‌ای آمد. از همان استخوان، گروه DNA خواند — و صاحبش را نخستین، و تا کنون تنها، انسان باستانی افغانستان کرد که ژنومش توالی‌یابی شده است. درس درهٔ کور درس صادقانه است: غار هنوز شگفت‌انگیز است، اما برای آنچه اکنون شواهد نشان می‌دهد — خاک‌سپاری جوانی در غاری کهن، و نخستین برگ تاریخ ژنتیک افغانستان.',
            ps: 'سمون له ډالۍ سره راغی. له هماغه هډوکي، ډلې DNA ولوست — او خاوند یې د افغانستان لومړی، او تر اوسه یوازینی، لرغونی انسان کړ چې جینوم یې ترتیب شوی دی. د دره کور درس رښتینی درس دی: غار لا هم حیرانوونکی دی، خو د هغه څه لپاره چې شواهد اوس ښيي — په یوه زاړه غار کې یو ځوان ښخول، او د افغانستان د جنیټیک تاریخ لومړۍ پاڼه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The 1966 excavation recovered more than 800 stone implements, mostly Levallois.', fa: 'کاوش ۱۹۶۶ بیش از ۸۰۰ ابزار سنگی به دست داد، بیشترشان لوالوآ.', ps: 'د ۱۹۶۶ کېندنې له ۸۰۰ زیات ډبرین وسایل ترلاسه کړل، ډېری یې لیوالوا.' },
        source: 'Douka et al., Journal of Human Evolution, 2017',
      },
      {
        text: { en: 'Direct dating in 2017 showed the cave’s human bone is about 4,500 years old — not the 30,000 years long claimed from a charcoal date.', fa: 'تاریخ‌گذاری مستقیم در ۲۰۱۷ نشان داد استخوان انسانی غار حدود ۴٬۵۰۰ ساله است — نه آن ۳۰٬۰۰۰ سالی که دیرزمانی از تاریخ زغال ادعا می‌شد.', ps: 'په ۲۰۱۷ کې مستقیمې نېټې وښوده چې د غار انساني هډوکی شاوخوا ۴٬۵۰۰ کلن دی — نه هغه ۳۰٬۰۰۰ کاله چې اوږده موده د سکرو له نېټې ادعا کېدل.' },
        source: 'Douka et al., 2017',
      },
      {
        text: { en: 'The bone’s owner is the first and only ancient human from Afghanistan whose DNA has been sequenced.', fa: 'صاحب استخوان نخستین و تنها انسان باستانی افغانستان است که DNAاش توالی‌یابی شده است.', ps: 'د هډوکي خاوند د افغانستان لومړی او یوازینی لرغونی انسان دی چې DNA یې ترتیب شوې ده.' },
        source: 'Douka et al., 2017',
      },
    ],
    sources: [
      { label: 'Douka et al. — “The Darra-i Kur temporal bone”, Journal of Human Evolution (2017)', url: 'https://doi.org/10.1016/j.jhevol.2017.08.014' },
    ],
    credits: [
      'Hero photograph: Sgt. Kimberly Lamb (U.S. Army), public domain (Wikimedia Commons) — the mountains of Badakhshan near Khwahan',
    ],
    related: ['aq-kupruk', 'qara-kamar-hazar-som', 'balas-spinels'],
  },
  {
    slug: 'maymana-khanate',
    sections: [
      {
        heading: { en: 'The strongest of four', fa: 'نیرومندترینِ چهار', ps: 'له څلورو پیاوړې' },
        body: [
          {
            en: 'In the hills of what is now Faryab, four small Uzbek khanates — the Chahar Wilayat, the Four Domains — long ran their own affairs between the Amu Darya and the mountains. Maymana, the southernmost, was counted the most powerful of them: a walled bazaar town whose khans taxed the caravan roads and answered to Kabul only when Kabul could make them.',
            fa: 'در تپه‌های آنچه اکنون فاریاب است، چهار خانات خورد ازبک — چهار ولایت — دیرزمانی کارهای خود را میان آمودریا و کوه‌ها خود می‌گرداندند. میمنه، جنوبی‌ترین، نیرومندترینشان شمرده می‌شد: شهر بازاری دیوار‌دار که خان‌هایش راه‌های کاروان را مالیات می‌بستند و تنها هنگامی به کابل پاسخ می‌دادند که کابل می‌توانست وادارشان کند.',
            ps: 'د هغه څه په غونډیو کې چې اوس فاریاب دی، څلورو کوچنیو ازبک خاناتونو — څلور ولایتونو — اوږده موده خپلې چارې د امو سیند او غرونو ترمنځ په خپله چلولې. میمنه، تر ټولو سویلي، تر ټولو پیاوړې یې ګڼل کېده: یو دېوال لرونکی بازار ښار چې خانانو یې د کاروان پر لارو مالیه اخیسته او کابل ته یې یوازې هغه مهال ځواب ورکاوه چې کابل پرې اړ ایستلای شو.',
          },
        ],
      },
      {
        heading: { en: 'The siege the books date twice', fa: 'محاصره‌ای که کتاب‌ها دو بار تاریخش را نوشته‌اند', ps: 'هغه کلابندي چې کتابونو دوه واره نېټه ورکړې' },
        body: [
          {
            en: 'In the 19th century Kabul’s amirs pressed north, domain by domain, and Maymana held out the longest. Its end came by siege — and here the record splits, and this page prints the split rather than hiding it. A modern account carried by the ATIS tourism service dates the siege and the khanate’s fall to 1876. The 1911 Encyclopaedia Britannica tells it differently: a siege in 1868, after which the town came to terms. What both lines agree on is the settlement that followed: the 1885 boundary commission fixed the frontier that left Maymana Afghan.',
            fa: 'در سدهٔ نوزدهم امیران کابل ولایت‌به‌ولایت به شمال فشردند و میمنه از همه دیرتر ایستاد. پایانش با محاصره آمد — و در اینجا سند دوپاره می‌شود، و این صفحه آن دوپارگی را چاپ می‌کند نه پنهان. روایتی نوین که سرویس گردشگری ATIS می‌آورد محاصره و سقوط خانات را به ۱۸۷۶ تاریخ می‌زند. دایرةالمعارف بریتانیکا در ۱۹۱۱ آن را دیگرگونه می‌گوید: محاصره‌ای در ۱۸۶۸، که پس از آن شهر به سازش آمد. آنچه هر دو خط بر آن توافق دارند تسویهٔ پس از آن است: کمیسیون مرزی ۱۸۸۵ مرزی را تثبیت کرد که میمنه را افغان گذاشت.',
            ps: 'په نولسمه پېړۍ کې د کابل امیرانو ولایت په ولایت شمال ته فشار راوړ او میمنه تر ټولو اوږده ودرېده. پای یې په کلابندۍ راغی — او دلته سند دوه ټوټې کېږي، او دا پاڼه هغه دوه ټوټې والي چاپوي نه پټوي. یو نوی روایت چې د ATIS سیاحتي خدمت یې راوړي کلابندي او د خانات لوېدنه ۱۸۷۶ ته اړوي. د ۱۹۱۱ بریتانیکا پوهنغونډ یې بل ډول وايي: په ۱۸۶۸ کې یوه کلابندي، چې وروسته یې ښار جوړجاړي ته راغی. هغه څه چې دواړه کرښې پرې سره جوړې دي ترې وروسته جوړجاړی دی: د ۱۸۸۵ د پولې کمیسیون هغه پوله ټینګه کړه چې میمنه یې افغان پرېښوده.',
          },
        ],
      },
      {
        heading: { en: 'A bazaar town still', fa: 'هنوز شهر بازار', ps: 'لا هم د بازار ښار' },
        body: [
          {
            en: 'The khanate is gone; the town it ruled remains the capital of Faryab, and its covered bazaar lanes still do the work the caravans once did — cloth, grain and goods moving between the hills and the northern plain. The two dates stand in the books side by side, 1868 and 1876, a small honest scar on the record of how the north became one country.',
            fa: 'خانات رفته است؛ شهری که بر آن فرمان می‌راند پایتخت فاریاب مانده و کوچه‌های سرپوشیدهٔ بازارش هنوز کاری را می‌کنند که روزگاری کاروان‌ها می‌کردند — پارچه، غله و کالا میان تپه‌ها و دشت شمالی روان. دو تاریخ در کتاب‌ها کنار هم ایستاده‌اند، ۱۸۶۸ و ۱۸۷۶، زخمی خورد و صادق بر سند این که شمال چگونه یک کشور شد.',
            ps: 'خانات لاړ؛ هغه ښار چې واکمني یې پرې کوله د فاریاب پلازمېنه پاتې دی، او د بازار پټې کوڅې یې لا هم هغه کار کوي چې یو وخت کاروانونو کاوه — ټوکر، غله او توکي د غونډیو او شمالي میدان ترمنځ روان. دوه نېټې په کتابونو کې څنګ پر څنګ ولاړې دي، ۱۸۶۸ او ۱۸۷۶، یو کوچنی رښتینی ټپ د دې په سند کې چې شمال څنګه یو هېواد شو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Maymana was the most powerful of the Chahar Wilayat, the “Four Domains” of the north-west.', fa: 'میمنه نیرومندترین چهار ولایت، «چهار قلمرو» شمال‌غرب، بود.', ps: 'میمنه د شمال لوېدیځ د څلور ولایتونو، «څلورو قلمروونو»، تر ټولو پیاوړې وه.' },
        source: 'Encyclopaedia Britannica, 1911, “Maimana”',
      },
      {
        text: { en: 'Its fall is dated two ways: 1876 in the ATIS account, a siege in 1868 in the 1911 Britannica — printed here as a dispute, not a date.', fa: 'سقوطش دو گونه تاریخ می‌خورد: ۱۸۷۶ در روایت ATIS، محاصره‌ای در ۱۸۶۸ در بریتانیکای ۱۹۱۱ — اینجا چون مناقشه چاپ می‌شود، نه تاریخ.', ps: 'لوېدنه یې دوه ډوله نېټه لري: په ATIS روایت کې ۱۸۷۶، په ۱۹۱۱ بریتانیکا کې په ۱۸۶۸ کې کلابندي — دلته د شخړې په توګه چاپېږي، نه د نېټې.' },
        source: 'ATIS; Encyclopaedia Britannica, 1911',
      },
      {
        text: { en: 'The 1885 boundary commission fixed the frontier settlement that left Maymana within Afghanistan.', fa: 'کمیسیون مرزی ۱۸۸۵ تسویهٔ مرزی را تثبیت کرد که میمنه را در افغانستان گذاشت.', ps: 'د ۱۸۸۵ د پولې کمیسیون هغه سرحدي جوړجاړی ټینګ کړ چې میمنه یې په افغانستان کې پرېښوده.' },
        source: 'Encyclopaedia Britannica, 1911',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica, 11th edition (1911) — “Maimana”', url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Maimana' },
      { label: 'ATIS — Maimana account (the rival 1876 dating)', url: 'https://www.atta-atis.org' },
    ],
    credits: [
      'Hero photograph: PRT Meymaneh, CC BY 2.0 (Wikimedia Commons) — Maymana’s bazaar',
    ],
    related: ['andkhoy', 'yahya-shrines', 'hairatan'],
  },
  {
    slug: 'janda-bala',
    sections: [
      {
        heading: { en: 'One flag, raised at dawn', fa: 'یک بیرق، برافراشته در سپیده‌دم', ps: 'یو بیرغ، په سباوون پورته شوی' },
        body: [
          {
            en: 'Janda Bala — the raising of the banner — is Mazar-i-Sharif’s own Nowruz ceremony, held at the shrine of Hazrat Ali, the Blue Mosque. The United Nations mission’s report of the 2010 festival describes the moment the city waits for: the great flag goes up at the shrine, and the crowd surges forward to touch it, each person reaching for a blessing for the year being born.',
            fa: 'جنده‌بالا — برافراشتن بیرق — مراسم نوروزی خود مزار شریف است، در زیارت حضرت علی، مسجد آبی. گزارش هیئت سازمان ملل از جشن ۲۰۱۰ لحظه‌ای را شرح می‌دهد که شهر در انتظارش است: بیرق بزرگ در زیارت بالا می‌رود و جمعیت به پیش هجوم می‌آورد تا لمسش کند، هر کس دست‌دراز به سوی برکتی برای سالی که زاده می‌شود.',
            ps: 'جنډه بالا — د بیرغ پورته کول — د مزار شریف خپل نوروزي مراسم دي، د حضرت علي په زیارت، آبي جومات کې. د ۲۰۱۰ جشن په اړه د ملګرو ملتونو د ماموریت راپور هغه شېبه بیانوي چې ښار یې په تمه وي: لوی بیرغ په زیارت کې پورته کېږي، او خلک وړاندې هجوم کوي چې لمس یې کړي، هر څوک د زېږېدونکي کال د برکت لپاره لاس غځوي.',
          },
        ],
      },
      {
        heading: { en: '350,000 people — the organiser’s count', fa: '۳۵۰٬۰۰۰ نفر — شمار برگزارکننده', ps: '۳۵۰٬۰۰۰ خلک — د جوړوونکي شمېر' },
        body: [
          {
            en: 'How large was it? UNAMA’s report of 22 March 2010 is careful, and this page keeps its care: the figure of 350,000 people is the festival organiser’s estimate, printed here as an estimate. The same report counts more than 200 Chopandaz — horsemen — contesting the festival’s great buzkashi match, the north’s other New Year rite, played out before the crowds the flag had gathered.',
            fa: 'چقدر بزرگ بود؟ گزارش یوناما در ۲۲ مارچ ۲۰۱۰ محتاط است و این صفحه احتیاطش را نگه می‌دارد: عدد ۳۵۰٬۰۰۰ نفر برآورد برگزارکنندهٔ جشن است و اینجا چون برآورد چاپ می‌شود. همان گزارش بیش از ۲۰۰ چاپنداز — سوارکار — را می‌شمارد که در مسابقهٔ بزرگ بزکشی جشن رقابت کردند، آیین دیگر سال نوی شمال، که پیش چشم جمعیتی بازی شد که بیرق گرد آورده بود.',
            ps: 'څومره لوی و؟ د ۲۰۱۰ د مارچ د ۲۲مې د یوناما راپور احتیاط کوي، او دا پاڼه یې احتیاط ساتي: د ۳۵۰٬۰۰۰ خلکو شمېر د جشن د جوړوونکي اټکل دی، دلته د اټکل په توګه چاپېږي. هماغه راپور له ۲۰۰ زیات چاپندازان — سپاره — شمېري چې د جشن په لویه بزکشي سیالۍ کې یې برخه واخیسته، د شمال د نوي کال بل دود، چې د هغه ګڼه ګوڼې په وړاندې ولوبول شو چې بیرغ راټوله کړې وه.',
          },
        ],
      },
      {
        heading: { en: 'Forty days of red tulips', fa: 'چهل روز لالهٔ سرخ', ps: 'څلوېښت ورځې سرې لالې' },
        body: [
          {
            en: 'The flag is one day; the festival is forty. Gul-e Surkh, the Festival of the Red Tulip, runs forty days from Nowruz, named for the tulips that redden the hills around Mazar each spring. A cultural official quoted by UNAMA, Mehareen, put the city’s claim in one line: “Nowruz is the identity of Mazar-i-Sharif since centuries.” The wider festival the flag opens is shared far beyond Afghanistan: Nowruz stands on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity, with Afghanistan among the countries that nominated it.',
            fa: 'بیرق یک روز است؛ جشن چهل روز. گل سرخ، جشن لالهٔ سرخ، از نوروز چهل روز می‌راند، نام‌گرفته از لاله‌هایی که هر بهار تپه‌های پیرامون مزار را سرخ می‌کنند. مسئولی فرهنگی که یوناما از او نقل می‌کند، مهارین، ادعای شهر را در یک جمله گفت: «نوروز هویت مزار شریف از سده‌هاست.» جشن گسترده‌تری که بیرق می‌گشاید بسیار فراتر از افغانستان مشترک است: نوروز در فهرست نمایندهٔ میراث فرهنگی ناملموس بشریت یونسکو ایستاده، و افغانستان از کشورهایی است که آن را نامزد کردند.',
            ps: 'بیرغ یوه ورځ ده؛ جشن څلوېښت ورځې. ګل سرخ، د سرې لالې جشن، له نوروز څخه څلوېښت ورځې روان وي، په هغو لالو نومول شوی چې هر پسرلی د مزار شاوخوا غونډۍ سرې کوي. یوه کلتوري چارواکي چې یوناما یې خبره راوړي، مهارین، د ښار ادعا په یوه کرښه کې وویل: «نوروز له پېړیو راهیسې د مزار شریف پېژندنه ده.» هغه پراخ جشن چې بیرغ یې پرانیزي له افغانستان ډېر ورهاخوا ګډ دی: نوروز د یونیسکو د انسانیت د ناملموس کلتوري میراث په استازي لېسټ کې ولاړ دی، او افغانستان له هغو هېوادونو څخه دی چې نومولی یې و.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The 350,000 crowd figure for the 2010 festival is the organiser’s estimate, as UNAMA reported it.', fa: 'عدد ۳۵۰٬۰۰۰ جمعیت برای جشن ۲۰۱۰ برآورد برگزارکننده است، چنان که یوناما گزارشش کرد.', ps: 'د ۲۰۱۰ جشن لپاره د ۳۵۰٬۰۰۰ ګڼې شمېر د جوړوونکي اټکل دی، لکه یوناما چې راپور کړی.' },
        source: 'UNAMA news report, 22 March 2010',
      },
      {
        text: { en: 'Gul-e Surkh, the Festival of the Red Tulip, runs forty days from Nowruz at Mazar-i-Sharif.', fa: 'گل سرخ، جشن لالهٔ سرخ، از نوروز چهل روز در مزار شریف می‌راند.', ps: 'ګل سرخ، د سرې لالې جشن، له نوروز څخه څلوېښت ورځې په مزار شریف کې روان وي.' },
        source: 'UNAMA, 22 March 2010',
      },
      {
        text: { en: 'Nowruz is inscribed on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity, with Afghanistan among the nominating countries.', fa: 'نوروز در فهرست نمایندهٔ میراث فرهنگی ناملموس بشریت یونسکو ثبت است و افغانستان از کشورهای نامزدکنندهٔ آن است.', ps: 'نوروز د یونیسکو د انسانیت د ناملموس کلتوري میراث په استازي لېسټ کې ثبت دی، او افغانستان یې له نوموونکو هېوادونو څخه دی.' },
        source: 'UNESCO Intangible Cultural Heritage, element 01161',
      },
    ],
    sources: [
      { label: 'UNAMA — Nowruz celebrations in Mazar-i-Sharif, 22 March 2010', url: 'https://unama.unmissions.org' },
      { label: 'UNESCO Intangible Cultural Heritage — Nawrouz, element 01161', url: 'https://ich.unesco.org/en/RL/nawrouz-novruz-nowrouz-nowrouz-nawrouz-nauryz-nooruz-nowruz-nawruz-nevruz-nowruz-navruz-01161' },
    ],
    credits: [
      'Hero photograph: Sgt. Kimberly Lamb (U.S. Army), public domain (Wikimedia Commons) — the Blue Mosque and its courtyard, 2012',
    ],
    related: ['blue-mosque-of-mazar', 'nowruz', 'buzkashi'],
  },
{
    slug: 'kapisa-kingdom',
    sections: [
      {
        heading: { en: 'A kingdom between two rivers', fa: 'پادشاهی‌ای میان دو رود', ps: 'د دوو سیندونو ترمنځ پادشاهي' },
        body: [
          {
            en: 'Kapisa was the ancient name of the country north of Kabul, where the Panjshir and Ghorband rivers join their waters — a rich, well-watered land below the Hindu Kush passes. Its capital stood at modern Begram, 80.5 kilometres north of Kabul, identified by the French archaeologist Alfred Foucher in 1922 as Kapisa’s chief city.',
            fa: 'کاپیسا نام کهن سرزمین شمال کابل بود، جایی که رودهای پنجشیر و غوربند آب‌های‌شان را به هم می‌پیوندند — سرزمینی ثروتمند و پرآب در پایین گذرگاه‌های هندوکش. پایتختش در بگرام امروزی قرار داشت، ۸۰٫۵ کیلومتر شمال کابل، که باستان‌شناس فرانسوی آلفرد فوشه در ۱۹۲۲ آن را شهر اصلی کاپیسا شناخت.',
            ps: 'کاپیسا د کابل د شمال د خاورې لرغونی نوم و، چېرته چې د پنجشېر او غوربند سیندونه خپلې اوبه سره یوځای کوي — یوه شتمنه، اوبه‌لرونکې خاوره د هندوکش تر لارو لاندې. پلازمېنه یې په ننني بګرام کې وه، د کابل په شمال کې ۸۰٫۵ کیلومتره لرې، چې فرانسوي لرغونپوه الفریډ فوشه په ۱۹۲۲ کې د کاپیسا اصلي ښار وپېژانده.',
          },
          {
            en: 'The kingdom minted its pride. On coins of the Indo-Greek king Eucratides, struck in the 2nd century BCE, a helmeted deity carries the legend “Kavisiye nagaradevata” — the city god of Kapisa. The little figure is thought to be Zeus, the city’s guardian: a Greek god standing watch over an Afghan kingdom, named in the local tongue.',
            fa: 'پادشاهی غرورش را ضرب می‌کرد. بر سکه‌های اوکراتیدس، شاه یونانی-هندی، ضرب‌شده در قرن دوم پیش از میلاد، خدایی کلاه‌خوددار این نوشته را دارد: «کاویسیه ناگارادواتا» — خدای شهر کاپیسا. آن پیکر خورد را زئوس می‌دانند، نگهبان شهر: خدایی یونانی پاسدار پادشاهی‌ای افغان، نامیده‌شده به زبان محلی.',
            ps: 'پادشاهۍ خپل ویاړ ټاپه کاوه. د یوناني-هندي پاچا یوکراتیدس پر سکو، په دویمه مخزېږد پېړۍ کې وهل شوو، یو خول‌لرونکی خدای دا لیکنه لري: «کاویسیه ناګارادېواتا» — د کاپیسا د ښار خدای. هغه کوچنۍ څېره زیوس ګڼل کېږي، د ښار ساتونکی: یو یوناني خدای د یوې افغان پادشاهۍ ساتنه کوي، په سیمه‌ییزه ژبه نومول شوی.',
          },
        ],
        image: {
          src: worldMedia('kapisa-kingdom/s1.webp'),
          credit: P('Åge Hojem, NTNU Vitenskapsmuseet', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Guimet_Begram_Ivory_Griffin.jpg'),
          caption: {
            en: 'An ivory griffin from Begram, in the Musée Guimet, Paris — carved luxury from the Kapisa storerooms.',
            fa: 'شیردالی از عاج از بگرام، در موزیم گیمهٔ پاریس — تجمل تراشیده‌شده از انبارهای کاپیسا.',
            ps: 'له بګرام څخه د عاج ګریفین، د پاریس په ګیمه موزیم کې — د کاپیسا له زېرمو څخه توږل شوی تجمل.',
          },
        },
      },
      {
        heading: { en: 'The emperor’s summer capital', fa: 'پایتخت تابستانی امپراتور', ps: 'د سترواک دوبي پلازمېنه' },
        body: [
          {
            en: 'Under the Kushans, Kapisa rose to its height. The Chinese pilgrim Xuanzang, who passed through in the 7th century, records that Begram served as the Kushan summer capital under the great king Kanishka — the court climbing to the cool river junction when Kabul’s basin heated, ruling an empire that reached from Central Asia into India.',
            fa: 'در دورهٔ کوشانیان، کاپیسا به اوجش رسید. زائر چینی شوان‌زانگ، که در قرن هفتم از آنجا گذشت، ثبت می‌کند که بگرام در زمان شاه بزرگ کانیشکا پایتخت تابستانی کوشانیان بود — دربار به پیوندگاه خنک رودها می‌رفت وقتی حوضهٔ کابل گرم می‌شد، و بر امپراتوری‌ای فرمان می‌راند که از آسیای میانه تا هند می‌رسید.',
            ps: 'د کوشانیانو په دوره کې، کاپیسا خپل اوج ته ورسېده. چینایي زیارت کوونکی شوان‌زانګ، چې په اوومه پېړۍ کې له هغه ځایه تېر شو، ثبتوي چې بګرام د ستر پاچا کانيشکا په وخت کې د کوشانیانو دوبنۍ پلازمېنه وه — دربار د سیندونو یخ یوځای کېدو ته تللو کله چې د کابل حوضه ګرمه شوه، او پر یوې سترواکۍ یې واکمني کوله چې له منځنۍ اسیا څخه تر هنده رسېده.',
          },
          {
            en: 'What the summer capital gathered, the ground kept. Joseph Hackin’s excavations of 1936–40 opened Begram’s famous treasure rooms — Indian ivories, Chinese lacquer, Roman glass — the stored luxuries of the Silk Road crossing; the library’s own Begram story tells that chapter in full.',
            fa: 'آنچه پایتخت تابستانی گرد آورد، زمین نگه داشت. کاوش‌های ژوزف هاکن در ۱۹۳۶–۴۰ اتاق‌های گنج نامدار بگرام را گشود — عاج‌های هندی، لاک چینی، شیشهٔ رومی — تجمل‌های انبارشدهٔ گذرگاه راه ابریشم؛ داستان «بگرام» در همین کتابخانه آن فصل را به‌تمامی می‌گوید.',
            ps: 'هغه څه چې دوبنۍ پلازمېنې راټول کړل، ځمکې وساتل. د جوزف هاکن کېندنو په ۱۹۳۶–۴۰ کې د بګرام نامتو خزانه‌خونې پرانیستې — هندي عاج، چینایي لاک، رومي ښیښه — د وریښمو لارې د تېرېدو زېرمه شوي تجملونه؛ د دې کتابتون خپله د بګرام کیسه هغه څپرکی په بشپړه توګه وايي.',
          },
        ],
      },
      {
        heading: { en: 'Fire, and the long silence', fa: 'آتش، و سکوت دراز', ps: 'اور، او اوږده چوپتیا' },
        body: [
          {
            en: 'The main occupation of the site, Roman Ghirshman’s seasons showed, ran from the 2nd century BCE to the 2nd century CE. Then the record turns violent and uncertain. Iranica’s account notes the suggestion that the Sasanian king Shapur I devastated the city around 241 CE — and says plainly that this is by no means certain. What is surer is the end: final destruction came in the 5th century, probably at the hands of the Hephthalites.',
            fa: 'سکونت اصلی محوطه، چنان‌که فصل‌های رومن گیرشمن نشان داد، از قرن دوم پیش از میلاد تا قرن دوم میلادی بود. سپس سابقه خشن و نامطمئن می‌شود. گزارش ایرانیکا پیشنهاد ویرانی شهر به دست شاپور اول، شاه ساسانی، در حدود ۲۴۱ میلادی را یاد می‌کند — و آشکارا می‌گوید که این به هیچ‌وجه قطعی نیست. آنچه مطمئن‌تر است پایان است: ویرانی نهایی در قرن پنجم آمد، احتمالاً به دست هپتالیان.',
            ps: 'د ځای اصلي مېشتېدنه، لکه څنګه چې د رومن ګیرشمن فصلونو وښوده، له دویمې مخزېږد پېړۍ څخه تر دویمې میلادي پېړۍ پورې وه. بیا رېکارډ تاوتریخوالی او نامطمئن کېږي. د ایرانیکا راپور هغه وړاندیز یادوي چې ساساني پاچا لومړي شاپور ښار شاوخوا ۲۴۱ میلادي کې وران کړ — او په ښکاره وايي چې دا هېڅکله ډاډمنه نه ده. هغه څه چې ډاډمن دي پای دی: وروستی وراني په پینځمه پېړۍ کې راغی، شاید د هپتالیانو په لاس.',
          },
          {
            en: 'It has even been suggested — a suggestion only, printed as one — that Begram began as Alexandria-under-the-Caucasus, a city of Alexander the Great. No proof has settled it. The kingdom of Kapisa survives in its coins, its ivories, and a name the modern province still wears.',
            fa: 'حتی پیشنهاد شده است — پیشنهادی تنها، و همین‌گونه چاپ‌شده — که بگرام در آغاز اسکندریهٔ زیر قفقاز بوده است، شهری از اسکندر کبیر. هیچ دلیلی آن را قطعی نکرده است. پادشاهی کاپیسا در سکه‌هایش، عاج‌هایش، و نامی زنده است که ولایت امروزی هنوز بر خود دارد.',
            ps: 'حتی وړاندیز شوی — یوازې یو وړاندیز، او هماغسې چاپ شوی — چې بګرام په پیل کې د قفقاز لاندې اسکندریه وه، د ستر سکندر یو ښار. هېڅ ثبوت هغه نه دی ډاډمن کړی. د کاپیسا پادشاهي په خپلو سکو، عاجونو، او په هغه نوم کې ژوندۍ ده چې نننی ولایت یې لا پر ځان لري.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'Begram, 80.5 km north of Kabul at the junction of the Panjshir and Ghorband rivers, was recognised by Alfred Foucher in 1922 as ancient Kapisa.', fa: 'بگرام، ۸۰٫۵ کیلومتر شمال کابل در پیوندگاه رودهای پنجشیر و غوربند، در ۱۹۲۲ به دست آلفرد فوشه کاپیسای کهن شناخته شد.', ps: 'بګرام، د کابل په شمال کې ۸۰٫۵ کیلومتره لرې د پنجشېر او غوربند سیندونو په یوځای کېدو کې، په ۱۹۲۲ کې د الفریډ فوشه له خوا لرغونی کاپیسا وپېژندل شو.' },
        source: 'Encyclopaedia Iranica — BEGRĀM',
      },
      {
        text: { en: 'Coins of Eucratides carry the legend “Kavisiye nagaradevata” — the city god of Kapisa.', fa: 'سکه‌های اوکراتیدس نوشتهٔ «کاویسیه ناگارادواتا» را دارند — خدای شهر کاپیسا.', ps: 'د یوکراتیدس سکې «کاویسیه ناګارادېواتا» لیکنه لري — د کاپیسا د ښار خدای.' },
        source: 'Encyclopaedia Iranica — BEGRĀM',
      },
      {
        text: { en: 'Xuanzang records Begram as the Kushan summer capital under Kanishka; the city’s final destruction came in the 5th century, probably by the Hephthalites.', fa: 'شوان‌زانگ بگرام را پایتخت تابستانی کوشانیان در زمان کانیشکا ثبت می‌کند؛ ویرانی نهایی شهر در قرن پنجم آمد، احتمالاً به دست هپتالیان.', ps: 'شوان‌زانګ بګرام د کانيشکا په وخت کې د کوشانیانو دوبنۍ پلازمېنه ثبتوي؛ د ښار وروستی وراني په پینځمه پېړۍ کې راغی، شاید د هپتالیانو له خوا.' },
        source: 'Encyclopaedia Iranica — BEGRĀM',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — BEGRĀM', url: 'https://www.iranicaonline.org/articles/begram-the-site-of-ancient-kapisa-is-located-80/' },
      { label: 'Ancient Kapisa — reference article', url: 'https://en.wikipedia.org/wiki/Ancient_Kapisa' },
    ],
    credits: [
      'Hero photograph (bronze Serapis from Begram, Musée Guimet): World Imaging — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section photograph (ivory griffin from Begram, Musée Guimet): Åge Hojem, NTNU Vitenskapsmuseet — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['begram', 'panjshir-emeralds', 'gandharan-art'],
  },
{
    slug: 'kandahar-three-foundings',
    sections: [
      {
        heading: { en: 'A fortified city before any founder', fa: 'شهری دژدار پیش از هر بنیادگذار', ps: 'له هر بنسټګر څخه مخکې یو کلابند ښار' },
        body: [
          {
            en: 'West of the modern city, about four miles out, a long ruined mound marks Old Kandahar. Long before any famous founder, this was already a fortified city: the excavated evidence puts a walled settlement here probably between about 1000 and 750 BC, with the pottery favouring a date around 700 BC. Kandahar is not a city that was founded once. It is a place that kept being founded.',
            fa: 'در غرب شهر امروز، حدود چهار مایل بیرون، تپه‌ای ویران و دراز قندهار کهنه را نشانه می‌کند. بسیار پیش از هر بنیادگذار نامداری، اینجا از پیش شهری دژدار بود: شواهد کاوش‌شده سکونتگاهی دیواردار را اینجا احتمالاً میان حدود ۱۰۰۰ و ۷۵۰ پیش از میلاد می‌گذارد، با سفال‌هایی که تاریخی حدود ۷۰۰ پیش از میلاد را ترجیح می‌دهند. قندهار شهری نیست که یک بار بنیاد شده باشد. جایی است که پیوسته بنیاد می‌شده است.',
            ps: 'د نني ښار په لوېدیځ کې، شاوخوا څلور میله لرې، یوه اوږده ورانه غونډۍ زوړ کندهار په نښه کوي. له هر نامتو بنسټګر څخه ډېر مخکې، دا له پخوا څخه یو کلابند ښار و: کېندل شوي شواهد دلته دېوال لرونکی مېشتځای احتمالاً د شاوخوا ۱۰۰۰ او ۷۵۰ مخزېږد ترمنځ ږدي، خټین لوښي شاوخوا ۷۰۰ مخزېږد نېټه غوره کوي. کندهار هغه ښار نه دی چې یو ځل جوړ شوی وي. هغه ځای دی چې تل جوړېده.',
          },
        ],
        image: {
          src: worldMedia('kandahar-three-foundings/s1.webp'),
          credit: P('Karla Marshall', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Old_Kandahar_city.jpg'),
          caption: {
            en: 'Kandahar today, spread east of the old site under the same mountains (photograph by Karla Marshall).',
            fa: 'قندهار امروز، گسترده در شرق مکان کهن زیر همان کوه‌ها (عکس از کارلا مارشال).',
            ps: 'کندهار نن، د زاړه ځای په ختیځ کې تر هماغو غرونو لاندې خپور (د کارلا مارشال عکس).',
          },
        },
      },
      {
        heading: { en: 'Three names, three founders', fa: 'سه نام، سه بنیادگذار', ps: 'درې نومونه، درې بنسټګر' },
        body: [
          {
            en: 'Even the name is argued over, and the argument has three sides. The first derives “Kandahar” from Gandhara, the ancient kingdom of the north-west: scholars including Warwick Ball, C. Edmund Bosworth and S. W. Helms have favoured this line, and the medieval geographer al-Masudi wrote of Gandharians living on the Arghastan River, in Kandahar’s own country. On this reading, the city’s name is a memory of Gandhara carried south.',
            fa: 'حتی نام نیز محل جدل است، و آن جدل سه سو دارد. نخست «قندهار» را از گندهارا می‌گیرد، پادشاهی باستانی شمال‌غرب: پژوهشگرانی از جمله وارویک بال، سی. ادموند بوسورث و اس. دبلیو. هلمز این خط را ترجیح داده‌اند، و جغرافی‌دان سده‌های میانه، مسعودی، از گندهارایی‌هایی نوشته که بر رود ارغستان، در سرزمین خود قندهار، می‌زیستند. بر این خوانش، نام شهر خاطره‌ای از گندهاراست که به جنوب برده شده است.',
            ps: 'حتی نوم هم جنجالي دی، او هغه جنجل درې اړخونه لري. لومړی «کندهار» له ګندهارا څخه اخلي، د شمال‌لوېدیځ لرغونی پادشاهي: څېړونکو لکه وارویک بال، سي. اډمونډ بوسورت او اس. ډبلیو. هلمز دا کرښه غوره کړې، او منځنیو پېړیو جغرافیه‌پوه مسعودي د ګندهارایانو په اړه لیکلي چې د ارغستان پر سیند، د کندهار په خپله خاوره کې، اوسېدل. په دې لوست کې، د ښار نوم د ګندهارا یو یاد دی چې سوېل ته وړل شوی دی.',
          },
          {
            en: 'The second side names Alexander: Kandahar from Iskandar, the conqueror’s name in the east. It is the most popular of the three — and the Concise Oxford Dictionary of World Place Names judges it less plausible than the Gandhara line. The third side, proposed by Ernst Herzfeld, derives the name from Gondophares, the Indo-Parthian king, through a form like “Gundopharron”; modern historians find that one implausible too. Three founders, three etymologies, no verdict: this page prints the contest, not a winner.',
            fa: 'سوی دوم اسکندر را نام می‌برد: قندهار از اسکندر، نام فاتح در شرق. این محبوب‌ترین هر سه است — و فرهنگ فشردهٔ نام‌های جاهای جهان آکسفورد آن را کم‌محتمل‌تر از خط گندهارا می‌داند. سوی سوم، پیشنهاد ارنست هرتسفلد، نام را از گوندوفارس، شاه هندوپارتی، از راه شکلی چون «گوندوفارون» می‌گیرد؛ تاریخ‌نگاران امروز آن را نیز نامحتمل می‌یابند. سه بنیادگذار، سه ریشه‌شناسی، بی‌هیچ رأی: این صفحه رقابت را چاپ می‌کند، نه برنده‌ای را.',
            ps: 'دویم اړخ سکندر نوموي: کندهار له سکندر څخه، په ختیځ کې د فاتح نوم. دا د درېیو تر ټولو مشهور دی — او د نړۍ د ځای‌نومونو اکسفورډ لنډ قاموس هغه د ګندهارا له کرښې څخه کم‌احتمال بولي. درېیم اړخ، د ارنسټ هرڅفلډ وړاندیز، نوم له ګوندوفارس، د هندوپارتي پاچا، څخه د «ګوندوفارون» په څېر بڼې له لارې اخلي؛ ننني تاریخپوهان هغه هم نامحتمل بولي. درې بنسټګر، درې ریښه‌پېژندنې، هېڅ پرېکړه نشته: دا پاڼه سیالي چاپوي، نه ګټونکی.',
          },
        ],
      },
      {
        heading: { en: 'Alexander’s refounding, and the long afterlife', fa: 'بازبنیاد اسکندر، و زندگی دراز پس از آن', ps: 'د سکندر بیا بنسټ، او اوږد وروسته ژوند' },
        body: [
          {
            en: 'What Alexander certainly did here is narrower than the legend. In 330–329 BC a Greek city, Alexandria Arachosia, was founded on the site of an Achaemenid fortress at Kandahar. Yet the honest record has a gap in it: none of the five main ancient writers on Alexander mentions the foundation. Later geographers — Isidore, Ptolemy, Pliny — name the city, and the sound conclusion is that Alexander probably ordered the refounding in late 330 BC as he passed through Arachosia. Probably is the word the evidence earns.',
            fa: 'آنچه اسکندر بی‌گمان اینجا کرد باریک‌تر از افسانه است. در ۳۳۰–۳۲۹ پیش از میلاد شهری یونانی، اسکندریهٔ اراکوزیا، بر جای دژ هخامنشی در قندهار بنیاد شد. اما سند صادقانه شکافی دارد: هیچ‌یک از پنج نویسندهٔ اصلی باستان دربارهٔ اسکندر از آن بنیاد یاد نمی‌کند. جغرافی‌دانان بعدی — ایزیدور، بطلمیوس، پلینی — شهر را نام می‌برند، و نتیجهٔ درست این است که اسکندر احتمالاً در اواخر ۳۳۰ پیش از میلاد، هنگامی که از اراکوزیا می‌گذشت، دستور بازبنیاد را داد. «احتمالاً» واژه‌ای است که شواهد سزاوار آن است.',
            ps: 'هغه څه چې سکندر په یقین دلته وکړل له افسانې څخه تنګ دي. په ۳۳۰–۳۲۹ مخزېږد کې یو یوناني ښار، د اراکوزیا سکندریه، په کندهار کې د یوه هخامنشي سنګر پر ځای جوړ شو. خو رښتینی سند پکې یو تش ځای لري: د سکندر په اړه هېڅ یوه له پنځو اصلي لرغونو لیکوالانو له دې بنسټ څخه یادونه نه ده کړې. وروستیو جغرافیه‌پوهانو — ایزیدور، بطلمیوس، پلیني — ښار نومولی، او سم پایله دا ده چې سکندر احتمالاً د ۳۳۰ مخزېږد په وروستیو کې، کله چې له اراکوزیا څخه تېرېده، د بیا بنسټ امر کړی و. «احتمالاً» هغه ټکی دی چې شواهد یې وړ دي.',
          },
          {
            en: 'The old city lived on for two thousand years more, until Nadir Shah of Persia sacked it in 1738 and the population shifted east — to the ground where, nine years later, Ahmad Shah Durrani would draw his planned capital. The mound of Old Kandahar, the Greek Alexandria, and the Durrani capital are three foundings of one city, layered in a few miles of plain.',
            fa: 'شهر کهن دو هزار سال دیگر نیز زیست، تا نادر شاه فارس در ۱۷۳۸ آن را غارت کرد و مردم به شرق کوچیدند — به زمینی که نه سال بعد احمد شاه درانی پایتخت نقشه‌کشیده‌اش را بر آن می‌کشید. تپهٔ قندهار کهنه، اسکندریهٔ یونانی، و پایتخت درانی سه بنیاد یک شهرند، لایه‌لایه در چند مایل دشت.',
            ps: 'زوړ ښار دوه زره کاله نور هم وژونده، تر هغه چې د فارس نادر شاه په ۱۷۳۸ کې هغه لوټ کړ او خلک ختیځ ته ولېږدېدل — هغې ځمکې ته چې نهه کاله وروسته احمد شاه دراني خپله نقشه شوې پلازمېنه پرې کښله. د زوړ کندهار غونډۍ، یوناني سکندریه، او دراني پلازمېنه د یوه ښار درې بنسټونه دي، په څو میله ډاګ کې پرت پرت.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'A fortified city stood at Old Kandahar probably by c. 1000–750 BC; its ruins lie about 4 miles (6.5 km) west of the modern city.', fa: 'شهری دژدار در قندهار کهنه احتمالاً تا حدود ۱۰۰۰–۷۵۰ پیش از میلاد برپا بود؛ ویرانه‌هایش حدود ۴ مایل (۶٫۵ کیلومتر) در غرب شهر امروز است.', ps: 'یو کلابند ښار په زوړ کندهار کې احتمالاً تر شاوخوا ۱۰۰۰–۷۵۰ مخزېږد پورې ولاړ و؛ کنډوالې یې د نني ښار په لوېدیځ کې شاوخوا ۴ میله (۶٫۵ کیلومتره) لرې دي.' },
        source: 'Kandahar — reference article (Name and history sections)',
      },
      {
        text: { en: 'The name Kandahar has three rival derivations — Gandhara (favoured by Ball, Bosworth and Helms), Alexander/Iskandar (judged less plausible by the Concise Oxford Dictionary of World Place Names), and Herzfeld’s Gondophares (found implausible by modern historians).', fa: 'نام قندهار سه ریشه‌شناسی رقیب دارد — گندهارا (ترجیح بال، بوسورث و هلمز)، اسکندر (که فرهنگ فشردهٔ آکسفورد کم‌محتمل‌ترش می‌داند)، و گوندوفارس هرتسفلد (که تاریخ‌نگاران امروز نامحتلش می‌یابند).', ps: 'کندهار نوم درې سیالې ریښې لري — ګندهارا (د بال، بوسورت او هلمز غوره)، سکندر (چې اکسفورډ لنډ قاموس یې کم‌احتمال بولي)، او د هرڅفلډ ګوندوفارس (چې ننني تاریخپوهان یې نامحتمل بولي).' },
        source: 'Kandahar — reference article (Name section)',
      },
      {
        text: { en: 'Alexandria Arachosia was founded in 330–329 BC on an Achaemenid fortress, though none of the five main Alexander writers mentions it; Isidore, Ptolemy and Pliny name the city.', fa: 'اسکندریهٔ اراکوزیا در ۳۳۰–۳۲۹ پیش از میلاد بر دژی هخامنشی بنیاد شد، هرچند هیچ‌یک از پنج نویسندهٔ اصلی اسکندر از آن یاد نمی‌کند؛ ایزیدور، بطلمیوس و پلینی شهر را نام می‌برند.', ps: 'د اراکوزیا سکندریه په ۳۳۰–۳۲۹ مخزېږد کې پر یوه هخامنشي سنګر جوړه شوه، که څه هم د سکندر هېڅ یوه له پنځو اصلي لیکوالانو ترې یادونه نه ده کړې؛ ایزیدور، بطلمیوس او پلیني ښار نوموي.' },
        source: 'Alexandria of the Arachosians — reference article',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Britannica — Kandahar', url: 'https://www.britannica.com/place/Kandahar' },
      { label: 'Kandahar — reference article', url: 'https://en.wikipedia.org/wiki/Kandahar' },
      { label: 'Alexandria of the Arachosians — reference article', url: 'https://en.wikipedia.org/wiki/Alexandria_of_the_Arachosians' },
    ],
    credits: [
      'Hero photograph (ruins of Old Kandahar’s citadel in 1881): Sir Benjamin Simpson — Public domain — via Wikimedia Commons.',
      'Section photograph (Kandahar today, from the air): Karla Marshall — Public domain — via Wikimedia Commons.',
    ],
    related: ['shrine-of-the-cloak', 'ahmad-shah-capital-tomb', 'chilzina'],
  },
  {
    slug: 'zunbils-of-zabulistan',
    sections: [
      {
        heading: { en: 'The land of Rostam — legend first', fa: 'سرزمین رستم — نخست افسانه', ps: 'د رستم خاوره — لومړی افسانه' },
        body: [
          {
            en: 'Every Afghan schoolchild meets Zabulistan first in a story: in the Shahnameh, the great Persian epic, Zabul is the homeland of Rostam, the mightiest of heroes. That is legend — the epic’s geography, cherished and retold for a thousand years — and this page labels it as such before it begins. The land behind the legend is real enough: the high country between Ghazni and Kandahar, which took the name Zabul and keeps it today as a province of Afghanistan.',
            fa: 'هر شاگرد افغان زابلستان را نخست در داستانی می‌شناسد: در شاهنامه، حماسهٔ بزرگ فارسی، زابل زادگاه رستم است، نیرومندترین پهلوانان. آن افسانه است — جغرافیای حماسه، هزار سال گرامی داشته و بازگو شده — و این صفحه پیش از آغاز همان‌گونه نشاندارش می‌کند. سرزمین پشت افسانه به‌اندازهٔ کافی واقعی است: بلندی‌های میان غزنی و قندهار، که نام زابل را گرفت و امروز آن را به‌عنوان ولایتی از افغانستان نگه می‌دارد.',
            ps: 'هر افغان زده‌کوونکی زابلستان لومړی په یوه کیسه کې پېژني: په شاهنامه کې، د فارس په لویه حماسه کې، زابل د رستم ټاټوبی دی، د اتلانو تر ټولو ځواکمن. هغه افسانه ده — د حماسې جغرافیه، زر کاله ګرامي ساتل شوې او بیا ویل شوې — او دا پاڼه مخکې له پیل څخه هغه هماغسې په نښه کوي. د افسانې تر شا خاوره په کافي اندازه رښتیا ده: د غزني او کندهار ترمنځ لوړې ځمکې، چې زابل نوم یې واخیست او نن یې د افغانستان د یوه ولایت په توګه ساتي.',
          },
        ],
      },
      {
        heading: { en: 'A dynasty between empires', fa: 'دودمانی میان امپراتوری‌ها', ps: 'د سترواکیو ترمنځ یوه کورنۍ' },
        body: [
          {
            en: 'The historical Zunbils ruled this country for about two centuries, roughly 680 to 870. Their founder, by the dynasty’s own record, was Rutbil, a brother of the Turk Shahi king of Kabul. Their capitals were Ghazni and Zamindawar, and at their widest their lands ran from Zaranj in the west to Kabulistan in the north-east, taking in Bost and al-Rukhkhaj — the whole hinge between Iran, India and the steppe.',
            fa: 'زونبیل‌های تاریخی حدود دو قرن بر این سرزمین فرمان راندند، تقریباً ۶۸۰ تا ۸۷۰. بنیادگذارشان، به سند خود دودمان، روتبیل بود، برادر شاه ترک‌شاهی کابل. پایتخت‌هایشان غزنی و زمینداور بود، و در گسترده‌ترین حال سرزمین‌هایشان از زرنج در غرب تا کابلستان در شمال‌شرق می‌رسید، و بُست و الرخج را در بر می‌گرفت — تمام لولای میان ایران، هند و استپ.',
            ps: 'تاریخي زونبیلانو شاوخوا دوه پېړۍ پر دې خاوره واکمني وکړه، نږدې ۶۸۰ تر ۸۷۰ پورې. بنسټګر یې، د کورنۍ په خپل سند، روتبیل و، د کابل د ترک‌شاهي پاچا ورور. پلازمېنې یې غزني او زمینداور وې، او په پراخه بڼه کې یې خاورې له لوېدیځ کې له زرنج څخه تر شمال‌ختیځ کې تر کابلستان پورې رسېدې، بست او الرخج یې هم نیول — د ایران، هند او دښتې ترمنځ ټول چول.',
          },
          {
            en: 'Their royal title tells where they came from. “Zunbil” renders the Middle Persian Zūn-dātbar — “Zun the Justice-giver” — the name of the god, or the office, in whose name they ruled. Their coins, struck in silver, carry the king’s bust with legends in Brahmi and in Greek letters: a court speaking to every world it bordered.',
            fa: 'عنوان شاهی‌شان می‌گوید از کجا آمده بودند. «زونبیل» برگردان فارسی میانهٔ زون‌داتبر است — «زون، دهندهٔ داد» — نام خدا، یا منصب، که به نامش فرمان می‌راندند. سکه‌هایشان، ضرب‌شده در نقره، پیکر شاه را با نوشته‌هایی به براهمی و به حروف یونانی دارد: درباری که با هر جهانی که هم‌مرزش بود سخن می‌گفت.',
            ps: 'د دوی شاهي لقب وايي چې له کومه راغلي وو. «زونبیل» د منځني فارس زون‌داتبر ژباړه ده — «زون، د عدالت ورکوونکی» — د هغه خدای، یا منصب، نوم چې په نوم یې واکمني کوله. سکې یې، په سپینو زرو وهل شوې، د پاچا څېره له براهمي او یوناني تورو لیکنو سره لري: یو دربار چې له هرې نړۍ سره یې خبرې کولې چې پوله یې ورسره وه.',
          },
        ],
        image: {
          src: worldMedia('zunbils-of-zabulistan/s1.webp'),
          credit: P('B. Neubacher', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Tang-i_Safedak_inscription.jpg'),
          caption: {
            en: 'The Tang-i Safedak inscription of 714–15, cut for Alkhis, lord of Ghazni, in the Zunbils’ last century.',
            fa: 'کتیبهٔ تنگ صفدک از ۷۱۴–۱۵، تراشیده برای الخیس، خداوند غزنی، در واپسین قرن زونبیل‌ها.',
            ps: 'د تنګ صفدک لیکنه له ۷۱۴–۱۵ څخه، د الخیس لپاره توږل شوې، د غزني څښتن، د زونبیلانو په وروستۍ پېړۍ کې.',
          },
        },
      },
      {
        heading: { en: 'The god nobody can name', fa: 'خدایی که هیچ‌کس نامش را نمی‌داند', ps: 'هغه خدای چې هېڅوک یې نوم نه پېژني' },
        body: [
          {
            en: 'Who the Zunbils were, and what Zun was, scholars still dispute — and the dispute is the honest content of this section. The dynasty’s own origins and identity are argued over in the literature (Minhas and Ahmad surveyed the question in 2016). The god has been read as the sun: Shoshin Kuwayama set the Zunbils’ cult against the Turk Shahis’ as sun against moon. André Wink’s reading differs; others, following Schaeder and Sims-Williams, have linked Zun to Zurvan, the Iranian god of time. A dynasty that defied empires left its own heaven unsolved.',
            fa: 'این‌که زونبیل‌ها که بودند، و زون چه بود، پژوهشگران هنوز بر سرش جدل دارند — و آن جدل محتوای صادقانهٔ این بخش است. ریشه و هویت خود دودمان در ادبیات محل بحث است (منهاس و احمد در ۲۰۱۶ آن پرسش را بررسی کردند). خدا را خورشید خوانده‌اند: شوشین کوایاما آیین زونبیل‌ها را در برابر ترک‌شاهی‌ها چون خورشید در برابر ماه گذاشت. خوانش آندره وینک دیگر است؛ دیگران، پیرو شدر و سیمز-ویلیامز، زون را به زروان، خدای ایرانی زمان، پیوسته‌اند. دودمانی که امپراتوری‌ها را به چالش کشید آسمان خودش را ناگشوده گذاشت.',
            ps: 'دا چې زونبیلان څوک وو، او زون څه و، څېړونکي لا هم پرې جنجال کوي — او هغه جنجال د دې برخې رښتینې منځپانګه ده. د کورنۍ خپلې ریښې او هویت په ادبیاتو کې د بحث وړ دي (منهاس او احمد په ۲۰۱۶ کې هغه پوښتنه وڅېړله). خدای لمر لوستل شوی: شوشین کوایاما د زونبیلانو آیین د ترک‌شاهیانو پر وړاندې لکه لمر د سپوږمۍ پر وړاندې کېښود. د اندرې وینک لوست بل دی؛ نورو، د شدر او سیمز-ویلیامز په پیروۍ، زون له زروان، د وخت له ایراني خدای، سره تړلی دی. یوې کورنۍ چې سترواکۍ یې وننګولې خپل اسمان یې ناحل پرېښود.',
          },
        ],
      },
      {
        heading: { en: 'Two centuries of resistance', fa: 'دو قرن ایستادگی', ps: 'دوه پېړۍ مقاومت' },
        body: [
          {
            en: 'The Zunbils’ fame in the chronicles is endurance. Arab armies pushed into Zabulistan from 643, and — in Wink’s summary — met opposition there until 870. In 698 an Arab expedition remembered as the “Army of Destruction” was itself destroyed in these hills. Tribute was paid only intermittently; the mountains mostly kept their own kings. The wider world noticed: the Korean monk Hyecho, travelling the Buddhist roads, visited Zabulistan in 726 and wrote down what he saw.',
            fa: 'نام زونبیل‌ها در سالنامه‌ها پایداری است. لشکرهای عرب از ۶۴۳ به زابلستان تاختند، و — در خلاصهٔ وینک — تا ۸۷۰ آنجا با مخالفت روبه‌رو شدند. در ۶۹۸ لشکری عرب که «لشکر نابودی» به یاد مانده خودش در این تپه‌ها نابود شد. باج تنها گهگاه پرداخته می‌شد؛ کوه‌ها بیشتر شاهان خودشان را نگه می‌داشتند. جهان گسترده‌تر متوجه شد: راهب کره‌ای هیه‌چو، در سفر بر راه‌های بودایی، در ۷۲۶ از زابلستان دیدن کرد و آنچه دید نوشت.',
            ps: 'د زونبیلانو نوم په تاریخونو کې ټینګښت دی. عرب لښکرې له ۶۴۳ څخه زابلستان ته ورننوتې، او — د وینک په لنډیز کې — تر ۸۷۰ پورې هلته له مخالفت سره مخ شوې. په ۶۹۸ کې یوه عرب لښکرکښي چې «د نابودۍ لښکر» په نوم یاده شوه پخپله په دې غونډیو کې نابوده شوه. باج یوازې کله کله ورکول کېده؛ غرونو ډېر خپل پاچاهان ساتل. پراخې نړۍ پام وکړ: کوریایي راهب هیه‌چو، د بودایي لارو په سفر کې، په ۷۲۶ کې له زابلستان څخه لیدنه وکړه او هغه څه یې ولیکل چې ولیدل.',
          },
          {
            en: 'The end came from the east, and even the end is dated two ways. The Saffarid record says Ya‘qub the Coppersmith had vanquished the Zunbils by 865. The dynasty’s own article closes its rule with the Saffarid conquest by 870. Both are printed: by 865 the Zunbils were beaten; by 870 their rule was over. Zabul itself lived on as a name — in 1963 it was made a separate province from Kandahar, the modern heir of Zabulistan.',
            fa: 'پایان از شرق آمد، و حتی پایان دو گونه تاریخ دارد. سند صفاری می‌گوید یعقوب مسگر تا ۸۶۵ زونبیل‌ها را شکست داده بود. مقالهٔ خود دودمان فرمانروایی‌اش را با فتح صفاری تا ۸۷۰ می‌بندد. هر دو چاپ شده‌اند: تا ۸۶۵ زونبیل‌ها شکست خورده بودند؛ تا ۸۷۰ فرمانروایی‌شان پایان یافته بود. خود زابل به‌عنوان نام زیست — در ۱۹۶۳ از قندهار جدا و ولایتی مستقل شد، وارث امروزین زابلستان.',
            ps: 'پای له ختیځ څخه راغی، او حتی پای دوه ډوله نېټه لري. صفاري سند وايي یعقوب مسګر تر ۸۶۵ پورې زونبیلان مات کړي وو. د کورنۍ خپله لیکنه واکمني یې تر ۸۷۰ پورې په صفاري فتح بندوي. دواړه چاپ شوي: تر ۸۶۵ پورې زونبیلان مات شوي وو؛ تر ۸۷۰ پورې یې واکمني پای ته رسېدلې وه. پخپله زابل د یوه نوم په توګه وژونده — په ۱۹۶۳ کې له کندهار څخه جلا او خپلواک ولایت شو، د زابلستان نننی وارث.',
          },
        ],
      },
    ],
    facts: [
      {
        text: { en: 'The Zunbils ruled c. 680–870 from Ghazni and Zamindawar; their founder Rutbil was a brother of the Turk Shahi king, and their title comes from Middle Persian Zūn-dātbar, “Zun the Justice-giver”.', fa: 'زونبیل‌ها حدود ۶۸۰–۸۷۰ از غزنی و زمینداور فرمان راندند؛ بنیادگذارشان روتبیل برادر شاه ترک‌شاهی بود، و عنوانشان از فارسی میانهٔ زون‌داتبر، «زون، دهندهٔ داد»، می‌آید.', ps: 'زونبیلانو شاوخوا ۶۸۰–۸۷۰ له غزني او زمینداور څخه واکمني وکړه؛ بنسټګر یې روتبیل د ترک‌شاهي پاچا ورور و، او لقب یې له منځني فارس زون‌داتبر، «زون، د عدالت ورکوونکی»، څخه راځي.' },
        source: 'Zunbils — reference article',
      },
      {
        text: { en: 'Arab armies met opposition in Zabulistan from 643 to 870, and the “Army of Destruction” was defeated in 698; tribute was paid only intermittently.', fa: 'لشکرهای عرب از ۶۴۳ تا ۸۷۰ در زابلستان با مخالفت روبه‌رو شدند، و «لشکر نابودی» در ۶۹۸ شکست خورد؛ باج تنها گهگاه پرداخته می‌شد.', ps: 'عرب لښکرې له ۶۴۳ تر ۸۷۰ پورې په زابلستان کې له مخالفت سره مخ شوې، او «د نابودۍ لښکر» په ۶۹۸ کې مات شو؛ باج یوازې کله کله ورکول کېده.' },
        source: 'Zunbils — reference article, citing André Wink',
      },
      {
        text: { en: 'The Zunbils’ end is dated two ways in the sources: vanquished by Ya‘qub by 865 (Saffarid record), their rule ended by the Saffarid conquest by 870 (the dynasty’s article).', fa: 'پایان زونبیل‌ها در منابع دو گونه تاریخ دارد: تا ۸۶۵ به دست یعقوب شکست‌خورده (سند صفاری)، فرمانروایی‌شان تا ۸۷۰ با فتح صفاری پایان‌یافته (مقالهٔ دودمان).', ps: 'د زونبیلانو پای په سرچینو کې دوه ډوله نېټه لري: تر ۸۶۵ پورې د یعقوب لخوا مات شوي (صفاري سند)، واکمني یې تر ۸۷۰ پورې په صفاري فتح پای ته رسېدلې (د کورنۍ لیکنه).' },
        source: 'Saffarid dynasty — reference article; Zunbils — reference article',
      },
    ],
    sources: [
      { label: 'Zunbils — reference article', url: 'https://en.wikipedia.org/wiki/Zunbils' },
      { label: 'Saffarid dynasty — reference article', url: 'https://en.wikipedia.org/wiki/Saffarid_dynasty' },
    ],
    credits: [
      'Hero photograph (silver coin of Vakhu Deva, c. 720 CE): CNG Coins — CC BY-SA 3.0 — via Wikimedia Commons.',
      'Section photograph (the Tang-i Safedak inscription, 714–15): B. Neubacher — Public domain — via Wikimedia Commons.',
    ],
    related: ['zaranj-and-yaqub', 'qalat-e-ghilji', 'mahmud-of-ghazni'],
  },
  {
    slug: 'zaranj-and-yaqub',
    sections: [
      {
        heading: { en: 'A name that moved', fa: 'نامی که جابه‌جا شد', ps: 'یو نوم چې ولېږدېده' },
        body: [
          {
            en: 'Zaranj, the flat desert city of Nimruz on the Iranian border, carries one of the oldest names in the east. It comes from Old Persian Zranka, which the Greeks wrote as Drangiana; the Zaranj article also records a reading of the name as “waterland”, for the lakes and marshes where the Helmand River dies. But the name has moved house. The Achaemenid Zranka of 2,500 years ago stood, almost certainly, at Dahan-e Gholaman — across the modern border, south-east of Zabol in Iran. The name later transferred to new centres, and finally to this city. So this page makes no “2,500-year-old city” claim for modern Zaranj: the name is that old; the ground is younger.',
            fa: 'زرنج، شهر تخت بیابانی نیمروز بر مرز ایران، یکی از کهن‌ترین نام‌های شرق را دارد. از پارسی باستانِ زرنکه می‌آید، که یونانی‌ها درنگیه نوشتند؛ مقالهٔ زرنج خوانشی از نام را نیز چون «سرزمین آب» ثبت می‌کند، برای دریاچه‌ها و نیزارهایی که رود هلمند در آن‌ها می‌میرد. اما نام خانه عوض کرده است. زرنکهٔ هخامنشی ۲٬۵۰۰ سال پیش، تقریباً به‌یقین، در دهان غلامان ایستاده بود — آن سوی مرز امروز، در جنوب‌شرق زابل در ایران. نام بعداً به مرکزهای نو منتقل شد، و سرانجام به این شهر. پس این صفحه برای زرنج امروز دعوای «شهر ۲٬۵۰۰ ساله» نمی‌کند: نام آن‌قدر کهن است؛ زمین جوان‌تر است.',
            ps: 'زرنج، د نیمروز د ایران پر پوله باندې پروت دښتي ښار، په ختیځ کې یو له تر ټولو زړو نومونو څخه لري. هغه له زاړه فارس زرنکه څخه راځي، چې یونانیانو درنګیه ولیکه؛ د زرنج لیکنه د نوم یو لوست د «اوبو خاوره» په توګه هم ثبتوي، د هغو جهیلونو او جبو لپاره چې هلمند سیند پکې مري. خو نوم کور بدل کړی دی. د ۲۵۰۰ کلونو وړاندې هخامنشي زرنکه، نږدې په یقین، په دهان غلامان کې ولاړه وه — د نن له پولې هاخوا، په ایران کې د زابل په سوېل‌ختیځ کې. نوم وروسته نویو مرکزونو ته ولېږدېده، او په پای کې دې ښار ته. نو دا پاڼه د نني زرنج لپاره د «۲۵۰۰ کلن ښار» دعوا نه کوي: نوم هومره زوړ دی؛ ځمکه ځوانه ده.',
          },
        ],
      },
      {
        heading: { en: 'The city the river left', fa: 'شهری که رود رهایش کرد', ps: 'هغه ښار چې سیند پرېښود' },
        body: [
          {
            en: 'The medieval Zaranj stood at Nad-e Ali, some 4.4 kilometres north of the modern city. The Arab geographers tell how it was born from a failure of water: Ram Shahristan, the older centre, lost its canal supply when its dam broke, and its people walked three days’ march into the desert and founded Zaranj in its place. In a land where rivers wander, cities follow the water or die. Muslim rule reached the region in 652, and Zaranj became the capital of Sistan — until a local boy remade it into the capital of an empire.',
            fa: 'زرنج سده‌های میانه در نادعلی ایستاده بود، حدود ۴٫۴ کیلومتر در شمال شهر امروز. جغرافی‌دانان عرب می‌گویند چگونه از ناکامی آب زاده شد: رام‌شهرستان، مرکز کهن‌تر، هنگامی که بندش شکست آب کانالش را از دست داد، و مردمش سه روز راه در بیابان رفتند و زرنج را به جایش بنیاد کردند. در سرزمینی که رودها سرگردان‌اند، شهرها یا آب را دنبال می‌کنند یا می‌میرند. فرمانروایی مسلمانان در ۶۵۲ به منطقه رسید، و زرنج پایتخت سیستان شد — تا پسری محلی آن را به پایتخت امپراتوری بدل کرد.',
            ps: 'د منځنیو پېړیو زرنج په نادعلي کې ولاړ و، د نني ښار په شمال کې شاوخوا ۴٫۴ کیلومتره لرې. عرب جغرافیه‌پوهان وايي چې هغه څنګه د اوبو له ناکامۍ څخه وزېږېده: رام شهرستان، زوړ مرکز، کله چې یې بند مات شو خپلې کانالي اوبه یې له لاسه ورکړې، او خلکو یې درې ورځې مزل په دښته کې وکړ او زرنج یې پر ځای جوړ کړ. په هغه خاوره کې چې سیندونه ګرځي، ښارونه یا اوبه تعقیبوي یا مري. د مسلمانانو واک په ۶۵۲ کې سیمې ته ورسېد، او زرنج د سیستان پلازمېنه شوه — تر هغه چې یوه سیمه‌ییز هلک هغه د یوې سترواکۍ پلازمېنه کړه.',
          },
        ],
      },
      {
        heading: { en: 'The coppersmith', fa: 'مسگر', ps: 'مسګر' },
        body: [
          {
            en: 'Ya‘qub ibn al-Layth was born in 840 in Karnin, a village east of Zaranj and west of Bost, and he began life at a craftsman’s bench: a coppersmith, a ṣaffār — the trade that gave his dynasty its name, the Saffarids. From the bench he rose to lead a war-band, then an army, then a state. In 861 he took power with Zaranj as his capital, founding a dynasty that lasted until 1002 and is counted among the first indigenous Persian dynasties to emerge after the Islamic conquest.',
            fa: 'یعقوب بن لیث در ۸۴۰ در قرنین زاده شد، روستایی در شرق زرنج و غرب بُست، و زندگی را بر نیمکت پیشه‌وری آغاز کرد: مسگری، صفّار — پیشه‌ای که نام دودمانش را داد، صفاریان. از نیمکت برخاست تا گروهی جنگی را رهبری کند، سپس لشکری را، سپس دولتی را. در ۸۶۱ با زرنج به‌عنوان پایتختش قدرت را گرفت، و دودمانی بنیاد کرد که تا ۱۰۰۲ دوام آورد و از نخستین دودمان‌های بومی فارسی شمرده می‌شود که پس از فتح اسلامی سر برآوردند.',
            ps: 'یعقوب بن لیث په ۸۴۰ کې په قرنین کې وزېږېد، یو کلی د زرنج په ختیځ او د بست په لوېدیځ کې، او ژوند یې د یوه کسبګر په میز پیل کړ: مسګر، صفّار — هغه کسب چې کورنۍ ته یې نوم ورکړ، صفاریان. له میز څخه راپورته شو چې یوه جنګي ډله رهبري کړي، بیا یو لښکر، بیا یو دولت. په ۸۶۱ کې یې واک واخیست او زرنج یې پلازمېنه وه، یوه کورنۍ یې جوړه کړه چې تر ۱۰۰۲ پورې یې دوام وکړ او د اسلامي فتحې وروسته له لومړیو سیمه‌ییزو فارسي کورنیو څخه شمېرل کېږي چې سر یې راپورته کړ.',
          },
          {
            en: 'His hammer fell in every direction. By 865 Ya‘qub had vanquished the Zunbils of Zabulistan, ending two centuries of mountain kings, and had driven the Hindu Shahis to relocate from the Kabul valley. The coppersmith of Karnin, ruling from Zaranj, briefly held more of the east than any man since the caliphs’ own governors — and he held it as an outsider, a craftsman who had taken a throne.',
            fa: 'چکش او به هر سو فرود آمد. تا ۸۶۵ یعقوب زونبیل‌های زابلستان را شکست داده بود، و به دو قرن شاهان کوهستان پایان داده بود، و هندوشاهیان را به کوچ از درهٔ کابل رانده بود. مسگر قرنین، فرمان‌ران از زرنج، برای زمانی کوتاه بیش از هر مردی از والیان خود خلیفه‌ها از شرق را در دست داشت — و آن را چون بیگانه‌ای در دست داشت، پیشه‌وری که تختی را گرفته بود.',
            ps: 'څټک یې په هر لور ولګېد. تر ۸۶۵ پورې یعقوب د زابلستان زونبیلان مات کړي وو، او د غرونو پاچاهانو دوو پېړیو ته یې پای ورکړی و، او هندوشاهیان یې د کابل له درې څخه کوچ ته اړ کړي وو. د قرنین مسګر، له زرنج څخه واکمن، د لنډ وخت لپاره له ختیځ څخه تر هر سړي زیات د خلیفه‌ګانو له خپلو والیانو څخه په لاس کې درلود — او هغه یې د یوه بهرني په توګه درلود، یو کسبګر چې تخت یې نیولی و.',
          },
        ],
      },
      {
        heading: { en: 'After the Saffarids', fa: 'پس از صفاریان', ps: 'له صفاریانو وروسته' },
        body: [
          {
            en: 'The empire outlived its founder by a generation. Ya‘qub’s brother Amr succeeded him, until the Samanids broke Saffarid power at Balkh in 900, where Ismail Samani defeated and captured him. A rump Saffarid line held on in Sistan until Mahmud of Ghazni ended their rule — the Zaranj article dates the end to 1003, though the Saffarid article’s own summary says 1002; the year is printed here with its small dispute attached. After them, Zaranj’s country was ruled for centuries by local dynasties, the Nasrid maliks (1029–1225) and the Mihrabanids (1236–1537) of Nimruz.',
            fa: 'امپراتوری یک نسل از بنیادگذارش بیشتر زیست. برادر یعقوب، عمرو، جانشین او شد، تا سامانیان در ۹۰۰ قدرت صفاری را در بلخ شکستند، جایی که اسماعیل سامانی او را شکست داد و گرفت. خطی بازمانده از صفاریان در سیستان دوام آورد تا محمود غزنوی فرمانروایی‌شان را پایان داد — مقالهٔ زرنج پایان را ۱۰۰۳ می‌داند، هرچند خلاصهٔ خود مقالهٔ صفاریان ۱۰۰۲ می‌گوید؛ سال اینجا با اختلاف کوچکش چاپ شده است. پس از آن‌ها، سرزمین زرنج سده‌ها توسط دودمان‌های محلی فرمان رانده شد، ملک‌های نصری (۱۰۲۹–۱۲۲۵) و مهربانیان (۱۲۳۶–۱۵۳۷) نیمروز.',
            ps: 'سترواکي له بنسټګر څخه یو نسل زیات وژونده. د یعقوب ورور عمرو یې ځایناستی شو، تر هغه چې سامانیانو په ۹۰۰ کې په بلخ کې صفاري واک مات کړ، چیرې چې اسماعیل ساماني هغه مات او ونیوه. د صفاریانو یوه پاتې کرښه په سیستان کې دوام وکړ تر هغه چې محمود غزنوي یې واکمني پای ته ورسوله — د زرنج لیکنه پای ۱۰۰۳ بولي، که څه هم د صفاري لیکنې خپل لنډیز ۱۰۰۲ وايي؛ کال دلته په خپل کوچني اختلاف چاپ شوی دی. له هغوی وروسته، د زرنج خاوره پېړۍ د سیمه‌ییزو کورنیو لخوا واکمنه شوه، د نیمروز نصري ملکان (۱۰۲۹–۱۲۲۵) او مهربانیان (۱۲۳۶–۱۵۳۷).',
          },
          {
            en: 'Modern Zaranj is a different creature from Ya‘qub’s capital: a border city whose lifeline is the road west, where trucks queue for the crossing into Iran. The empire is nine centuries gone. The name — Zranka, Drangiana, Zaranj — is still on the map, in the city that inherited it last.',
            fa: 'زرنج امروز موجودی دیگر از پایتخت یعقوب است: شهری مرزی که رگ حیاتش راه غرب است، جایی که کامیون‌ها برای گذر به ایران صف می‌کشند. امپراتوری نه قرن است که رفته است. نام — زرنکه، درنگیه، زرنج — هنوز بر نقشه است، در شهری که آن را در پایان به ارث برد.',
            ps: 'نننی زرنج د یعقوب له پلازمېنې څخه بل مخلوق دی: یو سرحدي ښار چې د ژوند رګ یې لوېدیځ ته لار ده، چیرې چې لارۍ ایران ته د تېرېدو لپاره کتار کېږي. سترواکي نهه پېړۍ شوې چې تللې ده. نوم — زرنکه، درنګیه، زرنج — لا هم پر نقشه دی، په هغه ښار کې چې په پای کې یې هغه په میراث یووړ.',
          },
        ],
        image: {
          src: worldMedia('zaranj-and-yaqub/s1.webp'),
          credit: P('Cpl. Daniel Blatter (U.S. Marine Corps)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Building_in_Zaranj.jpg'),
          caption: {
            en: 'At the provincial governor’s compound in modern Zaranj — the border city that inherited the ancient name.',
            fa: 'در محوطهٔ والی ولایت در زرنج امروز — شهر مرزی‌ای که نام باستانی را به ارث برد.',
            ps: 'په نني زرنج کې د ولایت د والي په انګړ کې — هغه سرحدي ښار چې لرغونی نوم یې په میراث یووړ.',
          },
        },
      },
    ],
    facts: [
      {
        text: { en: 'Zaranj’s name descends from Old Persian Zranka (Greek Drangiana), but the Achaemenid city of that name stood almost certainly at Dahan-e Gholaman in Iran — the name later transferred to this city.', fa: 'نام زرنج از پارسی باستانِ زرنکه (درنگیهٔ یونانی) فرود می‌آید، اما شهر هخامنشی آن نام تقریباً به‌یقین در دهان غلامان در ایران ایستاده بود — نام بعداً به این شهر منتقل شد.', ps: 'د زرنج نوم له زاړه فارس زرنکه (یوناني درنګیه) څخه راځي، خو د هغه نوم هخامنشي ښار نږدې په یقین په ایران کې په دهان غلامان کې ولاړ و — نوم وروسته دې ښار ته ولېږدېده.' },
        source: 'Zaranj — reference article',
      },
      {
        text: { en: 'Ya‘qub ibn al-Layth (born 840, Karnin), a coppersmith, founded the Saffarid dynasty in 861 with Zaranj as capital; by 865 he had vanquished the Zunbils.', fa: 'یعقوب بن لیث (زادهٔ ۸۴۰، قرنین)، مسگر، در ۸۶۱ دودمان صفاری را با زرنج به‌عنوان پایتخت بنیاد کرد؛ تا ۸۶۵ زونبیل‌ها را شکست داده بود.', ps: 'یعقوب بن لیث (زېږېدلی ۸۴۰، قرنین)، یو مسګر، په ۸۶۱ کې صفاري کورنۍ جوړه کړه او زرنج یې پلازمېنه وه؛ تر ۸۶۵ پورې یې زونبیلان مات کړي وو.' },
        source: 'Saffarid dynasty — reference article; Zaranj — reference article',
      },
      {
        text: { en: 'Mahmud of Ghazni ended Saffarid rule in 1003 by the Zaranj article’s dating (the Saffarid article’s summary says 1002); the Nasrid (1029–1225) and Mihrabanid (1236–1537) maliks of Nimruz followed.', fa: 'محمود غزنوی فرمانروایی صفاری را در ۱۰۰۳ به تاریخ‌گذاری مقالهٔ زرنج پایان داد (خلاصهٔ مقالهٔ صفاریان ۱۰۰۲ می‌گوید)؛ ملک‌های نصری (۱۰۲۹–۱۲۲۵) و مهربانی (۱۲۳۶–۱۵۳۷) نیمروز پس از آن آمدند.', ps: 'محمود غزنوي صفاري واکمني په ۱۰۰۳ کې د زرنج لیکنې په نېټه پای ته ورسوله (د صفاري لیکنې لنډیز ۱۰۰۲ وايي)؛ د نیمروز نصري (۱۰۲۹–۱۲۲۵) او مهرباني (۱۲۳۶–۱۵۳۷) ملکان ورپسې راغلل.' },
        source: 'Zaranj — reference article; Saffarid dynasty — reference article',
      },
    ],
    sources: [
      { label: 'Zaranj — reference article', url: 'https://en.wikipedia.org/wiki/Zaranj' },
      { label: 'Saffarid dynasty — reference article', url: 'https://en.wikipedia.org/wiki/Saffarid_dynasty' },
    ],
    credits: [
      'Hero photograph (trucks at the Zaranj border crossing with Iran, 2011): Sgt. Mallory S. VanderSchans, U.S. Marine Corps — Public domain — via Wikimedia Commons.',
      'Section photograph (at the governor’s compound, Zaranj): Cpl. Daniel Blatter, U.S. Marine Corps — Public domain — via Wikimedia Commons.',
    ],
    related: ['zunbils-of-zabulistan', 'kamal-khan-dam', 'qala-e-bost'],
  },
  {
    slug: 'bamiyan-cave-murals',
    sections: [
      {
        heading: { en: 'A cliff full of painted rooms', fa: 'صخره‌ای پر از اتاق‌های نقاشی‌شده', ps: 'یوه ډبره له انځور شویو کوټو ډکه' },
        body: [
          {
            en: 'The Bamiyan cliff is not only two niches. Around the great Buddhas, monks and craftsmen cut hundreds of caves into the conglomerate rock — cells, chapels, assembly halls — and painted them: Buddhas in red robes, donors, bodhisattvas, ceilings of pattern. The paintings belong to the valley’s Buddhist centuries, the murals at the centre of this story to the middle of the 7th century, when Bamiyan was a rich stop on the Silk Road and its painters could afford the best materials on earth.',
            fa: 'صخرهٔ بامیان تنها دو طاقچه نیست. گرد بوداهای بزرگ، راهبان و استادکاران صدها غار در سنگ کنگلومرا کندند — حجره‌ها، نمازخانه‌ها، تالارهای گردهمایی — و نقاشی‌شان کردند: بوداها در جامه‌های سرخ، بخشندگان، بودیساتواها، سقف‌هایی از نقش. نقاشی‌ها از آن سده‌های بودایی دره‌اند، و نقاشی‌های دیواری مرکز این داستان از میانهٔ سدهٔ هفتم، وقتی بامیان توقفگاهی ثروتمند بر راه ابریشم بود و نقاشانش توان خرید بهترین مواد زمین را داشتند.',
            ps: 'د بامیان ډبره یوازې دوه طاقچې نه دي. د لویو بوداګانو په چاپېر، راهبانو او استادانو سلګونه غارونه په کنګلومرا ډبره کې کندل — کوټې، عبادتځایونه، د غونډو تالارونه — او انځور یې کړل: بوداګانې په سرو جامو، ورکوونکي، بودیساتواګانې، د نقشونو چتونه. انځورونه د وادي د بودایي پېړیو دي، او د دې کیسې په مرکز کې دیوالي انځورونه د اوومې پېړۍ له منځ څخه، کله چې بامیان د ورېښمو پر لاره یو شتمن تمځای و او انځورګرانو یې د ځمکې تر ټولو ښه مواد اخیستلی شو.',
          },
          {
            en: 'Their palette proves the wealth: lapis lazuli blue from Badakhshan’s mines, gold, layered glazes. These were not village decorations. They were the high art of a kingdom on the road between Persia, India and China — which is why what scientists found inside the paint layers, thirteen centuries later, made news around the world.',
            fa: 'رنگ‌پالتشان آن ثروت را ثابت می‌کند: آبی لاجورد از کان‌های بدخشان، طلا، لعاب‌های لایه‌لایه. این‌ها آرایه‌های روستایی نبودند. هنر والای پادشاهی‌ای بودند بر راه میان فارس، هند و چین — و به همین سبب آنچه دانشمندان سیزده سده بعد در لایه‌های رنگ یافتند، در سراسر جهان خبر شد.',
            ps: 'د هغوی رنګ ټولګه هغه شتمني ثابتوي: د بدخشان له کانونو لاجورد نیلي، سره زر، طبقه‌یي ځلا. دا د کلي سینګارونه نه وو. دا د یوې پادشاهۍ لوړ هنر و چې د فارس، هند او چین ترمنځ پر لاره وه — او همدا لامل دی چې هغه څه چې ساینسپوهانو دیارلس پېړۍ وروسته د رنګ په طبقو کې وموندل، په ټوله نړۍ کې خبر شو.',
          },
        ],
      },
      {
        heading: { en: 'What the synchrotron found', fa: 'سینکروترون چه یافت', ps: 'سینکروټرون څه وموندل' },
        body: [
          {
            en: 'In 2008 the European Synchrotron Radiation Facility announced the results of an international team — its own scientists with the Getty Conservation Institute, Tokyo University of the Arts and the Afghan and Japanese conservation missions — who had analysed fragments of the cave murals with synchrotron light. In paintings from 12 of the 50 caves studied, they identified drying oils in the paint: the binder of oil painting, present and deliberate, in murals of the mid-7th century.',
            fa: 'در ۲۰۰۸ تأسیسات تابش سینکروترون اروپا نتایج یک گروه بین‌المللی را اعلام کرد — دانشمندان خودش با مؤسسهٔ حفاظت گتی، پوهنتون هنر توکیو و مأموریت‌های حفاظتی افغان و جاپان — که پاره‌های نقاشی‌های غاری را با نور سینکروترون تحلیل کرده بودند. در نقاشی‌های ۱۲ غار از ۵۰ غار بررسی‌شده، روغن‌های خشک‌شونده در رنگ یافتند: چسبانندهٔ نقاشی روغنی، حاضر و عمدی، در نقاشی‌های دیواری میانهٔ سدهٔ هفتم.',
            ps: 'په ۲۰۰۸ کې د اروپا سینکروټرون وړانګو مرکز د یوې نړیوالې ډلې پایلې اعلان کړې — خپل ساینسپوهان د ګیټي ساتنې انستیتیوت، د توکیو هنر پوهنتون او افغان او جاپاني ساتنیزو مأموریتونو سره — چې د غار انځورونو ټوټې یې په سینکروټرون رڼا تحلیل کړې وې. د ۵۰ څېړل شویو غارونو له ۱۲ انځورونو کې، هغوی په رنګ کې وچېدونکي تېل وموندل: د روغني انځورګرۍ نښلوونکی، حاضر او قصدي، د اوومې پېړۍ د منځ په دیوالي انځورونو کې.',
          },
          {
            en: 'The oils were identified as perhaps walnut or poppy-seed — the hedge belongs in the sentence, and this page keeps it. The team also found layered glazes and protein-based binders, a sophisticated workshop practice. The team’s leader, Yoko Taniguchi, stated the conclusion plainly: in her words, this is «the earliest clear example of oil painting in the world». Europe’s panel painters, long credited with inventing the technique, came some seven centuries later.',
            fa: 'روغن‌ها «شاید گردو یا خشخاش» شناسایی شدند — این احتیاط از آن جمله است، و این صفحه نگهش می‌دارد. گروه همچنان لعاب‌های لایه‌لایه و چسباننده‌های پروتئینی یافت، کارگاهی پیشرفته. رهبر گروه، یوکو تانیگوچی، نتیجه را روشن گفت: به گفتهٔ او، این «نخستین نمونهٔ روشن نقاشی روغنی در جهان» است. نقاشان تخته‌ای اروپا، که دیرینه ابداع این فن به آنان نسبت داده می‌شود، حدود هفت سده دیرتر آمدند.',
            ps: 'تېل «ښايي غوزان یا خشخاش» وپېژندل شول — دا احتیاط د جملې دی، او دا پاڼه یې ساتي. ډلې همدارنګه طبقه‌یي ځلا او پروټیني نښلوونکي وموندل، یو پرمختللی کارګاهي چلن. د ډلې مشرې، یوکو تانیګوچي، پایله په څرګند ډول وویله: د هغې په وینا، دا «په نړۍ کې د روغني انځورګرۍ لومړی څرګند مثال» دی. د اروپا تخته انځورګران، چې د دې فن اختراع له ډېرې مودې راهیسې هغوی ته منسوبېده، شاوخوا اووه پېړۍ وروسته راغلل.',
          },
        ],
      },
      {
        heading: { en: 'A chapter rewritten', fa: 'فصلی بازنویسی‌شده', ps: 'یو بیا لیکل شوی څپرکی' },
        body: [
          {
            en: 'The finding matters because the murals themselves are fragile and many are fragments — damaged by weather, war and the 2001 destruction around them. What the synchrotron read in a flake of paint no eye could see unaided: that on the Silk Road, in a Buddhist valley of the Hindu Kush, painters were already cooking their colours with oil when Europe was in its early medieval centuries. The caves of Bamiyan are in this library’s record book for it — with the scientists’ own careful words, quoted, not inflated.',
            fa: 'این یافته مهم است چون خود نقاشی‌ها شکننده‌اند و بسیاری پاره‌پاره — آسیب‌دیده از هوا، جنگ و ویرانی ۲۰۰۱ گردشان. آنچه سینکروترون در پره‌ای از رنگ خواند هیچ چشم بی‌یاری نمی‌دید: که بر راه ابریشم، در دره‌ای بودایی در هندوکش، نقاشان از همان هنگام رنگ‌هایشان را با روغن می‌پختند که اروپا در سده‌های آغازین میانه‌اش بود. غارهای بامیان در کتاب رکوردهای این کتابخانه به همین سبب‌اند — با واژه‌های محتاط خود دانشمندان، نقل‌شده، نه بزرگ‌شده.',
            ps: 'دا موندنه مهمه ده ځکه چې پخپله انځورونه نازک دي او ډېر یې ټوټې دي — له هوا، جنګ او د ۲۰۰۱ له ورانۍ په چاپېر کې زیانمن شوي. هغه څه چې سینکروټرون د رنګ په یوه ټوټه کې ولوستل هېڅ بې مرستې سترګې نه شو لیدلی: چې د ورېښمو پر لاره، د هندوکش په یوه بودایي وادي کې، انځورګرانو له هماغه وخته خپل رنګونه په تېلو پخول کله چې اروپا په خپلو لومړیو منځنیو پېړیو کې وه. د بامیان غارونه د همدې لپاره د دې کتابتون په رېکارډ کتاب کې دي — د ساینسپوهانو په خپلو احتیاطي ټکو، نقل شوي، نه لوی شوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Analysing mid-7th-century Bamiyan cave murals, scientists identified drying oils in paintings from 12 of 50 caves studied.',
          fa: 'دانشمندان در تحلیل نقاشی‌های غاری میانهٔ سدهٔ هفتم بامیان، در نقاشی‌های ۱۲ غار از ۵۰ غار بررسی‌شده روغن‌های خشک‌شونده یافتند.',
          ps: 'ساینسپوهانو د بامیان د اوومې پېړۍ د منځ غار انځورونو په تحلیل کې، د ۵۰ څېړل شویو غارونو له ۱۲ په انځورونو کې وچېدونکي تېل وموندل.',
        },
        source: 'European Synchrotron Radiation Facility (ESRF), 2008',
      },
      {
        text: {
          en: 'The oils were identified as perhaps walnut or poppy-seed oil.',
          fa: 'روغن‌ها شاید روغن گردو یا خشخاش شناسایی شدند.',
          ps: 'تېل ښايي د غوزانو یا خشخاش تېل وپېژندل شول.',
        },
        source: 'ESRF, 2008',
      },
      {
        text: {
          en: 'The research team’s leader described the murals as the earliest clear example of oil painting in the world.',
          fa: 'رهبر گروه پژوهش این نقاشی‌ها را نخستین نمونهٔ روشن نقاشی روغنی در جهان خواند.',
          ps: 'د څېړنې ډلې مشر دا انځورونه په نړۍ کې د روغني انځورګرۍ لومړی څرګند مثال وباله.',
        },
        source: 'ESRF, 2008 (Yoko Taniguchi)',
      },
    ],
    sources: [
      { label: 'ESRF — “Oldest Oil Paintings in the World Discovered in Afghanistan” (2008)', url: 'https://www.esrf.fr/home/news/spotlight/content-news/spotlight/oldest-oil-paintings-in-the-world-discovered-in-afghanistan.html' },
      { label: 'UNESCO — Cultural Landscape and Archaeological Remains of the Bamiyan Valley (listing 208)', url: 'https://whc.unesco.org/en/list/208/' },
    ],
    credits: [
      'Hero photograph (caves near the Buddhas of Bamiyan): Tracy Hunter — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['bamiyan', 'bamiyan-eight-sites', 'dragon-valley'],
  },
  {
    slug: 'dragon-valley',
    sections: [
      {
        heading: { en: 'The valley west of Bamiyan', fa: 'درهٔ باختر بامیان', ps: 'د بامیان لوېدیځ وادي' },
        body: [
          {
            en: 'This is a folktale, and it is labelled one from the first line: everything in this story is the valley’s own telling, printed as folklore — the form in which Bamiyan has handed down its dragon for centuries. A few kilometres west of Bamiyan town, a side valley opens in the hills: Dara-e Ajdahar, the Dragon Valley. Its wonder is a long rock split down the middle as if by a sword, with a spring at its foot whose water runs red over red stones.',
            fa: 'این افسانه است، و از نخستین خط چنین برچسب خورده است: هر چه در این داستان است روایت خود دره است، چاپ‌شده چون فولکلور — صورتی که بامیان اژدهایش را سده‌ها با آن سپرده است. چند کیلومتر باختر شهر بامیان، دره‌ای فرعی در تپه‌ها باز می‌شود: درهٔ اژدر. شگفتی‌اش سنگی دراز است که از میان چون با شمشیر شکافته، با چشمه‌ای در پایش که آبش بر سنگ‌های سرخ سرخ می‌دود.',
            ps: 'دا ولسي کیسه ده، او له لومړۍ کرښې همداسې په نښه شوې: په دې کیسه کې هر څه د وادي خپل بیان دی، د فولکلور په توګه چاپ شوی — هغه بڼه چې بامیان پېړۍ پېړۍ خپله اژدها پرې سپارلې ده. د بامیان ښار څو کیلومتره لوېدیځ ته، په غونډیو کې یوه اړخیزه وادي پرانستل کېږي: دره اژدر، د اژدها وادي. حیرانتیا یې یوه اوږده ډبره ده چې له منځه لکه په توره څیرل شوې، په پښو کې یې یوه چینه چې اوبه یې پر سرو ډبرو سرې بهېږي.',
          },
          {
            en: 'Travellers carried the tale out of the valley early. In the 1930s the French archaeologists Joseph Hackin and Ahmad Ali Kohzad described the place and its legend from Bamiyan itself — the split rock, the red spring, and the story the valley tells about both. The rock and the spring are real, and anyone can walk to them. The dragon is the valley’s explanation, and it is a better story than geology.',
            fa: 'مسافران این روایت را زود از دره بیرون بردند. در دههٔ ۱۹۳۰ باستان‌شناسان فرانسوی ژوزف هاکن و احمدعلی کهزاد آن مکان و افسانه‌اش را از خود بامیان وصف کردند — سنگ شکافته، چشمهٔ سرخ، و داستانی که دره دربارهٔ هر دو می‌گوید. سنگ و چشمه واقعی‌اند، و هر کس می‌تواند تا آن‌ها پیاده برود. اژدها توضیح دره است، و از زمین‌شناسی داستان بهتری است.',
            ps: 'مسافرانو دا کیسه له وادي څخه وختي بهر کړه. په ۱۹۳۰ کلونو کې فرانسوي لرغونپوهانو جوزیف هاکن او احمد علي کوهزاد هغه ځای او افسانه یې له پخپله بامیان څخه بیان کړه — څیرل شوې ډبره، سره چینه، او هغه کیسه چې وادي د دواړو په اړه وايي. ډبره او چینه رښتیا دي، او هر څوک ورته پلی تللی شي. اژدها د وادي تشریح ده، او له ځمکپوهنې غوره کیسه ده.',
          },
        ],
      },
      {
        heading: { en: 'The tale the valley tells', fa: 'روایتی که دره می‌گوید', ps: 'هغه کیسه چې وادي یې وايي' },
        body: [
          {
            en: 'In the telling, a dragon — ajdahar — terrorised Bamiyan, and the people paid it tribute in animals and, in the darkest versions, in people. Deliverance came with Ali, the Prophet’s cousin and son-in-law, riding into the valley: he struck the dragon with his sword, and the blow that killed the beast also split the rock of the valley, where the cleft remains. The dragon’s blood, the tale says, is the red of the spring — its waters stained to this day.',
            fa: 'در روایت، اژدهایی — اژدر — بامیان را به وحشت انداخته بود، و مردم به آن باج می‌دادند از حیوان و، در تاریک‌ترین نسخه‌ها، از انسان. رهایی با علی آمد، پسرعمو و داماد پیامبر، سواره به دره: اژدها را با شمشیرش زد، و ضربه‌ای که جانور را کشت سنگ دره را هم شکافت، جایی که شکاف برجاست. خون اژدها، روایت می‌گوید، سرخی چشمه است — آب‌هایش تا امروز رنگین.',
            ps: 'په بیان کې، یوې اژدها — اژدر — بامیان په وېره اچولی و، او خلکو هغې ته په څارویو او، په تیارو نسخو کې، په انسانانو باج ورکاوه. خلاصون له علي سره راغی، د پیغمبر د تره زوی او اوښي، وادي ته په سپرلۍ: اژدها یې په توره ووهله، او هغه ګوزار چې ځناور یې وواژه د وادي ډبره یې هم څیرله، چیرته چې څیرل شوی ځای پاتې دی. د اژدها وینه، کیسه وايي، د چینې سوروالی دی — اوبه یې تر نن ورځې رنګینې.',
          },
          {
            en: 'So the valley reads its own landscape: the cleft is the sword-cut, the red spring is the blood, and the dragon is not dead but bound into the land itself — a story in which faith, heroism and geology share one rock. Pilgrims and picnickers still go out to Ajdahar; the spring still runs red; and the tale still does what it was made to do, turning a strange valley into a remembered one.',
            fa: 'چنین است که دره چشم‌انداز خودش را می‌خواند: شکاف برش شمشیر است، چشمهٔ سرخ خون است، و اژدها نمرده بلکه در خود زمین بسته شده است — داستانی که در آن ایمان، پهلوانی و زمین‌شناسی یک سنگ را شریک‌اند. زایران و پیک‌نیک‌روندگان هنوز به اژدر می‌روند؛ چشمه هنوز سرخ می‌دود؛ و روایت هنوز همان می‌کند که برایش ساخته شد، دره‌ای غریب را به دره‌ای به‌یادماندنی بدل می‌کند.',
            ps: 'داسې وادي خپله منظره لولي: څیرل شوی ځای د تورې پرېکړه ده، سره چینه وینه ده، او اژدها نه ده مړه بلکې پخپله ځمکه کې تړل شوې ده — یوه کیسه چې ایمان، اتلولي او ځمکپوهنه په کې یوه ډبره شریکوي. زیارت کوونکي او مېله کوونکي لا هم اژدر ته ځي؛ چینه لا هم سره بهېږي؛ او کیسه لا هم هغه کوي چې ورته جوړه شوې وه، یوه نااشنا وادي په یاده وادي بدلوي.',
          },
        ],
      },
      {
        heading: { en: 'How this page tells it', fa: 'این صفحه چگونه می‌گویدش', ps: 'دا پاڼه یې څنګه وايي' },
        body: [
          {
            en: 'A note on method, because this library keeps its promises in the open: the dragon story exists in several tellings, and one famous variant — in which the heroes are the two Buddhas, Salsal and Shahmama — is not printed here, because the scholars who documented the valley’s folklore treat it as a separate, weaker tradition. What stands above is the core tale as Hackin and Kohzad recorded it from Bamiyan’s own storytellers: a legend, labelled a legend, and loved as one.',
            fa: 'یادداشتی بر روش، چون این کتابخانه وعده‌هایش را آشکار نگه می‌دارد: داستان اژدها در چند روایت هست، و یک گونهٔ نامدار — که در آن پهلوانان دو بودا، صلصال و شاه‌ماما، هستند — اینجا چاپ نمی‌شود، چون دانشمندانی که فولکلور دره را مستند کردند آن را روایتی جدا و سست‌تر می‌دانند. آنچه بالا ایستاده داستان هسته است چنان‌که هاکن و کهزاد از داستان‌گویان خود بامیان ثبتش کردند: افسانه‌ای، برچسب‌خورده چون افسانه، و دوست‌داشته‌شده چون افسانه.',
            ps: 'د میتود په اړه یو یادښت، ځکه چې دا کتابتون خپلې ژمنې په ښکاره ساتي: د اژدها کیسه په څو بیانو کې شته، او یو مشهور ډول — چې اتلان په کې دوه بوداګانې، صلصال او شاه ماما، دي — دلته نه چاپېږي، ځکه چې هغه پوهان چې د وادي فولکلور یې مستند کړ هغه یو جلا او کمزوری روایت ګڼي. هغه څه چې پورته ولاړ دي اصلي کیسه ده لکه هاکن او کوهزاد چې د بامیان له خپلو کیسه ویونکو ثبت کړه: یوه افسانه، د افسانې په توګه په نښه شوې، او د افسانې په توګه خوښه شوې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Dara-e Ajdahar, the Dragon Valley, lies a few kilometres west of Bamiyan town, with a split rock and a red spring.',
          fa: 'درهٔ اژدر چند کیلومتر باختر شهر بامیان است، با سنگی شکافته و چشمه‌ای سرخ.',
          ps: 'دره اژدر د بامیان ښار څو کیلومتره لوېدیځ ته دی، په یوه څیرل شوې ډبره او یوې سرې چینې سره.',
        },
        source: 'Hackin & Kohzad — Légendes et coutumes afghanes (1953), recording the valley’s folklore',
      },
      {
        text: {
          en: 'The valley’s tale says Ali slew the dragon and his sword-blow split the rock — folklore, printed as folklore.',
          fa: 'روایت دره می‌گوید علی اژدها را کشت و ضربهٔ شمشیرش سنگ را شکافت — فولکلور، چاپ‌شده چون فولکلور.',
          ps: 'د وادي کیسه وايي علي اژدها وواژه او د تورې ګوزار یې ډبره څیرله — فولکلور، د فولکلور په توګه چاپ شوی.',
        },
        source: 'Hackin & Kohzad (1953)',
      },
      {
        text: {
          en: 'A second variant naming the Buddhas Salsal and Shahmama as the heroes is not printed here; the documenting scholars treat it as a separate, weaker tradition.',
          fa: 'گونهٔ دومی که بوداهای صلصال و شاه‌ماما را پهلوان می‌نامد اینجا چاپ نمی‌شود؛ دانشمندان مستندساز آن را روایتی جدا و سست‌تر می‌دانند.',
          ps: 'دویم ډول چې بوداګانې صلصال او شاه ماما اتلان بولي دلته نه چاپېږي؛ مستند کوونکي پوهان هغه یو جلا او کمزوری روایت ګڼي.',
        },
        source: 'Hackin & Kohzad (1953); Centlivres, Les Bouddhas d’Afghanistan',
      },
    ],
    sources: [
      { label: 'Hackin & Kohzad — Légendes et coutumes afghanes (Paris, 1953)' },
      { label: 'Pierre Centlivres — Les Bouddhas d’Afghanistan' },
    ],
    credits: [
      'Hero photograph (the Bamiyan valley and its cliffs — a declared stand-in: no licence-verified photograph of Ajdahar’s split rock exists): Alessandro Balsamo — CC BY-SA 3.0 IGO (UNESCO) — via Wikimedia Commons.',
    ],
    related: ['bamiyan', 'bamiyan-eight-sites', 'bamiyan-cave-murals'],
  },
  {
    slug: 'chisht-chishtiyya',
    sections: [
      {
        heading: { en: 'A town on the Hari Rud', fa: 'شهری بر هری‌رود', ps: 'پر هریرود یو ښار' },
        body: [
          {
            en: 'Chisht — today Chisht-e Sharif — is a small town on the upper Hari Rud, east of Herat city. The tradition accounts tell that in the 10th century a holy man from the Levant, Abu Ishaq Shami, settled here, and that the town took its lasting name from what happened next: a local elder, Abu Ahmad Abdal, became his disciple, and the line of masters that followed — the Chishtiyya — carried the town’s name across the Muslim world. The tradition accounts are the order’s own memory, and this page prints them as such.',
            fa: 'چشت — امروز چشت شریف — شهری کوچک بر هری‌رود بالاست، شرق شهر هرات. روایت‌ها می‌گویند در سدهٔ ۱۰ مردی مقدس از شام، ابواسحاق شامی، اینجا نشست، و شهر نام ماندگارش را از آنچه سپس رخ داد گرفت: بزرگی محلی، ابواحمد ابدال، مریدش شد، و سلسلهٔ استادانی که پی آمدند — چشتیه — نام شهر را در سراسر جهان اسلام بردند. روایت‌ها حافظهٔ خود طریقت‌اند، و این صفحه آن‌ها را همان‌گونه چاپ می‌کند.',
            ps: 'چشت — نن چشت شریف — د هریرود په پورته برخه کې یو کوچنی ښار دی، د هرات ښار ختیځ ته. روایتونه وايي په لسمه پېړۍ کې له شام څخه یو سپېڅلی سړی، ابو اسحاق شامي، دلته مېشت شو، او ښار خپل پایدار نوم له هغه څه واخیست چې وروسته پېښ شو: یو سیمه‌ییز مشر، ابو احمد ابدال، د هغه شاګرد شو، او هغه استادان چې پسې راغلل — چشتیه — د ښار نوم د مسلمانې نړۍ په ګوټ ګوټ کې یووړ. روایتونه د طریقې خپله حافظه ده، او دا پاڼه یې هماغسې چاپوي.',
          },
          {
            en: 'What is documented in stone is the shrine. Chisht’s domed tombs — among them the shrine of Khwaja Maudud Chishti, a master of the line who died in 1131 — still stand in the town, and pilgrims still come to them. The town never grew rich or large; it simply lent its name to one of the great Sufi orders, and kept the graves.',
            fa: 'آنچه در سنگ مستند است زیارت است. آرامگاه‌های گنبددار چشت — از جمله زیارت خواجه مودود چشتی، استادی از سلسله که در ۱۱۳۱ درگذشت — هنوز در شهر ایستاده‌اند، و زایران هنوز به آن‌ها می‌آیند. شهر هرگز ثروتمند یا بزرگ نشد؛ تنها نامش را به یکی از طریقت‌های بزرگ صوفی داد، و قبرها را نگه داشت.',
            ps: 'هغه څه چې په ډبره کې مستند دي زیارت دی. د چشت ګنبد لرونکې مقبرې — په کې د خواجه مودود چشتي زیارت، د سلسلې یو استاد چې په ۱۱۳۱ کې مړ شو — لا هم په ښار کې ولاړې دي، او زیارت کوونکي لا هم ورته راځي. ښار هېڅکله شتمن یا لوی نه شو؛ یوازې خپل نوم یې د صوفیانو یوې لویې طریقې ته ورکړ، او قبرونه یې وساتل.',
          },
        ],
      },
      {
        heading: { en: 'The road to Ajmer', fa: 'راه اجمیر', ps: 'د اجمیر لاره' },
        body: [
          {
            en: 'From Chisht the line travelled east. The tradition accounts name the chain — Abu Ahmad Abdal, Abu Muhammad, Abu Yusuf ibn Sam’an (died 1170), and Maudud Chishti (died 1131) among the early masters in the town — until the order reached the figure the world knows best: Mu’in al-Din Chishti, who carried the Chishtiyya to India and died at Ajmer in 1236, where his shrine remains one of South Asia’s great pilgrimage places. An order of millions traces its name to this small Herat town.',
            fa: 'از چشت سلسله به شرق سفر کرد. روایت‌ها زنجیره را نام می‌برند — ابواحمد ابدال، ابومحمد، ابویوسف بن سمعان (درگذشتهٔ ۱۱۷۰) و مودود چشتی (درگذشتهٔ ۱۱۳۱) از استادان نخستین در شهر — تا طریقت به چهره‌ای رسید که جهان بهتر می‌شناسدش: معین‌الدین چشتی، که چشتیه را به هند برد و در ۱۲۳۶ در اجمیر درگذشت، جایی که زیارتش از زیارتگاه‌های بزرگ جنوب آسیا مانده است. طریقتی میلیونی نامش را به این شهر کوچک هرات می‌رساند.',
            ps: 'له چشت څخه سلسله ختیځ ته سفر وکړ. روایتونه زنځیر نوموي — ابو احمد ابدال، ابو محمد، ابو یوسف بن سمعان (م. ۱۱۷۰) او مودود چشتي (م. ۱۱۳۱) په ښار کې له لومړیو استادانو څخه — تر څو طریقه هغه څېرې ته ورسېده چې نړۍ یې ښه پېژني: معین الدین چشتي، چې چشتیه یې هند ته یووړه او په ۱۲۳۶ کې په اجمیر کې مړ شو، چیرته چې زیارت یې د سویلي آسیا له لویو زیارتځایونو پاتې دی. یوه میلیوني طریقه خپل نوم دې کوچني هراتي ښار ته رسوي.',
          },
          {
            en: 'Honesty requires the footnote, and the scholars supply it themselves: the link between Mu’in al-Din and the masters of Chisht rests, in Ernst’s and Lawrence’s standard history of the order, on the tenuous link of one man, Khwaja Uthman. The chain from Chisht to Ajmer is the order’s tradition — beloved, plausible, and thinner in documents than in devotion. This page prints both the chain and the caution, because both are true.',
            fa: 'راستگویی پانوشت می‌خواهد، و دانشمندان خودشان می‌دهندش: پیوند میان معین‌الدین و استادان چشت، در تاریخ معیار طریقت از ارنست و لارنس، بر پیوند سست یک مرد، خواجه عثمان، استوار است. زنجیره از چشت تا اجمیر روایت طریقت است — دوست‌داشته، باورپذیر، و در اسناد لاغرتر از در ارادت. این صفحه هم زنجیره را چاپ می‌کند و هم احتیاط را، چون هر دو راست‌اند.',
            ps: 'رښتینولي لمنلیک غواړي، او پوهان یې پخپله ورکوي: د معین الدین او د چشت استادانو ترمنځ اړیکه، د طریقې په معیاري تاریخ کې د ارنسټ او لارنس، د یوه سړي، خواجه عثمان، په نازکه اړیکه ولاړه ده. له چشت تر اجمیر زنځیر د طریقې روایت دی — خوښ، باور وړ، او په اسنادو کې له عقیدې نری دی. دا پاڼه هم زنځیر چاپوي هم احتیاط، ځکه چې دواړه رښتیا دي.',
          },
        ],
      },
      {
        heading: { en: 'What Chisht keeps', fa: 'چشت چه نگه می‌دارد', ps: 'چشت څه ساتي' },
        body: [
          {
            en: 'The Chishtiyya became famous for what it refused as much as what it taught: distance from courts and kings, music and poetry in devotion, service to whoever came hungry to the door. Those habits were formed here, in a river town in Herat’s hills, before they were carried to Delhi and Ajmer. Chisht today is quiet — a district town, its shrines white over the Hari Rud — holding the first page of a book the whole region still reads.',
            fa: 'چشتیه به آنچه رد کرد هم نامدار شد چندان‌که به آنچه آموخت: دوری از دربارها و شاهان، موسیقی و شعر در ارادت، خدمت به هر که گرسنه به در آمد. آن عادت‌ها اینجا شکل گرفتند، در شهری رودخانه‌ای در تپه‌های هرات، پیش از آن‌که به دهلی و اجمیر برده شوند. چشت امروز خاموش است — شهرستانی، زیارت‌هایش سفید بر هری‌رود — که صفحهٔ نخست کتابی را نگه می‌دارد که همهٔ منطقه هنوز می‌خواندش.',
            ps: 'چشتیه په هغه څه هم مشهوره شوه چې رد یې کړل لکه هغه چې ورزده یې کړل: له دربارونو او پاچاهانو واټن، په عقیده کې موسیقي او شعر، هر هغه چا ته خدمت چې وږی دروازې ته راغی. هغه عادتونه دلته جوړ شول، د هرات په غونډیو کې په یوه سیند ښار کې، مخکې له دې چې ډیلي او اجمیر ته یوړل شي. چشت نن چپ دی — یوه ولسوالي، زیارتونه یې پر هریرود سپین — د هغه کتاب لومړۍ پاڼه ساتي چې ټوله سیمه یې لا هم لولي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Chishtiyya takes its name from Chisht, a town on the upper Hari Rud in Herat province.',
          fa: 'چشتیه نامش را از چشت می‌گیرد، شهری بر هری‌رود بالا در ولایت هرات.',
          ps: 'چشتیه خپل نوم له چشت څخه اخلي، د هرات ولایت په پورته هریرود کې یو ښار.',
        },
        source: 'Encyclopaedia Iranica — ČEŠTĪYA',
      },
      {
        text: {
          en: 'Khwaja Maudud Chishti, an early master of the line buried at Chisht, died in 1131.',
          fa: 'خواجه مودود چشتی، استاد نخستین سلسله که در چشت دفن است، در ۱۱۳۱ درگذشت.',
          ps: 'خواجه مودود چشتي، د سلسلې یو لومړی استاد چې په چشت کې ښخ دی، په ۱۱۳۱ کې مړ شو.',
        },
        source: 'Encyclopaedia Iranica — ČEŠTĪYA',
      },
      {
        text: {
          en: 'Scholars note the link between Mu’in al-Din Chishti and the Chisht masters rests on the tenuous link of Khwaja Uthman alone.',
          fa: 'دانشمندان یادآور می‌شوند پیوند میان معین‌الدین چشتی و استادان چشت بر پیوند سست خواجه عثمان به‌تنهایی استوار است.',
          ps: 'پوهان یادونه کوي چې د معین الدین چشتي او د چشت استادانو اړیکه یوازې د خواجه عثمان په نازکه اړیکه ولاړه ده.',
        },
        source: 'Ernst & Lawrence — Sufi Martyrs of Love (2002)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — ČEŠTĪYA', url: 'http://web.archive.org/web/20261107234729/https://www.iranicaonline.org/articles/cestiya/' },
      { label: 'Ernst & Lawrence — Sufi Martyrs of Love: The Chishti Order in South Asia and Beyond (2002)' },
    ],
    credits: [
      'Hero photograph (shrine domes at Chisht-e Sharif): Maqsoodshah01 — Public domain — via Wikimedia Commons.',
    ],
    related: ['gazurgah', 'abdullah-ansari', 'jami-of-herat'],
  },
  {
    slug: 'afghan-ski-challenge',
    sections: [
      {
        heading: { en: 'Skis made of wood and hope', fa: 'اسکی‌هایی از چوب و امید', ps: 'له لرګیو او هیلو جوړې سکي‌ګانې' },
        body: [
          {
            en: 'In the village of Ali Beg, in the folds of the Koh-e Baba mountains above Bamiyan, winter closes the roads and opens a different country: snowfields no one had skied. Then a local guide, Alishah Farhang, began teaching village boys to ski — on homemade wooden skis, in ordinary clothes, walking up every metre they slid down, because there is no chairlift, no groomed piste, no ski shop in the province. The photograph on this page is from those first winters: a boy in red boots coming down before the whole village.',
            fa: 'در روستای علی‌بیگ، در چین‌های کوه بابا بر فراز بامیان، زمستان راه‌ها را می‌بندد و کشور دیگری می‌گشاید: برف‌زارهایی که هیچ‌کس بر آن‌ها اسکی نکرده بود. سپس راهنمایی محلی، علی‌شاه فرهنگ، آغاز کرد به پسران روستا اسکی آموختن — بر اسکی‌های چوبی دست‌ساز، در لباس‌های عادی، با پیاده بالا رفتن از هر متری که پایین می‌لغزیدند، چون در این ولایت نه تله‌کابینی هست، نه پیست آماده‌ای، نه دکان اسکی. عکس این صفحه از همان زمستان‌های نخست است: پسری با بوت‌های سرخ که پیش چشم همهٔ روستا پایین می‌آید.',
            ps: 'د علي بېګ په کلي کې، د بامیان پر سر د کوه بابا په تاوونو کې، ژمی لارې بندوي او یو بل هېواد پرانېزي: واورې ډګرونه چې هېچا پرې سکي نه وه کړې. بیا یو سیمه‌ییز لارښود، علي شاه فرهنګ، د کلي هلکانو ته سکي ورزده کول پیل کړل — پر لاسي لرګینو سکي‌ګانو، په عادي جامو کې، هر هغه متر په پښو پورته کېدل چې ښکته ښویېدل، ځکه چې په دې ولایت کې نه چیرلفټ شته، نه تیار پیسټ، نه د سکي هټۍ. د دې پاڼې انځور له هماغو لومړیو ژمیو څخه دی: یو هلک په سرو بوټانو کې د ټول کلي په وړاندې راښکته کېږي.',
          },
          {
            en: 'The Aga Khan Foundation’s ski days for Bamiyan schoolchildren fed the same slope. What grew out of them — lessons, borrowed equipment, a Bamyan Ski Club — turned a survival skill into a sport, and a sport into a race: the Afghan Ski Challenge, run on the slopes above the valley in the years that followed.',
            fa: 'روزهای اسکی بنیاد آقاخان برای شاگردان مکتب بامیان همان دامنه را خوراک داد. آنچه از آن‌ها رویید — درس‌ها، وسایل امانتی، باشگاه اسکی بامیان — مهارتی برای زنده‌ماندن را به ورزش بدل کرد، و ورزش را به مسابقه: چالش اسکی افغان، که در سال‌های پی بر دامنه‌های بالای دره برگزار شد.',
            ps: 'د مکتب ماشومانو لپاره د آغا خان بنسټ سکي ورځو هماغه لمنه وپالله. هغه څه چې ترې راووتل — درسونه، په پور اخیستل شوي وسایل، د بامیان سکي کلب — د ژوندي پاتې کېدو مهارت په لوبه بدل کړ، او لوبه په سیالۍ: افغان سکي چیلنج، چې په راتلونکو کلونو کې د وادي پر سر لمنو کې ترسره شو.',
          },
        ],
      },
      {
        heading: { en: 'A race dated two ways', fa: 'مسابقه‌ای با دو تاریخ', ps: 'یوه سیالۍ په دوو نېټو' },
        body: [
          {
            en: 'Ask when the Challenge began and you get two honest answers. The Bamyan Ski Club dates its first race to 2010. The Associated Press, reporting an early running of the race — ten young men and teenagers on homemade skis, racing for a wooden trophy while hundreds watched — dates its account to 2011. This page prints both, because both are what the record holds: the club’s own memory, and the wire report written at the time.',
            fa: 'بپرسید چالش کی آغاز شد، دو پاسخ راست می‌گیرید. باشگاه اسکی بامیان نخستین مسابقه‌اش را ۲۰۱۰ می‌داند. آسوشیتدپرس، در گزارش یک برگزاری نخستین مسابقه — ده مرد جوان و نوجوان بر اسکی‌های دست‌ساز، در رقابت بر سر یک جام چوبی در حالی که صدها تن تماشا می‌کردند — روایتش را ۲۰۱۱ می‌گذارد. این صفحه هر دو را چاپ می‌کند، چون هر دو همان است که سابقه دارد: حافظهٔ خود باشگاه، و گزارش سیمی نوشته‌شده در همان هنگام.',
            ps: 'وپوښتئ چیلنج کله پیل شو، دوه رښتیني ځوابونه ترلاسه کوئ. د بامیان سکي کلب خپله لومړۍ سیالۍ ۲۰۱۰ بولي. اسوشیټډ پریس، د سیالۍ د یوې لومړۍ ترسره کېدنې په راپور کې — لس ځوانان او تنکي ځوانان پر لاسي سکي‌ګانو، د یوه لرګین جام لپاره سیالي کوي په داسې حال کې چې سلګونه ننداره کوي — خپل روایت ۲۰۱۱ ګڼي. دا پاڼه دواړه چاپوي، ځکه چې دواړه هماغه دي چې رېکارډ یې لري: د کلب خپله حافظه، او په هغه وخت کې لیکل شوی خبري راپور.',
          },
          {
            en: 'The details the AP reporter brought back are the race’s soul: skiers carrying their wooden skis up the mountain on foot, a course marked on open snow, winners cheered like champions of the world. From such beginnings the Challenge grew into Bamiyan’s winter festival — the one week of the year when the valley’s snow, its oldest burden, becomes its celebration.',
            fa: 'جزئیاتی که گزارشگر آسوشیتدپرس بازآورد روح مسابقه است: اسکی‌بازانی که اسکی‌های چوبی‌شان را پیاده بر کوه بالا می‌بردند، مسیری نشانه‌شده بر برف باز، و برندگانی که چون قهرمانان جهان تشویق شدند. از چنان آغازهایی چالش به جشن زمستانی بامیان بدل شد — آن یک هفتهٔ سال که برف دره، کهن‌ترین بارش، جشنش می‌شود.',
            ps: 'هغه جزئیات چې د اسوشیټډ پریس خبریال بېرته راوړل د سیالۍ روح دی: سکي‌بازان چې خپلې لرګینې سکي‌ګانې په پښو غره ته پورته کوي، پر خلاصه واوره په نښه شوی مسیر، او ګټونکي چې د نړۍ اتلانو په څېر بدرګه کېږي. له داسې پیلونو چیلنج د بامیان ژمنی جشن شو — د کال هغه یوه اونۍ چې د وادي واوره، تر ټولو زوړ بار یې، جشن یې کېږي.',
          },
        ],
      },
      {
        heading: { en: 'The mountain that stays', fa: 'کوهی که می‌ماند', ps: 'هغه غر چې پاتې کېږي' },
        body: [
          {
            en: 'Plans were drawn over the years for lifts and a ski centre on the Koh-e Baba — this page prints them as what they are: plans, not facts, for nothing of the kind has been built. What exists is older and stronger: a valley that learned to race on its own snow, a club, a wooden trophy, and a generation of Bamiyan boys — and, increasingly, girls — for whom the mountain in winter is not an obstacle but a playground. The Challenge’s real lift was always the walk up.',
            fa: 'در گذر سال‌ها نقشه‌هایی برای تله‌کابین و مرکز اسکی بر کوه بابا کشیده شد — این صفحه آن‌ها را همان‌گونه چاپ می‌کند که هستند: نقشه‌ها، نه واقعیت‌ها، چون هیچ از آن گونه ساخته نشده است. آنچه هست کهن‌تر و استوارتر است: دره‌ای که آموخت بر برف خودش مسابقه دهد، یک باشگاه، یک جام چوبی، و نسلی از پسران بامیان — و، فزاینده، دختران — که برایشان کوه در زمستان مانع نیست بلکه بازیگاه است. بالابر واقعی چالش همیشه پیاده بالا رفتن بود.',
            ps: 'په کلونو کې پر کوه بابا د لفټونو او سکي مرکز لپاره نقشې رسم شوې — دا پاڼه یې هماغسې چاپوي چې دي: نقشې، نه واقعیتونه، ځکه چې له هغه ډول هېڅ نه دي جوړ شوي. هغه څه چې شته زاړه او ټینګ دي: یوه وادي چې زده یې کړل پر خپله واوره سیالي وکړي، یو کلب، یو لرګین جام، او د بامیان هلکانو — او، مخ په زیاتېدو، نجونو — یو نسل چې ژمی غر ورته خنډ نه دی بلکې د لوبو ډګر دی. د چیلنج رښتینی لفټ تل په پښو پورته کېدل و.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Bamyan Ski Club dates the first Afghan Ski Challenge to 2010; Associated Press reporting of an early race is dated 2011 — both dates are printed.',
          fa: 'باشگاه اسکی بامیان نخستین چالش اسکی افغان را ۲۰۱۰ می‌داند؛ گزارش آسوشیتدپرس از یک مسابقهٔ نخستین ۲۰۱۱ است — هر دو تاریخ چاپ می‌شوند.',
          ps: 'د بامیان سکي کلب لومړی افغان سکي چیلنج ۲۰۱۰ بولي؛ د یوې لومړۍ سیالۍ اسوشیټډ پریس راپور ۲۰۱۱ دی — دواړه نېټې چاپېږي.',
        },
        source: 'Bamyan Ski Club; Associated Press (2011)',
      },
      {
        text: {
          en: 'The early racers competed on homemade wooden skis, walking up the mountain — Bamiyan has no chairlift.',
          fa: 'مسابقه‌دهندگان نخستین بر اسکی‌های چوبی دست‌ساز رقابت کردند و پیاده بر کوه بالا رفتند — بامیان تله‌کابین ندارد.',
          ps: 'لومړیو سیالانو پر لاسي لرګینو سکي‌ګانو سیالي وکړه او په پښو غره ته پورته شول — بامیان چیرلفټ نه لري.',
        },
        source: 'Associated Press (2011)',
      },
      {
        text: {
          en: 'Ali Beg village’s ski teacher Alishah Farhang taught the village boys who became the race’s first skiers.',
          fa: 'علی‌شاه فرهنگ، آموزگار اسکی روستای علی‌بیگ، به پسران روستا آموخت که نخستین اسکی‌بازان مسابقه شدند.',
          ps: 'علي شاه فرهنګ، د علي بېګ کلي د سکي ښوونکي، د کلي هلکانو ته ورزده کړل چې د سیالۍ لومړي سکي‌بازان شول.',
        },
        source: 'Associated Press (2011)',
      },
    ],
    sources: [
      { label: 'Associated Press — Afghan Ski Challenge reporting (2011)' },
      { label: 'Bamyan Ski Club — Afghan Ski Challenge', url: 'https://bamyanskiclub.com' },
    ],
    credits: [
      'Hero photograph (a young skier at Ali Beg village, Bamiyan, on an Aga Khan Foundation ski day): Afghanistan Matters — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['bamiyan', 'band-e-amir', 'hazara-hazarajat'],
  },
  {
    slug: 'badghis-name',
    sections: [
      {
        heading: { en: 'Where the wind originates', fa: 'جایی که باد برمی‌خیزد', ps: 'چیرته چې باد پیلېږي' },
        body: [
          {
            en: 'Some provinces are named for kings or saints. Badghis is named for weather. The Encyclopaedia Iranica gives the name as Bādghēs — in Middle Persian, «where the wind originates» — and anyone who has stood in its spring gales believes it. The province in Afghanistan’s north-west, between the Murghab and Hari Rud rivers, is the country’s wind gate: the place the summer winds enter, bending the grass of its famous pastures.',
            fa: 'برخی ولایت‌ها به نام شاهان یا ولیان‌اند. بادغیس به نام هواست. ایرانیکا نام را بادغیس می‌دهد — در فارسی میانه، «جایی که باد برمی‌خیزد» — و هر که در توفان‌های بهاری‌اش ایستاده باورش می‌کند. این ولایت در شمال‌غرب افغانستان، میان رودهای مرغاب و هری‌رود، دروازهٔ باد کشور است: جایی که بادهای تابستانی وارد می‌شوند، و علف چراگاه‌های نامدارش را خم می‌کنند.',
            ps: 'ځینې ولایتونه د پاچاهانو یا ولیانو په نوم دي. بادغیس د هوا په نوم دی. ایرانیکا نوم بادغېس ورکوي — په منځنۍ فارسي کې، «چیرته چې باد پیلېږي» — او هر څوک چې یې په پسرلني توفانونو کې درېدلی باور پرې کوي. دا ولایت د افغانستان په شمال لوېدیځ کې، د مرغاب او هریرود سیندونو ترمنځ، د هېواد د باد دروازه ده: هغه ځای چې دوبني بادونه ننوځي، د مشهورو څړځایونو واښه یې کاږه کوي.',
          },
          {
            en: 'The name is older than the province. A bishop of Badghis sat in the Synod of Ishoʿyab I in 588 — a Christian bishop, from a district of the Sasanian east, signing a church council’s acts in Mesopotamia. That signature is the province’s first certain appearance in written history: not a battle, but a bishop, travelling from the windy hills to a synod.',
            fa: 'نام از ولایت کهن‌تر است. اسقف بادغیس در ۵۸۸ در شورای ایشوعیاب یکم نشست — اسقفی مسیحی، از ناحیه‌ای در شرق ساسانی، که اسناد شورای کلیسایی را در میان‌رودان امضا می‌کرد. آن امضا نخستین حضور یقینی این ولایت در تاریخ مکتوب است: نه نبردی، بلکه اسقفی، در سفر از تپه‌های بادخیز به یک شورا.',
            ps: 'نوم له ولایت څخه زوړ دی. د بادغیس اسقف په ۵۸۸ کې د ایشوعیاب لومړي په شورا کې ناست و — یو مسیحي اسقف، د ساساني ختیځ له یوې ناحیې، په بین‌النهرین کې د کلیسا شورا اسناد لاسلیکوي. هغه لاسلیک په لیکل شوي تاریخ کې د دې ولایت لومړی یقیني راڅرګندېدل دي: نه جګړه، بلکې یو اسقف، له باد لرونکو غونډیو یوې شورا ته په سفر.',
          },
        ],
      },
      {
        heading: { en: 'Champions and frontiers', fa: 'قهرمانان و مرزها', ps: 'اتلان او پولې' },
        body: [
          {
            en: 'In 91 AH — 710 by the western count — the Arab general Qutayba ibn Muslim campaigned into Badghis and defeated its Hepthalite prince, Tarkhan Nizak, who was captured and executed. The chronicles remember Nizak as the last champion of the old order in these hills; with him, Badghis passed from the world of the Hepthalite princes into the wars of the caliphate — the province’s second written appearance, written this time in a conqueror’s ink.',
            fa: 'در ۹۱ هجری — ۷۱۰ به شمارش غربی — سردار عرب قتیبه بن مسلم به بادغیس لشکر کشید و شاهزادهٔ هفتالی‌اش، ترخان نیزک، را شکست داد، که اسیر و کشته شد. تواریخ نیزک را آخرین قهرمان نظم کهن در این تپه‌ها می‌دانند؛ با او، بادغیس از جهان شاهزادگان هفتالی به جنگ‌های خلافت گذشت — دومین حضور مکتوب این ولایت، این بار نوشته‌شده با مرکب فاتح.',
            ps: 'په ۹۱ هجري کې — ۷۱۰ په لوېدیځ شمېر — عرب جنرال قتیبه بن مسلم بادغیس ته لښکر یووړ او هفتالي شهزاده یې، ترخان نیزک، مات کړ، چې ونیول شو او ووژل شو. تاریخونه نیزک په دې غونډیو کې د زاړه نظم وروستی اتل ګڼي؛ له هغه سره، بادغیس د هفتالي شهزادګانو له نړۍ د خلافت جګړو ته تېر شو — د دې ولایت دویم لیکل شوی راڅرګندېدل، دا ځل د فاتح په رنګ لیکل شوی.',
          },
          {
            en: 'A thousand years later the wind province became a frontier of empires again. In March 1885 Russian troops attacked the Afghan garrison at Panjdeh, in Badghis’s north — the «Panjdeh incident» that nearly brought Britain and Russia to war and fixed Afghanistan’s northern border on the Amu Darya. The 1911 Encyclopaedia Britannica, writing with the dust barely settled, reckoned the Afghan loss at some 600 men — its figure, printed here as its figure.',
            fa: 'هزار سال بعد ولایت باد دوباره مرز امپراتوری‌ها شد. در مارچ ۱۸۸۵ نیروهای روسی به پادگان افغان در پنجده، در شمال بادغیس، تاختند — «حادثهٔ پنجده» که بریتانیا و روسیه را تا لب جنگ آورد و مرز شمالی افغانستان را بر آمودریا بست. بریتانیکای ۱۹۱۱، که با گردوغبار تازه‌نشسته می‌نوشت، تلفات افغان را حدود ۶۰۰ مرد شمرد — رقم خودش، اینجا چاپ‌شده چون رقم خودش.',
            ps: 'زر کاله وروسته د باد ولایت بیا د سترواکیو پوله شو. په مارچ ۱۸۸۵ کې روسي ځواکونو د بادغیس په شمال کې پر پنجده افغان ګارنیزون برید وکړ — د «پنجده پېښه» چې بریتانیا او روسیه یې د جګړې تر خولې راوستل او د افغانستان شمالي پوله یې پر امو دریا وتړله. د ۱۹۱۱ بریتانیکا، چې په تازه ناستو دوړو کې یې لیکل، افغان تلفات شاوخوا ۶۰۰ سړي وشمېرل — خپل رقم یې، دلته د خپل رقم په توګه چاپ شوی.',
          },
        ],
      },
      {
        heading: { en: 'The name today', fa: 'نام امروز', ps: 'نوم نن' },
        body: [
          {
            en: 'The modern province was carved out in the 20th century — reference summaries date its separation from Herat province to 1964 — with its capital at Qala-i-Naw, the «new fort». But the name on the map is the old one, and it still describes the place exactly: a green, windy, pastoral province of pistachio woods and Kuchi tents, where the wind is not a metaphor. It is the first fact of the land, and the land is named for it.',
            fa: 'ولایت نوین در سدهٔ ۲۰ بریده شد — خلاصه‌های مرجع جدایی‌اش از ولایت هرات را ۱۹۶۴ می‌گذارند — با مرکزش در قلعه‌نو، «دژ نو». اما نام بر نقشه همان کهن است، و هنوز مکان را دقیق وصف می‌کند: ولایتی سبز، بادخیز و چوپانی از جنگل‌های پسته و خیمه‌های کوچی، که باد در آن استعاره نیست. نخستین واقعیت زمین است، و زمین به نام آن است.',
            ps: 'نوې ولایت په ۲۰ پېړۍ کې پرې شو — مرجع لنډیزونه یې له هرات ولایت څخه بېلتون ۱۹۶۴ ګڼي — په مرکز قلعه نو سره، «نوې کلا». خو پر نقشه نوم هماغه زوړ دی، او لا هم ځای دقیق بیانوي: یو شین، باد لرونکی، شپنی ولایت د پسته ځنګلونو او کوچي خېمو، چې باد په کې استعاره نه دی. د ځمکې لومړی واقعیت دی، او ځمکه یې په نوم ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Iranica derives Badghis (Bādghēs) from Middle Persian «where the wind originates».',
          fa: 'ایرانیکا بادغیس (بادغیس) را از فارسی میانهٔ «جایی که باد برمی‌خیزد» می‌گیرد.',
          ps: 'ایرانیکا بادغیس (بادغېس) له منځنۍ فارسي «چیرته چې باد پیلېږي» څخه اخلي.',
        },
        source: 'Encyclopaedia Iranica — BĀDḠĪS',
      },
      {
        text: {
          en: 'A bishop of Badghis attended the Synod of Ishoʿyab I in 588 — the name’s first certain written appearance.',
          fa: 'اسقف بادغیس در ۵۸۸ در شورای ایشوعیاب یکم حاضر شد — نخستین حضور یقینی مکتوب این نام.',
          ps: 'د بادغیس اسقف په ۵۸۸ کې د ایشوعیاب لومړي په شورا کې حاضر شو — د نوم لومړی یقیني لیکل شوی راڅرګندېدل.',
        },
        source: 'Encyclopaedia Iranica — BĀDḠĪS',
      },
      {
        text: {
          en: 'In 91 AH / 710, Qutayba ibn Muslim defeated and executed Badghis’s Hepthalite prince Tarkhan Nizak.',
          fa: 'در ۹۱ هجری / ۷۱۰، قتیبه بن مسلم شاهزادهٔ هفتالی بادغیس، ترخان نیزک، را شکست داد و کشت.',
          ps: 'په ۹۱ هجري / ۷۱۰ کې، قتیبه بن مسلم د بادغیس هفتالي شهزاده، ترخان نیزک، مات کړ او ووژه.',
        },
        source: 'Encyclopaedia Iranica — BĀDḠĪS',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — BĀDḠĪS', url: 'https://www.iranicaonline.org/articles/badgis-region/ba%e1%b8%8f%e1%b8%a1is-i-general-and-the-early-period/' },
      { label: 'Encyclopaedia Britannica (1911) — Panjdeh incident' },
    ],
    credits: [
      'Hero photograph (Qala-i-Naw, capital of Badghis, 2009): Momen Badghissy — CC BY-SA 3.0 de — via Wikimedia Commons.',
    ],
    related: ['badghis-pistachios', 'herat-citadel', 'gazurgah'],
  },
  {
    slug: 'daikundi-province-split',
    sections: [
      {
        heading: { en: 'A line drawn in March 2004', fa: 'خطی کشیده‌شده در مارچ ۲۰۰۴', ps: 'په مارچ ۲۰۰۴ کې رسم شوې کرښه' },
        body: [
          {
            en: 'Most Afghan provinces are older than the state itself. Daikundi is younger than some of its schoolchildren. In March 2004 a presidential decree of Hamid Karzai carved it out of the northern districts of Uruzgan — the Hazara districts of Gizab, Kijran, Ishtarlay, Khadir, Miramor and Shahristan among them — and made it Afghanistan’s 32nd province, with its capital at Nili. For the Hazara of the northern highlands, the decree was not paperwork: it was the first time the map had ever drawn a province around them.',
            fa: 'بیشتر ولایت‌های افغانستان از خود دولت کهن‌ترند. دایکندی از برخی شاگردان مکتبش جوان‌تر است. در مارچ ۲۰۰۴ فرمان ریاست‌جمهوری حمید کرزی آن را از ولسوالی‌های شمالی ارزگان برید — ولسوالی‌های هزارهٔ گیزاب، کیجران، اشترلی، خدیر، میرامور و شهرستان از جملهٔ آن‌ها — و آن را سی‌ودومین ولایت افغانستان کرد، با مرکزش در نیلی. برای هزاره‌های بلندی‌های شمالی، آن فرمان کاغذبازی نبود: نخستین بار بود که نقشه ولایتی گرد آنان کشیده بود.',
            ps: 'د افغانستان ډېر ولایتونه له پخپله دولت څخه زاړه دي. دایکندي د خپلو ځینو مکتب زده کوونکو څخه ځوان دی. په مارچ ۲۰۰۴ کې د حامد کرزی ولسمشر فرمان هغه د ارزګان له شمالي ولسوالیو پرې کړ — د ګیزاب، کیجران، اشترلي، خدیر، میرامور او شهرستان هزاره ولسوالۍ په کې — او هغه یې د افغانستان ۳۲م ولایت کړ، په مرکز نیلي سره. د شمالي لوړو سیمو هزاره‌وو لپاره، هغه فرمان کاغذي کار نه و: لومړی ځل و چې نقشې د هغوی په چاپېر یو ولایت رسم کړی و.',
          },
          {
            en: 'The new border did not sit still. Gizab, counted in Daikundi at the creation, was moved back to Uruzgan in 2006 — and Gizab’s province has been reported differently since, a reminder that on these highland maps a district can change its province the way weather changes: by decree, and not always with a clear sky after. This page prints the two settled moves — 2004 to Daikundi, 2006 to Uruzgan — and leaves the rest to the mapmakers.',
            fa: 'مرز نو آرام ننشست. گیزاب، که هنگام ایجاد در دایکندی شمرده می‌شد، در ۲۰۰۶ به ارزگان بازگردانده شد — و ولایت گیزاب از آن پس گونه‌گون گزارش شده است، یادآوری که بر این نقشه‌های بلندی یک ولسوالی می‌تواند ولایتش را چنان عوض کند که هوا عوض می‌شود: با فرمان، و نه همیشه با آسمانی صاف پس از آن. این صفحه دو جابه‌جایی قطعی را چاپ می‌کند — ۲۰۰۴ به دایکندی، ۲۰۰۶ به ارزگان — و باقی را به نقشه‌سازان می‌سپارد.',
            ps: 'نوې پوله ارامه نه شوه. ګیزاب، چې د جوړېدو پر مهال په دایکندي کې شمېرل کېده، په ۲۰۰۶ کې بېرته ارزګان ته ولېږدول شو — او د ګیزاب ولایت له هغه وروسته بېلابېل راپور شوی، یو یادونه چې پر دې لوړو نقشو یوه ولسوالي خپل ولایت داسې بدلولی شي لکه هوا چې بدلېږي: په فرمان، او نه تل له هغې وروسته په صاف اسمان سره. دا پاڼه دوه قطعي لېږدونه چاپوي — ۲۰۰۴ دایکندي ته، ۲۰۰۶ ارزګان ته — او پاتې نقشه جوړوونکو ته پرېږدي.',
          },
        ],
      },
      {
        heading: { en: 'The neighbour who went first', fa: 'همسایه‌ای که نخست رفت', ps: 'هغه ګاونډی چې لومړی لاړ' },
        body: [
          {
            en: 'Daikundi’s story belongs beside Bamiyan’s. In 2005 the neighbouring province received Habiba Sarabi as governor — the first woman to govern any Afghan province, whose own story stands in this library. Between them, the two Hazara provinces of the highlands quietly rewrote who could hold office in Afghanistan: first a woman governing a province, and then, in Daikundi’s small capital, a woman governing a city.',
            fa: 'داستان دایکندی در کنار بامیان می‌نشیند. در ۲۰۰۵ ولایت همسایه حبیبه سرابی را چون والی پذیرفت — نخستین زنی که بر هر ولایت افغان فرمان راند، و داستان خودش در این کتابخانه ایستاده است. میانشان، دو ولایت هزارهٔ بلندی‌ها خاموشانه بازنویسی کردند که در افغانستان چه کسی می‌تواند منصب بگیرد: نخست زنی حاکم بر یک ولایت، و سپس، در مرکز کوچک دایکندی، زنی حاکم بر یک شهر.',
            ps: 'د دایکندي کیسه د بامیان تر څنګ ځای لري. په ۲۰۰۵ کې ګاونډي ولایت حبیبه سرابي د والي په توګه ومنله — لومړۍ ښځه چې پر کوم افغان ولایت یې حکومت وکړ، او خپله کیسه یې په دې کتابتون کې ولاړه ده. د دواړو ترمنځ، د لوړو سیمو دوو هزاره ولایتونو په چپتیا سره بیا ولیکل چې په افغانستان کې څوک منصب نیولی شي: لومړی یوه ښځه پر یوه ولایت واکمنه، او بیا، د دایکندي په کوچني مرکز کې، یوه ښځه پر یوه ښار واکمنه.',
          },
        ],
      },
      {
        heading: { en: 'Azra Jafari, mayor of Nili', fa: 'عذرا جعفری، شاروال نیلی', ps: 'عذرا جعفري، د نیلي ښارواله' },
        body: [
          {
            en: 'In December 2008, Azra Jafari took office as mayor of Nili — the first woman to serve as a mayor anywhere in Afghanistan. She came to the job from Daikundi’s own civic life: work with refugees returned from Iran, a place on the loya jirga that wrote the post-2001 order, and the province’s small world of schools and clinics. A United States Embassy cable of 2009, reporting her appointment, noted what it meant in Nili: a Hazara woman, running a town, in a province that had itself existed for less than five years.',
            fa: 'در دسمبر ۲۰۰۸، عذرا جعفری به‌حیث شاروال نیلی به کار آغاز کرد — نخستین زنی که در هر جای افغانستان شاروال شد. او به این کار از زندگی مدنی خود دایکندی آمد: کار با مهاجران بازگشته از ایران، جایی در لویه‌جرگه‌ای که نظم پسا-۲۰۰۱ را نوشت، و جهان کوچک مکتب‌ها و کلینیک‌های این ولایت. یک کیبل سفارت آمریکا در ۲۰۰۹، در گزارش انتصابش، یادداشت کرد که در نیلی چه معنا داشت: زنی هزاره، گردانندهٔ یک شهر، در ولایتی که خودش کمتر از پنج سال عمر داشت.',
            ps: 'په ډسمبر ۲۰۰۸ کې، عذرا جعفري د نیلي ښاروالې په توګه کار پیل کړ — لومړۍ ښځه چې د افغانستان په کوم ځای کې ښارواله شوه. هغه دې کار ته د دایکندي له خپل مدني ژوند څخه راغله: له ایران څخه له راستنو شویو کډوالو سره کار، په هغه لویه جرګه کې ځای چې د ۲۰۰۱ وروسته نظم یې ولیکه، او د دې ولایت د مکتبونو او کلینیکونو کوچنۍ نړۍ. د ۲۰۰۹ د امریکا سفارت یوه کیبل، د هغې د ټاکنې په راپور کې، یادونه وکړه چې په نیلي کې یې څه معنا درلوده: یوه هزاره ښځه، یو ښار چلوي، په هغه ولایت کې چې پخپله یې له پنځو کلونو لږ عمر درلود.',
          },
          {
            en: 'Her mayoralty was practical before it was symbolic: streets, services, a town hall for a capital that had been a district town a few years earlier. How long exactly she served is reported inconsistently in the sources — a January 2014 end is sometimes given but not confirmed — so this page prints the certain part: the December 2008 start, and the first it represents. In the province drawn in 2004, the mayor of 2008 was a woman, and Afghanistan’s map of the possible had moved twice in four years.',
            fa: 'شاروالی‌اش پیش از نمادین بودن کاربردی بود: سرک‌ها، خدمات، یک تالار شهر برای مرکزی که چند سال پیش‌تر شهرستانی بیش نبود. این‌که دقیقاً چه مدت خدمت کرد در منابع ناسازگار گزارش شده است — پایان جنوری ۲۰۱۴ گاه داده می‌شود اما تأیید نشده است — پس این صفحه بخش یقینی را چاپ می‌کند: آغاز دسمبر ۲۰۰۸، و نخستینی که نمایندگی می‌کند. در ولایتی که در ۲۰۰۴ کشیده شد، شاروال ۲۰۰۸ زن بود، و نقشهٔ ممکنات افغانستان در چهار سال دو بار جابه‌جا شده بود.',
            ps: 'د هغې ښاروالي له سمبولیک کېدو مخکې عملي وه: سړکونه، خدمتونه، د ښار یو تالار د هغه مرکز لپاره چې څو کاله مخکې یوازې یوه ولسوالي وه. دا چې دقیقاً څومره موده یې خدمت وکړ په سرچینو کې ناسازګار راپور شوی — د جنوري ۲۰۱۴ پای کله کله ورکول کېږي خو تایید شوی نه دی — نو دا پاڼه یقیني برخه چاپوي: د ډسمبر ۲۰۰۸ پیل، او هغه لومړیتوب چې استازیتوب یې کوي. په هغه ولایت کې چې په ۲۰۰۴ کې رسم شو، د ۲۰۰۸ ښارواله یوه ښځه وه، او د افغانستان د ممکناتو نقشه په څلورو کلونو کې دوه ځله خوځېدلې وه.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Daikundi was created in March 2004 from the northern districts of Uruzgan, as Afghanistan’s 32nd province, with its capital at Nili.',
          fa: 'دایکندی در مارچ ۲۰۰۴ از ولسوالی‌های شمالی ارزگان ایجاد شد، چون سی‌ودومین ولایت افغانستان، با مرکزش در نیلی.',
          ps: 'دایکندي په مارچ ۲۰۰۴ کې د ارزګان له شمالي ولسوالیو جوړ شو، د افغانستان د ۳۲م ولایت په توګه، په مرکز نیلي سره.',
        },
        source: 'Afghanistan Analysts Network; Encyclopaedia Iranica',
      },
      {
        text: {
          en: 'Gizab district, counted in Daikundi at its creation, was transferred back to Uruzgan in 2006.',
          fa: 'ولسوالی گیزاب، که هنگام ایجاد دایکندی در آن شمرده می‌شد، در ۲۰۰۶ به ارزگان بازگردانده شد.',
          ps: 'ګیزاب ولسوالي، چې د دایکندي د جوړېدو پر مهال په کې شمېرل کېده، په ۲۰۰۶ کې بېرته ارزګان ته ولېږدول شوه.',
        },
        source: 'Afghanistan Analysts Network',
      },
      {
        text: {
          en: 'Azra Jafari took office as mayor of Nili in December 2008 — the first woman mayor in Afghanistan.',
          fa: 'عذرا جعفری در دسمبر ۲۰۰۸ به‌حیث شاروال نیلی به کار آغاز کرد — نخستین شاروال زن در افغانستان.',
          ps: 'عذرا جعفري په ډسمبر ۲۰۰۸ کې د نیلي ښاروالې په توګه کار پیل کړ — په افغانستان کې لومړۍ ښځه ښارواله.',
        },
        source: 'Oxfam (2014); U.S. Embassy Kabul cable 09KABUL581 (2009)',
      },
    ],
    sources: [
      { label: 'Afghanistan Analysts Network — Daikundi province reporting', url: 'https://www.afghanistan-analysts.org' },
      { label: 'Oxfam — Azra Jafari profile (2014)', url: 'https://www.oxfam.org' },
      { label: 'U.S. Embassy Kabul cable 09KABUL581 (2009), via WikiLeaks' },
    ],
    credits: [
      'Hero photograph (the town of Nili, capital of Daikundi): Hazara-Birar — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['habiba-sarabi', 'hazara-hazarajat', 'daikundi-almonds'],
  },
  {
    slug: 'shorwa',
    sections: [
      {
        heading: { en: 'The soup of vegetables', fa: 'سوپ سبزیجات', ps: 'د سبزیو سوپ' },
        body: [
          {
            en: 'Some dishes carry their description in their name. Shorwa-e-tarkari is, in the cuisine reference’s own gloss, “soup of vegetables” — a broth of meat and beans with potatoes and carrots, built for the middle of the day. It is not ceremony food. It is lunch: the working soup of the Afghan table.',
            fa: 'برخی خوراک‌ها وصفشان را در نامشان می‌برند. شوربای ترکاری، به تفسیر خود مرجع آشپزی، «سوپ سبزیجات» است — آبی از گوشت و لوبیا با کچالو و زردک، ساخته برای میانهٔ روز. خوراک مراسم نیست. ناهار است: سوپ کاری سفرهٔ افغان.',
            ps: 'ځینې خواړه خپل بیان په نوم کې وړي. شوروا ترکاری، د پخلنځي مرجع په خپل تفسیر کې، «د سبزیو سوپ» دی — د غوښې او لوبیا شوروا په کچالو او ګازرو سره، د ورځې منځ لپاره جوړه شوې. د مراسمو خواړه نه ده. غرمه ده: د افغان دسترخوان کاري سوپ.',
          },
          {
            en: 'It belongs to a wider soup shelf — the same shelf as aush, the noodle soup, and the slow meat broths — but shorwa’s mark is its plainness: what the house has, in broth, hot. Meat when there is meat; beans and vegetables carrying it when there is not.',
            fa: 'از آنِ قفسهٔ گسترده‌تر سوپ‌هاست — همان قفسهٔ آش، سوپ رشته، و آب‌های آهستهٔ گوشت — اما نشان شوربا سادگی‌اش است: آنچه خانه دارد، در آب، گرم. گوشت وقتی گوشت هست؛ لوبیا و سبزیجات برندهٔ آن وقتی نیست.',
            ps: 'دا د سوپونو د پراخې المارۍ ده — هماغه المارۍ لکه آش، نودل سوپ، او ورو غوښې شورواګانې — خو د شوروا نښه ساده‌توب دی: هغه څه چې کور لري، په شوروا کې، ګرم. غوښه کله چې غوښه وي؛ لوبیا او سبزي هغه وړي کله چې نه وي.',
          },
        ],
      },
      {
        heading: { en: 'Bread in, not beside', fa: 'نان درون، نه کنار', ps: 'ډوډۍ په کې، نه څنګ ته' },
        body: [
          {
            en: 'How shorwa is eaten matters as much as how it is cooked. In the Ghazni style — one regional style, recorded by a found-and-feasted survey of the country’s regional cooking — the naan is torn into the soup itself, not served beside it: bread in the broth, softening, eaten with the soup as one dish.',
            fa: 'چگونگی خوردن شوربا به اندازهٔ چگونگی پختنش مهم است. در شیوهٔ غزنی — یک شیوهٔ منطقه‌ای، ثبت‌شده در یک بررسی پخته‌وخورده از آشپزی منطقه‌ای کشور — نان در خود سوپ تکه می‌شود، نه در کنارش: نان در آب، نرم‌شونده، خورده با سوپ چون یک خوراک.',
            ps: 'د شوروا خوړلو ډول هغومره مهم دی لکه د پخولو ډول. په غزني ډول کې — یو سیمه‌ییز ډول، د هېواد د سیمه‌ییز پخلنځي په یوه سروې کې ثبت شوی — ډوډۍ پخپله سوپ کې ټوټه کېږي، نه څنګ ته: ډوډۍ په شوروا کې، نرمېدونکې، له سوپ سره د یوه خواړه په توګه خوړل شوې.',
          },
          {
            en: 'That one gesture explains the whole soup shelf of this library: bread is never a side. It is the spoon you eat, the thickener, the second half of the dish. A bowl of shorwa without bread torn in is, by the Ghazni account, only half served.',
            fa: 'همان یک اشاره تمام قفسهٔ سوپ این کتابخانه را توضیح می‌دهد: نان هرگز کنار نیست. قاشقی است که با آن می‌خوری، غلیظ‌کننده، نیمهٔ دوم خوراک. یک کاسه شوربا بی‌نان تکه‌شده در آن، به روایت غزنی، تنها نیمه سرو شده است.',
            ps: 'هماغه یو اشاره د دې کتابتون ټوله د سوپ المارۍ تشریح کوي: ډوډۍ هېڅکله څنګ نه ده. هغه قاشوغه ده چې په کې خورې، ګاڼونکی، د خواړو دویمه نیمایی. یوه کاسه شوروا بې له ټوټه شوې ډوډۍ په کې، د غزني په روایت، یوازې نیم وړاندې شوې ده.',
          },
        ],
      },
      {
        heading: { en: 'The poorer cousins', fa: 'خویشاوندان فقیرتر', ps: 'بېوزله خپلوان' },
        body: [
          {
            en: 'The soup family keeps its humblest members with pride. Peyawa — also called eshkana — is a soup of flour, onions, potatoes and eggs: no meat, no ceremony, built from the shelf. Owmach is its flour-and-yoghurt sibling, sour and plain. Between shorwa at the centre and peyawa at the edge, the family covers the whole economy of the house — feast days and lean days, one broth logic.',
            fa: 'خانوادهٔ سوپ فروتن‌ترین اعضایش را با افتخار نگه می‌دارد. پیاوه — اشکنه نیز نامیده — سوپی از آرد، پیاز، کچالو و تخم‌مرغ است: بی‌گوشت، بی‌مراسم، ساخته از قفسه. اوماج خواهر آرد و ماست آن است، ترش و ساده. میان شوربا در مرکز و پیاوه در لبه، خانواده تمام اقتصاد خانه را می‌پوشاند — روزهای جشن و روزهای تنگی، یک منطق آب.',
            ps: 'د سوپ کورنۍ خپل تر ټولو عاجز غړي په ویاړ ساتي. پیاوه — اشکنه هم بلل کېږي — د اوړو، پیاز، کچالو او هګیو سوپ دی: بې غوښې، بې مراسمو، له المارۍ جوړ شوی. اوماج د هغه د اوړو او مستو خور ده، تروش او ساده. د شوروا په منځ او پیاوه په څنډه ترمنځ، کورنۍ د کور ټول اقتصاد پوښي — د جشن ورځې او تنګې ورځې، یو شوروا منطق.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Shorwa-e-tarkari means “soup of vegetables”: a broth of meat and beans with potatoes and carrots.',
          fa: 'شوربای ترکاری یعنی «سوپ سبزیجات»: آبی از گوشت و لوبیا با کچالو و زردک.',
          ps: 'شوروا ترکاری معنا «د سبزیو سوپ»: د غوښې او لوبیا شوروا په کچالو او ګازرو سره.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
      {
        text: {
          en: 'In the Ghazni style, as a survey of regional Afghan cooking records it, the naan is torn into the soup, not served beside it.',
          fa: 'در شیوهٔ غزنی، چنان‌که یک بررسی آشپزی منطقه‌ای افغان ثبت می‌کند، نان در سوپ تکه می‌شود، نه در کنارش.',
          ps: 'په غزني ډول کې، لکه د افغان سیمه‌ییز پخلنځي یوه سروې چې ثبتوي، ډوډۍ په سوپ کې ټوټه کېږي، نه څنګ ته.',
        },
        source: 'Found & Feasted — Afghanistan regional survey',
      },
      {
        text: {
          en: 'Peyawa (eshkana) is a soup of flour, onions, potatoes and eggs; owmach is a flour-and-yoghurt soup.',
          fa: 'پیاوه (اشکنه) سوپی از آرد، پیاز، کچالو و تخم‌مرغ است؛ اوماج سوپ آرد و ماست است.',
          ps: 'پیاوه (اشکنه) د اوړو، پیاز، کچالو او هګیو سوپ دی؛ اوماج د اوړو او مستو سوپ دی.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
    ],
    sources: [
      { label: 'Cuisine of Afghanistan — Wikipedia', url: 'https://en.wikipedia.org/wiki/Cuisine_of_Afghanistan' },
      { label: 'Found & Feasted — Afghanistan regional survey' },
    ],
    credits: [
      'Hero photograph (a bowl of Afghan shorba with Kandahari naan): Miansari66 — CC0 — via Wikimedia Commons.',
    ],
    related: ['aush', 'naan-varieties', 'the-chaikhana'],
  },
  {
    slug: 'firni-sweet-end',
    sections: [
      {
        heading: { en: 'Fruit first', fa: 'نخست میوه', ps: 'لومړی مېوه' },
        body: [
          {
            en: 'Begin with the honest rule of the Afghan table: dessert is usually fruit. The meal ends with what the orchard gives — melons, grapes, whatever is in season — and cooked sweets are the exception, kept for the days that ask for them. Firni is the first of those exceptions.',
            fa: 'با قانون صادقانهٔ سفرهٔ افغان آغاز کنید: دسر بیشتر میوه است. غذا با آنچه باغ می‌دهد پایان می‌یابد — خربزه، انگور، هرچه فصلش است — و شیرینی‌های پخته استثنااند، نگه‌داشته برای روزهایی که آن‌ها را می‌خواهند. فرنی نخستین آن استثناهاست.',
            ps: 'د افغان دسترخوان په رښتیني قانون پیل وکړئ: خواږه ډېر وخت مېوه ده. خواړه په هغه څه پای ته رسېږي چې باغ یې ورکوي — خټکي، انګور، هر څه چې فصل یې وي — او پخې خوږې استثنا دي، د هغو ورځو لپاره ساتل شوې چې هغه غواړي. فیرني د هغو استثناوو لومړۍ ده.',
          },
          {
            en: 'Firni is a milk pudding thickened with cornstarch — one cookbook’s careful comparison calls it similar to rice pudding without the rice. Into the milk go the perfumes of the celebration pantry: cardamom, rosewater, and pistachio scattered over the set surface.',
            fa: 'فرنی پودینگ شیری است غلیظ‌شده با نشاستهٔ جواری — مقایسهٔ دقیق یک کتاب آشپزی آن را شبیه پودینگ برنج بی‌برنج می‌خواند. در شیر عطرهای انبار جشن می‌روند: هل، گلاب، و پسته پاشیده بر سطح بسته‌شده.',
            ps: 'فیرني د شیدو پوډینګ دی په جوارو نشایسته ګاڼ شوی — د یوه اشپزي کتاب دقیقه پرتله هغه د وریجو پوډینګ ته ورته بولي بې له وریجو. په شیدو کې د جشن پانټري عطرونه ځي: هېل، ګلاب اوبه، او پسته پر جوړ شوي مخ شندل شوې.',
          },
        ],
      },
      {
        heading: { en: 'The sweet cousins', fa: 'خویشاوندان شیرین', ps: 'خوږي خپلوان' },
        body: [
          {
            en: 'Firni does not stand alone on the celebration tray. Shir berenj is the rice pudding proper; sholeh zard the saffron rice pudding; falooda brings noodles and syrup; shir yakh is the ice cream; and gosh-e feel — “elephant’s ear” — is the fried pastry whose name is a small joke at the table.',
            fa: 'فرنی تنها بر سفرهٔ جشن نمی‌ایستد. شیربرنج پودینگ برنج به معنای درست است؛ شله‌زرد پودینگ برنج زعفرانی؛ فالوده رشته و شربت می‌آورد؛ شیریخ بستنی است؛ و گوش فیل — «گوش فیل» — شیرینی سرخ‌شده‌ای است که نامش شوخی کوچکی سر سفره است.',
            ps: 'فیرني یوازې د جشن پر دسترخوان نه ولاړه ده. شیر برنج د وریجو پوډینګ په سم معنا دی؛ شوله زرد د زعفرانو د وریجو پوډینګ؛ فالوده نودلونه او شربت راوړي؛ شیر یخ ایسکریم دی؛ او ګوش فیل — «د فیل غوږ» — هغه سره شوې خوږه ده چې نوم یې په دسترخوان کې کوچنۍ ټوکه ده.',
          },
          {
            en: 'Beside the puddings sit the biscuits: kolcha, the round cookies baked in the clay oven, plain or stuffed with nuts — the sweet that keeps, travels, and waits in the tin for a guest. The celebration table is a shelf of small things, each with its day.',
            fa: 'در کنار پودینگ‌ها بسکویت‌ها می‌نشینند: کلچه، کلچه‌های گرد پخته در تنور گلی، ساده یا پرشده با مغزها — شیرینی‌ای که می‌ماند، سفر می‌کند، و در قوطی منتظر مهمان است. سفرهٔ جشن قفسه‌ای از چیزهای کوچک است، هر یک با روز خودش.',
            ps: 'د پوډینګونو څنګ ته بسکویټونه ناست دي: کلچه، ګردې کلچې په خټین تنور کې پخې شوې، ساده یا په مغزو ډکې شوې — هغه خوږه چې پاتې کېږي، سفر کوي، او په ډبي کې مېلمه ته منتظره وي. د جشن دسترخوان د کوچنیو شیانو المارۍ ده، هر یو په خپله ورځ.',
          },
        ],
      },
      {
        heading: { en: 'What the tray means', fa: 'سفره چه می‌گوید', ps: 'دستر خوان څه وايي' },
        body: [
          {
            en: 'Read the sweet end of the meal as the table’s punctuation. Fruit is the everyday full stop. Firni and its cousins are the exclamation — cardamom and rosewater marking a wedding, a feast day, a guest worth cooking for. Even sheer khurma, the vermicelli pudding of Eid tables, belongs to this same grammar: sweetness is how the Afghan table says the day is not ordinary.',
            fa: 'پایان شیرین غذا را چون نشانه‌گذاری سفره بخوانید. میوه نقطهٔ هر روزه است. فرنی و خویشاوندانش علامت تعجب‌اند — هل و گلاب نشانهٔ عروسی، روز جشن، مهمانی که ارزش پختن دارد. حتی شیرخورما، پودینگ رشتهٔ سفره‌های عید، از آنِ همین دستور زبان است: شیرینی راهی است که سفرهٔ افغان با آن می‌گوید روز عادی نیست.',
            ps: 'د خوړو خوږ پای د دسترخوان د نښو په توګه ولولئ. مېوه ورځنۍ ټکی دی. فیرني او خپلوان یې د تعجب نښه دي — هېل او ګلاب اوبه د واده، جشن ورځې، هغه مېلمه نښه کوي چې د پخولو ارزښت لري. حتی شیر خورما، د اختر دسترخوانونو د نودلونو پوډینګ، د همدې ګرامر دی: خوږوالی هغه لاره ده چې افغان دسترخوان په کې وايي ورځ عادي نه ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Dessert in Afghanistan is usually fruit; firni — a milk pudding thickened with cornstarch — is among the cooked exceptions.',
          fa: 'دسر در افغانستان بیشتر میوه است؛ فرنی — پودینگ شیری غلیظ‌شده با نشاستهٔ جواری — میان استثناهای پخته است.',
          ps: 'په افغانستان کې خواږه ډېر وخت مېوه ده؛ فیرني — د شیدو پوډینګ په جوارو نشایسته ګاڼ شوی — په پخو استثناوو کې دی.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
      {
        text: {
          en: 'Firni is flavoured with cardamom, rosewater and pistachios.',
          fa: 'فرنی با هل، گلاب و پسته طعم‌دار می‌شود.',
          ps: 'فیرني په هېل، ګلاب اوبو او پستې خوندورېږي.',
        },
        source: 'Intercontinental Chef — Firni recipe',
      },
      {
        text: {
          en: 'The sweet shelf around it: shir berenj (rice pudding), sholeh zard (saffron rice pudding), falooda, shir yakh (ice cream), gosh-e feel (“elephant’s ear” pastry) and kolcha, clay-oven cookies.',
          fa: 'قفسهٔ شیرین گرد آن: شیربرنج (پودینگ برنج)، شله‌زرد (پودینگ برنج زعفرانی)، فالوده، شیریخ (بستنی)، گوش فیل (شیرینی «گوش فیل») و کلچه، کلچه‌های تنور گلی.',
          ps: 'د هغه په چاپېر خوږه المارۍ: شیر برنج (د وریجو پوډینګ)، شوله زرد (د زعفرانو د وریجو پوډینګ)، فالوده، شیر یخ (ایسکریم)، ګوش فیل («د فیل غوږ» خوږه) او کلچه، د خټین تنور کلچې.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
    ],
    sources: [
      { label: 'Cuisine of Afghanistan — Wikipedia', url: 'https://en.wikipedia.org/wiki/Cuisine_of_Afghanistan' },
      { label: 'Intercontinental Chef — Firni (Afghan milk pudding)' },
    ],
    credits: [
      'Hero photograph (a bowl of firni, the cardamom milk pudding): Sumit Surai — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['doogh', 'aush', 'the-chaikhana'],
  },
  {
    slug: 'doogh',
    sections: [
      {
        heading: { en: 'After tea', fa: 'پس از چای', ps: 'له چای وروسته' },
        body: [
          {
            en: 'Tea rules the Afghan day — this library has a whole chaikhana story to prove it. But the cuisine reference names the runner-up plainly: doogh is the second most consumed drink in the country. Yoghurt and water, whisked with mint — sometimes cucumber — served cold. That is the whole recipe, and it is enough.',
            fa: 'چای بر روز افغان فرمان می‌راند — این کتابخانه یک داستان کامل چایخانه دارد تا ثابتش کند. اما مرجع آشپزی دومی را آشکارا نام می‌برد: دوغ دومین نوشیدنی پرمصرف کشور است. ماست و آب، زده با نعنا — گاه خیار — سرد خورده. همین تمام دستور است، و کافی است.',
            ps: 'چای پر افغان ورځ واکمني کوي — دا کتابتون د چایخانې بشپړه کیسه لري چې ثابته یې کړي. خو د پخلنځي مرجع دویم په ښکاره نوموي: دوغ د هېواد دویم تر ټولو ډېر څښل شوی څښاک دی. مستې او اوبه، په نعنا وهل شوې — کله بادرنګ — ساړه وړاندې شوي. همدا ټول ترکیب دی، او بس دی.',
          },
          {
            en: 'Doogh belongs to summer lunch — the cold glass beside hot food in the hot months, the yoghurt’s sourness cutting the meal’s richness the way the kebab’s sumac does. In some mouths it goes by its other names: shomleh, shlombeh — the drink has regional passports like everything else on this table.',
            fa: 'دوغ از آنِ ناهار تابستان است — گیلاس سرد در کنار غذای گرم در ماه‌های گرم، ترشی ماست برندهٔ پرمایگی غذا چنان‌که سماق کباب می‌بُرد. در برخی دهان‌ها به نام‌های دیگرش می‌رود: شومله، شلومبه — این نوشیدنی چون هر چیز دیگر این سفره گذرنامه‌های منطقه‌ای دارد.',
            ps: 'دوغ د اوړي د غرمې دی — ساړه ګیلاس د ګرم خواړه څنګ ته په ګرمو میاشتو کې، د مستو تروشوالی د خوړو بډایي پرې کوي لکه د کباب سماق. په ځینو خولو کې په نورو نومونو ځي: شومله، شلومبه — دا څښاک لکه د دې دسترخوان هر بل څه سیمه‌ییز پاسپورټونه لري.',
          },
        ],
      },
      {
        heading: { en: 'Qoroot — the yoghurt that travels', fa: 'قروت — ماستی که سفر می‌کند', ps: 'قروت — هغه مستې چې سفر کوي' },
        body: [
          {
            en: 'Doogh is the fresh face of a whole preserved-yoghurt web — the country’s answer to milk that will not keep. At its far end stands qoroot: soured buttermilk, salted, boiled down and pressed into hard balls, shelf-stable for the road and the winter. Rehydrated, qoroot becomes the sauce poured over mantu and ashak — the dumpling stories in this library are sauced by it.',
            fa: 'دوغ چهرهٔ تازهٔ یک تار کامل ماست نگهداری‌شده است — پاسخ کشور به شیری که نمی‌ماند. در سر دور آن قروت می‌ایستد: دوغ ترش، نمک‌زده، جوشانده و فشرده در گوله‌های سخت، ماندگار برای راه و زمستان. قروت بازآب‌شده سسی می‌شود ریخته بر منتو و آشک — داستان‌های دامپلینگ این کتابخانه با آن سس‌دار می‌شوند.',
            ps: 'دوغ د ساتل شویو مستو د بشپړ جال تازه څېره ده — د هېواد ځواب هغه شیدو ته چې نه پاتې کېږي. په لرې سر کې قروت ولاړ دی: تروشې شیدې، مالګینې شوې، اېشول شوې او په کلکو ګولو کې فشار شوې، د لارې او ژمي لپاره ساتونکې. بیا اوبه شوی قروت هغه سس کېږي چې پر منتو او آشک اچول کېږي — د دې کتابتون ډمپلینګ کیسې په هغه سس کېږي.',
          },
        ],
      },
      {
        heading: { en: 'Chakka — the middle speed', fa: 'چکه — سرعت میانه', ps: 'چکه — منځنی چټکتیا' },
        body: [
          {
            en: 'Between the fresh glass and the hard ball sits chakka — yoghurt strained thick in cloth — the same chakka that crowns the aush bowl in this wave. Fresh, strained, dried: one ingredient at three speeds, and a summer drink at the start of the line.',
            fa: 'میان گیلاس تازه و گولهٔ سخت چکه می‌نشیند — ماست غلیظ صاف‌شده در پارچه — همان چکه‌ای که کاسهٔ آش این موج را تاج می‌گذارد. تازه، صاف‌شده، خشک: یک ماده در سه سرعت، و یک نوشیدنی تابستان در آغاز خط.',
            ps: 'د تازه ګیلاس او کلکې ګولې ترمنځ چکه ناسته ده — په ټوکې کې صاف شوې ګاڼې مستې — هماغه چکه چې د دې څپې آش کاسې ته تاج ږدي. تازه، صاف شوې، وچې: یو توکی په درې چټکتیاوو، او یو اوړی څښاک د کرښې په پیل کې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Doogh is the second most consumed drink in Afghanistan, after tea.',
          fa: 'دوغ دومین نوشیدنی پرمصرف افغانستان است، پس از چای.',
          ps: 'دوغ د افغانستان دویم تر ټولو ډېر څښل شوی څښاک دی، له چای وروسته.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
      {
        text: {
          en: 'Doogh is yoghurt and water flavoured with mint, sometimes with cucumber; it is also called shomleh or shlombeh.',
          fa: 'دوغ ماست و آب است طعم‌دار با نعنا، گاه با خیار؛ شومله یا شلومبه نیز نامیده می‌شود.',
          ps: 'دوغ مستې او اوبه دي په نعنا خوندورې شوې، کله په بادرنګ؛ شومله یا شلومبه هم بلل کېږي.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
      {
        text: {
          en: 'Qoroot is soured buttermilk, salted, boiled and pressed into balls; rehydrated, it sauces mantu and ashak.',
          fa: 'قروت دوغ ترش است، نمک‌زده، جوشانده و فشرده در گوله‌ها؛ بازآب‌شده، منتو و آشک را سس می‌دهد.',
          ps: 'قروت تروشې شیدې دي، مالګینې شوې، اېشول شوې او په ګولو کې فشار شوې؛ بیا اوبه شوې، منتو او آشک ته سس ورکوي.',
        },
        source: 'Cuisine of Afghanistan — Wikipedia',
      },
    ],
    sources: [
      { label: 'Cuisine of Afghanistan — Wikipedia', url: 'https://en.wikipedia.org/wiki/Cuisine_of_Afghanistan' },
    ],
    credits: [
      'Hero photograph (a glass of mint doogh — the yoghurt drink of the region): Hamdigumus — CC0 — via Wikimedia Commons.',
    ],
    related: ['aush', 'mantu', 'the-chaikhana'],
  },  // ---- Wave 11: Culture II — Codes, Faith & Scripts ----
  {
    slug: 'the-chaadaree',
    sections: [
      {
        heading: { en: 'Two names for one garment', fa: 'دو نام برای یک پوشاک', ps: 'د یوه لباس دوه نومونه' },
        body: [
          {
            en: 'Burqa is the Pakistani term. Chadari — chaadaree — is the name used in Afghanistan for a closely related garment, and this page follows the Textile Research Centre in Leiden, whose exhibition on regional dress records the garment piece by piece.',
            fa: 'برقه واژهٔ پاکستانی است. چادری — چادری — نامی است که در افغانستان برای پوشاکی نزدیک به آن به کار می‌رود، و این صفحه از مرکز پژوهش‌های نساجی در لیدن پیروی می‌کند، که نمایشگاهش دربارهٔ پوشاک منطقه‌ای این پوشاک را تکه‌تکه ثبت کرده است.',
            ps: 'برقه پاکستانۍ اصطلاح ده. چادري هغه نوم دی چې په افغانستان کې د یوه نږدې لباس لپاره کارېږي، او دا پاڼه په لایډن کې د نساجۍ څېړنیز مرکز تعقیبوي، چې د سیمه‌ییز لباس نندارتون یې دا لباس ټوټه په ټوټه ثبت کړی دی.',
          },
          {
            en: 'How it is made: the Afghan chadari consists of a cap, a body covering and a separate face-veil panel. Unlike the Pakistani burqa, its panel carries the eye grid within it, and its body covering is made with tight, pressed pleats — the pleats that give the blue chadari its falling, folded shape.',
            fa: 'چگونه ساخته می‌شود: چادری افغان از یک کلاه، یک پوشش بدن و یک پارچهٔ جدا برای روی چهره ساخته می‌شود. برخلاف برقهٔ پاکستانی، شبکهٔ چشم در درون همان پارچهٔ چهره نشسته است، و پوشش بدنش با چین‌های تنگ و فشرده ساخته می‌شود — چین‌هایی که به چادری آبی شکل افتاده و تاخورده‌اش را می‌دهند.',
            ps: 'څنګه جوړېږي: افغان چادري له یوې خولۍ، د بدن له یوه پوښ او د مخ له یوې جلا پردې جوړه ده. د پاکستانۍ برقې برخلاف، د سترګو جال یې په هماغې پردې کې ناست دی، او د بدن پوښ یې په تنګو، کښل شویو چینونو جوړ شوی — هغه چینونه چې شنه چادري ته یې لوېدلی، تاو شوی شکل ورکوي.',
          },
        ],
      },
      {
        heading: { en: 'What it signalled', fa: 'چه نشانی داشت', ps: 'څه نښه یې لرله' },
        body: [
          {
            en: 'Garments of this style have been worn by Muslim women in what is now Pakistan and northern India for over four hundred years, and a closely related version in Afghanistan for about two hundred years. Historically, total covering in public was a local custom bound up with respectability, honour and social status.',
            fa: 'پوشاک‌هایی با این سبک بیش از چهارصد سال است که زنان مسلمان در سرزمینی که امروز پاکستان و شمال هند است می‌پوشند، و گونه‌ای نزدیک به آن در افغانستان حدود دوصد سال. در تاریخ، پوشش کامل در انظار عمومی رسمی محلی بود گره‌خورده با احترام، عزت و منزلت اجتماعی.',
            ps: 'د دې ډول لباسونه له څلور سوه کلونو راهیسې مسلمانو ښځو په هغه خاوره اغوستي چې نن پاکستان او شمالي هند دی، او نږدې بڼه یې په افغانستان کې شاوخوا دوه سوه کاله. په تاریخ کې، په عامه کې بشپړ پټېدل یو محلي دود و چې له درناوي، عزت او ټولنیز منزلت سره تړلی و.',
          },
          {
            en: 'The HERA Atlas describes the pleated-crown blue chadari as an urban garment of relatively recent standardisation, and other scholarship describes it as originally a town fashion of middle-class women — worn, one account says, to signal that they did not have to work with their hands. For rural women busy in the fields, a headscarf draped over an embroidered cap was more practical, and they reserved the chadari for visits to town.',
            fa: 'اطلس هرا چادری آبی تاج‌چین‌دار را پوشاکی شهری با یکسان‌سازی نسبتاً تازه وصف می‌کند، و پژوهش‌های دیگر آن را در اصل مُد شهری زنان طبقهٔ میانه می‌دانند — پوشیده، چنان‌که یک روایت می‌گوید، تا نشان دهد که مجبور نیستند با دست‌هایشان کار کنند. برای زنان روستایی پرکار در کشتزارها، روسری‌ای بر کلاه گلدوزی‌شده کارسازتر بود، و چادری را برای رفتن به شهر نگه می‌داشتند.',
            ps: 'د هرا اطلس شنه چین‌تاج‌لرونکې چادري یو ښاري لباس بولي چې یو ډول کېدل یې نسبتاً تازه دي، او نورې څېړنې یې په اصل کې د منځنۍ طبقې د ښځو ښاري فیشن بولي — اغوستل شوې، لکه یو روایت وايي، ترڅو وښيي چې دوی اړ نه دي په لاسونو کار وکړي. د پټیو بوختو کلیوالو ښځو لپاره، پر ګلدوزي خولۍ اچول شوی ټیکری ډېر عملي و، او چادري یې ښار ته د تګ لپاره ساتله.',
          },
        ],
      },
      {
        heading: { en: 'Compulsion, and meanings', fa: 'اجبار، و معانی', ps: 'جبر، او معناوې' },
        body: [
          {
            en: 'Compulsion is recent and political, and is stated here as fact. The Textile Research Centre records that in the late twentieth century Afghan urban women were forced, rather than required by tradition, to wear these garments by the Taliban (1996–2001), on grounds not shared by all Afghan men and women. The HERA Atlas records that a Taliban decree in May 2022 required women to cover their faces in public.',
            fa: 'اجبار تازه و سیاسی است، و این‌جا چون واقعیت گفته می‌شود. مرکز پژوهش‌های نساجی ثبت می‌کند که در اواخر سدهٔ بیستم زنان شهری افغان از سوی طالبان (۱۹۹۶–۲۰۰۱) به پوشیدن این پوشاک‌ها مجبور شدند، نه آن‌که سنت آن را خواسته باشد، بر دلایلی که همهٔ مردان و زنان افغان در آن شریک نبودند. اطلس هرا ثبت می‌کند که فرمانی از طالبان در مهٔ ۲۰۲۲ زنان را ملزم کرد چهره‌هایشان را در انظار عمومی بپوشانند.',
            ps: 'جبر تازه او سیاسي دی، او دلته د حقیقت په توګه ویل کېږي. د نساجۍ څېړنیز مرکز ثبتوي چې د شلمې پېړۍ په وروستیو کې افغان ښاري ښځې د طالبانو له خوا (۱۹۹۶–۲۰۰۱) دې لباسونو اغوستو ته مجبورې شوې، نه دا چې دود یې غوښتنه کړې وي، پر هغو دلایلو چې ټول افغان نارینه او ښځې پرې ګډ نه وو. د هرا اطلس ثبتوي چې د طالبانو یوه فرمان په ۲۰۲۲ مې کې ښځې مکلفې کړې چې په عامه ځایونو کې خپل مخونه پټ کړي.',
          },
          {
            en: 'Meanings differ, and this page does not pretend otherwise. The Textile Research Centre also records that the chadari afforded many women protection from unwanted attention and a measure of anonymity. One garment: custom, status, compulsion and shelter have all been carried in its pleats, by different women, in different years.',
            fa: 'معانی فرق می‌کند، و این صفحه وانمود نمی‌کند که جز این است. مرکز پژوهش‌های نساجی همچنان ثبت می‌کند که چادری برای بسیاری زنان پناهی در برابر توجه ناخواسته و اندازه‌ای گمنامی فراهم می‌کرد. یک پوشاک: رسم، منزلت، اجبار و پناه همه در چین‌هایش حمل شده‌اند، از سوی زنانی گوناگون، در سال‌هایی گوناگون.',
            ps: 'معناوې توپیر لري، او دا پاڼه داسې نه ښيي چې بل ډول ده. د نساجۍ څېړنیز مرکز هم ثبتوي چې چادري ډېرو ښځو ته له ناخوښې پاملرنې خوندیتوب او یو څه ګومنامي ورکوله. یو لباس: دود، منزلت، جبر او پناه ټول یې په چینونو کې وړل شوي، د بېلابېلو ښځو له خوا، په بېلابېلو کلونو کې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Afghan chadari consists of a cap, a body covering and a separate face-veil panel whose eye grid sits within it; the body covering is made with tight, pressed pleats.',
          fa: 'چادری افغان از یک کلاه، یک پوشش بدن و یک پارچهٔ جدا برای چهره ساخته می‌شود که شبکهٔ چشم در درون آن است؛ پوشش بدن با چین‌های تنگ و فشرده ساخته می‌شود.',
          ps: 'افغان چادري له یوې خولۍ، د بدن له یوه پوښ او د مخ له یوې جلا پردې جوړه ده چې د سترګو جال یې په کې دی؛ د بدن پوښ په تنګو، کښل شویو چینونو جوړ شوی.',
        },
        source: 'Textile Research Centre, Leiden — “Beyond the Chador”',
      },
      {
        text: {
          en: 'The Textile Research Centre records that Afghan urban women were forced, rather than required by tradition, to wear these garments by the Taliban in 1996–2001.',
          fa: 'مرکز پژوهش‌های نساجی ثبت می‌کند که زنان شهری افغان در ۱۹۹۶–۲۰۰۱ از سوی طالبان به پوشیدن این پوشاک‌ها مجبور شدند، نه آن‌که سنت خواسته باشد.',
          ps: 'د نساجۍ څېړنیز مرکز ثبتوي چې افغان ښاري ښځې په ۱۹۹۶–۲۰۰۱ کې د طالبانو له خوا دې لباسونو اغوستو ته مجبورې شوې، نه دا چې دود غوښتي وي.',
        },
        source: 'Textile Research Centre, Leiden — “Beyond the Chador”',
      },
      {
        text: {
          en: 'A Taliban decree in May 2022 required women to cover their faces in public.',
          fa: 'فرمانی از طالبان در مهٔ ۲۰۲۲ زنان را ملزم کرد چهره‌هایشان را در انظار عمومی بپوشانند.',
          ps: 'د طالبانو یوه فرمان په ۲۰۲۲ مې کې ښځې مکلفې کړې چې په عامه ځایونو کې خپل مخونه پټ کړي.',
        },
        source: 'HERA Atlas — Afghanistan, National Dress',
      },
    ],
    sources: [
      { label: 'Textile Research Centre, Leiden — Burqa or Chadari', url: 'https://trc-leiden.nl/trc-digital-exhibition/index.php/beyond-the-chador-regional-dress-from-iran/itemlist/tag/burqaorchadari' },
      { label: 'HERA Atlas — Afghanistan, National Dress', url: 'https://hera.masegoinc.com/dashboard/country/AFG/atlas' },
      { label: 'History lessons — Afghan veiling history (The Free Library)', url: 'https://www.thefreelibrary.com/History+lessons-a084345151' },
    ],
    credits: [
      'Hero photograph (chadaris for sale in a Kabul market): Lenitha — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['perahan-tunban', 'the-chapan', 'karakul'],
  },

  {
    slug: 'childrens-games',
    sections: [
      {
        heading: { en: 'Bujal Bazi — marbles made of bone', fa: 'بجول‌بازی — تیله‌هایی از استخوان', ps: 'بجل‌بازي — له هډوکو جوړې ګولۍ' },
        body: [
          {
            en: 'Bujal bazi is a game resembling marbles, played with the knucklebones of sheep or goats. In many regional variations, the object is the same: to knock the opponent’s knucklebones out of a circle drawn in the dirt. The pieces cost nothing, fit in a pocket, and are replaced from the kitchen, not a shop.',
            fa: 'بجول‌بازی بازی‌ای شبیه تیله‌بازی است، با استخوان‌های بند انگشت گوسفند یا بز. در گونه‌های منطقه‌ای فراوان، هدف یکی است: بیرون زدن استخوان‌های حریف از دایره‌ای کشیده در خاک. قطعه‌ها هیچ هزینه ندارند، در جیب جا می‌شوند، و جایگزینشان از آشپزخانه می‌آید، نه از دکان.',
            ps: 'بجل‌بازي یوه لوبه ده چې ګولیو ته ورته ده، د پسونو یا وزو د ګوتو په هډوکو لوبېږي. په ډېرو سیمه‌ییزو بڼو کې، موخه یوه ده: د سیال هډوکي له هغې کړۍ وباسل چې په خاوره کې کښل شوې وي. ټوټې هېڅ لګښت نه لري، په جیب کې ځایېږي، او بدیل یې له پخلنځي راځي، نه له دوکانه.',
          },
          {
            en: 'A note on sources, printed plainly: no museum or academic account of these games was found for this page. The descriptions follow two cultural collections that agree on the names and the core rules, and the rules are printed as commonly described — children in different valleys will argue, correctly, that their version is the real one.',
            fa: 'یادداشتی دربارهٔ منابع، آشکارا چاپ‌شده: برای این صفحه شرحی از سوی موزیم یا پوهنتون از این بازی‌ها یافت نشد. شرح‌ها از دو مجموعهٔ فرهنگی پیروی می‌کنند که بر نام‌ها و قاعده‌های بنیادین هم‌داستان‌اند، و قاعده‌ها چنان چاپ می‌شوند که معمولاً شرح داده می‌شوند — کودکان دره‌های گوناگون، به‌درستی، بحث خواهند کرد که گونهٔ خودشان گونهٔ راستین است.',
            ps: 'د سرچینو په اړه یو یادښت، په ښکاره چاپ شوی: د دې پاڼې لپاره د دې لوبو هېڅ موزیمي یا پوهنتوني شرح ونه موندل شوه. شرحې دوه کلتوري ټولګې تعقیبوي چې پر نومونو او بنسټیزو اصولو سره موافقې دي، او اصول هغسې چاپېږي لکه چې عام یې شرح کوي — د بېلابېلو درو ماشومان به، په حقه، بحث وکړي چې د دوی بڼه رښتینې ده.',
          },
        ],
      },
      {
        heading: { en: 'Sangchil Bazi — five pebbles, fast hands', fa: 'سنگ‌چیل‌بازی — پنج سنگ‌ریزه، دست‌های تیز', ps: 'سنګچیل‌بازي — پنځه کاڼي، تېز لاسونه' },
        body: [
          {
            en: 'Sangchil bazi is a girls’ game resembling jacks. Each player chooses five pebbles. Toss one into the air, gather pebbles from the ground in rising counts — one, then two, then more — and catch the tossed stone before it falls. The game is won in the hands: speed, and a memory for which count comes next.',
            fa: 'سنگ‌چیل‌بازی بازی دختران است شبیه بازی جک‌ها. هر بازیکن پنج سنگ‌ریزه برمی‌گزیند. یکی را به هوا می‌اندازد، سنگ‌ریزه‌ها را از زمین در شمارش‌های بالارونده برمی‌چیند — یکی، سپس دو، سپس بیشتر — و سنگ پرتاب‌شده را پیش از افتادن می‌گیرد. بازی در دست‌ها برده می‌شود: تندی، و حافظه‌ای برای این‌که نوبت کدام شمارش است.',
            ps: 'سنګچیل‌بازي د نجونو لوبه ده چې جکونو ته ورته ده. هر لوبغاړی پنځه کاڼي ټاکي. یو هوا ته غورځوي، کاڼي له ځمکې په لوړېدونکو شمېرو راټولوي — یو، بیا دوه، بیا ډېر — او غورځول شوی کاڼی مخکې له لوېدو نیسي. لوبه په لاسونو ګټل کېږي: چټکتیا، او د دې حافظه چې کوم شمېر راتلونکی دی.',
          },
          {
            en: 'A seasonal cousin is named in the same collections: tokhm-jangi, egg-fighting, played at Eid al-Fitr, when painted hard-boiled eggs are knocked together shell to shell and the unbroken egg wins. It belongs to the feast, not the everyday yard — the collections name it beside the pebble and bone games because the equipment, again, comes from the kitchen.',
            fa: 'خویشاوند فصلی‌ای در همان مجموعه‌ها نام برده می‌شود: تخم‌جنگی، جنگ تخم‌مرغ، بازی‌شده در عید فطر، وقتی تخم‌مرغ‌های رنگ‌شدهٔ سفت‌پخته پوسته‌به‌پوسته به هم زده می‌شوند و تخم نشکسته می‌برد. از آنِ جشن است، نه حیاط هرروزه — مجموعه‌ها آن را کنار بازی‌های سنگ و استخوان نام می‌برند چون ابزار، باز هم، از آشپزخانه می‌آید.',
            ps: 'یو موسمي خپلوان په هماغو ټولګو کې نومول شوی: تخم‌جنګي، د هګیو جنګ، د کوچني اختر په ورځو کې لوبېږي، کله چې رنګ شوې کلکې اچول شوې هګۍ پوست په پوست سره وهل کېږي او نه ماتېدونکې هګۍ ګټي. دا د اختر ده، نه د ورځني انګړ — ټولګې یې د کاڼو او هډوکو لوبو تر څنګ نوموي ځکه چې وسایل، بیا هم، له پخلنځي راځي.',
          },
        ],
      },
      {
        heading: { en: 'Aaqab — the eagle and the pigeons', fa: 'عقاب — عقاب و کبوترها', ps: 'عقاب — عقاب او کوترې' },
        body: [
          {
            en: 'In aaqab, one child is the eagle, sitting on a rock. The others are pigeons, who must leave the safe base to peck at the ground — and the eagle chases and tags them out, one by one, until the last pigeon falls. Every player learns both hungers: the pigeon’s errand and the eagle’s patience.',
            fa: 'در عقاب، یک کودک عقاب است، نشسته بر سنگی. دیگران کبوتران‌اند، که باید پایگاه امن را ترک کنند تا بر زمین نوک بزنند — و عقاب آنان را یک‌به‌یک دنبال می‌کند و بیرون می‌زند، تا واپسین کبوتر بیفتد. هر بازیکن هر دو گرسنگی را می‌آموزد: مأموریت کبوتر و شکیبایی عقاب.',
            ps: 'په عقاب کې، یو ماشوم عقاب دی، پر یوه ډبره ناست. نور کوترې دي، چې باید خوندي بنسټ پرېږدي ترڅو پر ځمکه ټونګې ووهي — او عقاب یې یو په یو پسې ځي او وباسي، تر هغه چې وروستۍ کوتره ولوېږي. هر لوبغاړی دواړه لوږې زده کوي: د کوترې کار او د عقاب صبر.',
          },
          {
            en: 'Beside these stand the team games — khusay and the line games that divide players across a field — which the collections describe only briefly, and this page sketches no further than they do. The collections note that these games continued to be played through the war years; this page keeps that line general, as they do, and invents no detail around it.',
            fa: 'کنار این‌ها بازی‌های تیمی ایستاده‌اند — خوسی و بازی‌های خطی که بازیکنان را در میدانی تقسیم می‌کنند — که مجموعه‌ها تنها کوتاه شرحشان می‌دهند، و این صفحه فراتر از آنان طرح نمی‌زند. مجموعه‌ها یاد می‌کنند که این بازی‌ها در سال‌های جنگ همچنان بازی می‌شدند؛ این صفحه آن خط را، چنان‌که آنان، کلی نگه می‌دارد و هیچ جزئیاتی پیرامونش نمی‌سازد.',
            ps: 'دې تر څنګ ډله‌ییزې لوبې ولاړې دي — خوسی او هغه کرښه‌ییزې لوبې چې لوبغاړي په یوه میدان وېشي — چې ټولګې یې یوازې لنډ شرح کوي، او دا پاڼه تر هغو زیاته نه ځي. ټولګې یادوي چې دا لوبې د جګړې په کلونو کې هم لوبېدلې؛ دا پاڼه هغه کرښه، لکه هغوی، عامه ساتي او شاوخوا یې هېڅ تفصیل نه جوړوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Bujal bazi is played with sheep or goat knucklebones, knocking the opponent’s bones out of a circle drawn in the dirt, in many regional variations.',
          fa: 'بجول‌بازی با استخوان‌های بند انگشت گوسفند یا بز بازی می‌شود، با بیرون زدن استخوان‌های حریف از دایره‌ای کشیده در خاک، در گونه‌های منطقه‌ای فراوان.',
          ps: 'بجل‌بازي د پسونو یا وزو د ګوتو په هډوکو لوبېږي، د سیال هډوکي له هغې کړۍ باسي چې په خاوره کې کښل شوې وي، په ډېرو سیمه‌ییزو بڼو کې.',
        },
        source: 'Afghan Traditional Kids Games — cultural collection',
      },
      {
        text: {
          en: 'In sangchil bazi each player chooses five pebbles: toss one, gather from the ground in rising counts, and catch the tossed stone before it falls.',
          fa: 'در سنگ‌چیل‌بازی هر بازیکن پنج سنگ‌ریزه برمی‌گزیند: یکی را می‌اندازد، از زمین در شمارش‌های بالارونده برمی‌چیند، و سنگ پرتاب‌شده را پیش از افتادن می‌گیرد.',
          ps: 'په سنګچیل‌بازي کې هر لوبغاړی پنځه کاڼي ټاکي: یو غورځوي، له ځمکې په لوړېدونکو شمېرو راټولوي، او غورځول شوی کاڼی مخکې له لوېدو نیسي.',
        },
        source: 'Afghan Traditional Kids Games — cultural collection',
      },
      {
        text: {
          en: 'In aaqab, one child plays the eagle on a rock and tags the “pigeons” out one by one as they leave the safe base to peck at the ground.',
          fa: 'در عقاب، یک کودک عقاب است بر سنگی و «کبوترها» را یک‌به‌یک بیرون می‌زند چون پایگاه امن را ترک می‌کنند تا بر زمین نوک بزنند.',
          ps: 'په عقاب کې، یو ماشوم پر ډبره عقاب دی او «کوترې» یو په یو وباسي کله چې خوندي بنسټ پرېږدي ترڅو پر ځمکه ټونګې ووهي.',
        },
        source: 'Afghan Traditional Kids Games — cultural collection',
      },
    ],
    sources: [
      { label: 'Afghan Traditional Kids Games — collection', url: 'https://www.htfbw.com/games-cards/Kids-Games/76600.shtml' },
      { label: 'Let’s Go Afghanistan — Traditional Afghan Games', url: 'https://letsgoafghanistan.com/traditional-afghan-games/' },
    ],
    credits: [
      'Hero painting (children playing knucklebones, 1870): Vladimir Makovsky — Public domain — via Wikimedia Commons.',
    ],
    related: ['kite-flying', 'buzkashi', 'attan'],
  },

  {
    slug: 'shab-e-barat',
    sections: [
      {
        heading: { en: 'Mid-Sha’ban', fa: 'نیمهٔ شعبان', ps: 'د شعبان نیمایي' },
        body: [
          {
            en: 'Shab-e Barat falls on the eve of the 15th of Sha’ban, the eighth month of the Islamic calendar — fifteen days before Ramadan. Shab-e-Barat is the name used in Afghanistan, and also in Iran, Pakistan, India and Bangladesh.',
            fa: 'شب برات در آستانهٔ پانزدهم شعبان، ماه هشتم تقویم اسلامی، می‌افتد — پانزده روز پیش از رمضان. شب برات نامی است که در افغانستان به کار می‌رود، و همچنان در ایران، پاکستان، هند و بنگلادیش.',
            ps: 'د برات شپه د شعبان د پنځلسمې په درشل کې راځي، د اسلامي جنتري اتمه میاشت — له روژې پنځلس ورځې مخکې. د برات شپه هغه نوم دی چې په افغانستان کې کارېږي، او هم په ایران، پاکستان، هند او بنګله‌دېش کې.',
          },
          {
            en: 'One name carries three translations: the night of records, the night of assignment, the night of deliverance. All three point the same way — this is the night on which the year’s account is written.',
            fa: 'یک نام سه ترجمه دارد: شب ثبت، شب تقدیر، شب رهایی. هر سه به یک سو اشاره می‌کنند — این شبی است که حساب سال در آن نوشته می‌شود.',
            ps: 'یو نوم درې ژباړې لري: د ثبت شپه، د ټاکنې شپه، د خلاصون شپه. درې واړه یوې خوا ته اشاره کوي — دا هغه شپه ده چې د کال حساب په کې لیکل کېږي.',
          },
        ],
      },
      {
        heading: { en: 'A night of forgiveness', fa: 'شبی برای بخشایش', ps: 'د بښنې شپه' },
        body: [
          {
            en: 'The night is observed as a night of worship and salvation: fortunes for the coming year are believed to be decided, and sinners may be forgiven. In many regions, prayers are arranged for forgiveness for one’s deceased ancestors — the dead are remembered by name on the night the living are recorded.',
            fa: 'این شب چون شب عبادت و رستگاری گرامی داشته می‌شود: باور بر این است که سرنوشت‌های سال آینده در آن تعیین می‌شود، و گناهکاران ممکن است بخشوده شوند. در بسیاری مناطق، برای بخشایش نیاکان درگذشته دعا برپا می‌شود — مردگان به نام یاد می‌شوند در شبی که زندگان ثبت می‌شوند.',
            ps: 'دا شپه د عبادت او نجات شپه ګڼل کېږي: باور دا دی چې د راتلونکي کال برخلیکونه په کې ټاکل کېږي، او ګناهګاران بښل کېدای شي. په ډېرو سیمو کې، د مړو نیکونو د بښنې لپاره دعاوې کېږي — مړي په نوم یادیږي په هغه شپه چې ژوندي ثبتېږي.',
          },
          {
            en: 'In South Asia, Muslims make sweets — especially halwa or zarda — to give to neighbours and the poor on the evening before the 15th. That is a regional custom, and this page prints it as regional: Afghanistan keeps the night, and keeps it in its own ways.',
            fa: 'در آسیای جنوبی، مسلمانان شیرینی — به‌ویژه حلوا یا زرده — می‌سازند تا در شامگاه پیش از پانزدهم به همسایگان و نیازمندان بدهند. این رسمی منطقه‌ای است، و این صفحه آن را منطقه‌ای چاپ می‌کند: افغانستان این شب را گرامی می‌دارد، و به شیوه‌های خود.',
            ps: 'په سویلي آسیا کې، مسلمانان خواږه — په ځانګړي ډول حلوا یا زرده — جوړوي ترڅو د پنځلسمې په ماښام ګاونډیانو او اړمنو ته ورکړي. دا یو سیمه‌ییز دود دی، او دا پاڼه یې سیمه‌ییز چاپوي: افغانستان دا شپه نمانځي، او په خپلو لارو یې نمانځي.',
          },
        ],
      },
      {
        heading: { en: 'Not everyone agrees', fa: 'همه هم‌داستان نیستند', ps: 'ټول موافق نه دي' },
        body: [
          {
            en: 'The disagreement is part of the record, and is stated plainly: many Islamic scholars consider the special observance of this night an innovation — bid’ah — and discourage it. Others keep it. This library records both positions and takes neither.',
            fa: 'اختلاف بخشی از سند است، و آشکارا گفته می‌شود: بسیاری از دانشمندان اسلامی گرامی‌داشت ویژهٔ این شب را بدعت — بدعه — می‌دانند و از آن بازمی‌دارند. دیگران آن را نگه می‌دارند. این کتابخانه هر دو موضع را ثبت می‌کند و هیچ‌یک را نمی‌گیرد.',
            ps: 'اختلاف د رېکارډ برخه ده، او په ښکاره ویل کېږي: ډېر اسلامي پوهان د دې شپې ځانګړې نمانځنه بدعت بولي او ترې منع کوي. نور یې ساتي. دا کتابتون دواړه دریځونه ثبتوي او هېڅ یو نه نیسي.',
          },
          {
            en: 'For Twelver Shia families, the date carries a second meaning: they also commemorate the birth of Muhammad al-Mahdi on this night. One date on the calendar, kept differently in different houses — which is the plain shape of most of the nights in this library.',
            fa: 'برای خانواده‌های شیعهٔ دوازده‌امامی، این تاریخ معنای دومی دارد: آنان همچنان زادروز محمد المهدی را در این شب گرامی می‌دارند. یک تاریخ در تقویم، گونه‌گون نگه‌داشته در خانه‌های گوناگون — که شکل آشکار بیشتر شب‌های این کتابخانه است.',
            ps: 'د دولس‌امامي شیعه کورنیو لپاره، دا نېټه دویمه معنا لري: دوی هم د محمد المهدي زېږون په دې شپه نمانځي. په جنتري کې یوه نېټه، په بېلابېلو کورونو کې بېل ساتل شوې — چې د دې کتابتون د ډېرو شپو ښکاره بڼه ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Shab-e Barat falls on the eve of the 15th of Sha’ban, fifteen days before Ramadan, and is kept in Afghanistan as a night of worship on which the coming year’s fortunes are believed to be decided.',
          fa: 'شب برات در آستانهٔ پانزدهم شعبان می‌افتد، پانزده روز پیش از رمضان، و در افغانستان چون شب عبادتی گرامی داشته می‌شود که باور است سرنوشت‌های سال آینده در آن تعیین می‌شود.',
          ps: 'د برات شپه د شعبان د پنځلسمې په درشل کې راځي، له روژې پنځلس ورځې مخکې، او په افغانستان کې د عبادت شپه نمانځل کېږي چې باور دی د راتلونکي کال برخلیکونه په کې ټاکل کېږي.',
        },
        source: 'Mid-Sha’ban (Laylat al-Bara’at) — reference article, read in full',
      },
      {
        text: {
          en: 'Many Islamic scholars consider the special observance of the night an innovation (bid’ah) and discourage it.',
          fa: 'بسیاری از دانشمندان اسلامی گرامی‌داشت ویژهٔ این شب را بدعت می‌دانند و از آن بازمی‌دارند.',
          ps: 'ډېر اسلامي پوهان د دې شپې ځانګړې نمانځنه بدعت بولي او ترې منع کوي.',
        },
        source: 'Mid-Sha’ban (Laylat al-Bara’at) — reference article, read in full',
      },
      {
        text: {
          en: 'Twelver Shia Muslims also commemorate the birth of Muhammad al-Mahdi on the 15th of Sha’ban.',
          fa: 'مسلمانان شیعهٔ دوازده‌امامی همچنان زادروز محمد المهدی را در پانزدهم شعبان گرامی می‌دارند.',
          ps: 'دولس‌امامي شیعه مسلمانان هم د محمد المهدي زېږون د شعبان په پنځلسمه نمانځي.',
        },
        source: 'Mid-Sha’ban (Laylat al-Bara’at) — reference article, read in full',
      },
    ],
    sources: [
      { label: 'Mid-Sha’ban — Laylat al-Bara’at (Wikipedia, read in full)', url: 'https://en.wikipedia.org/wiki/Laylat_al_Bara%27at' },
    ],
    credits: [
      'Hero photograph (Shab-e Barat at a family grave in Iran): Homaaaa — CC BY-SA 4.0 — via Wikimedia Commons.',
    ],
    related: ['ashura', 'the-funeral-1919', 'nowruz'],
  },

  {
    slug: 'ashura',
    sections: [
      {
        heading: { en: 'The tenth of Muharram', fa: 'دهم محرم', ps: 'د محرم لسمه' },
        body: [
          {
            en: 'Ashura is the tenth day of Muharram, the first month of the Islamic year, and a public holiday in Afghanistan. One date carries two observances that share almost nothing else.',
            fa: 'عاشورا دهم محرم است، ماه نخست سال اسلامی، و تعطیل عمومی در افغانستان. یک تاریخ دو مناسک دارد که تقریباً هیچ چیز دیگری در آن شریک نیستند.',
            ps: 'عاشورا د محرم لسمه ورځ ده، د اسلامي کال لومړۍ میاشت، او په افغانستان کې عامه رخصتي ده. یوه نېټه دوه دودونه لري چې نږدې هېڅ بل څه په کې ګډ نه دي.',
          },
          {
            en: 'In the Sunni tradition, Ashura is a day of voluntary fasting, commemorating the deliverance of Moses. In the Shia tradition, it is the commemoration of the killing of Husayn, the Prophet Muhammad’s grandson, at Karbala in 680, marked with processions, elegies and public mourning. In Afghanistan it is kept above all by the Hazara and other Shia communities.',
            fa: 'در سنت سنی، عاشورا روز روزهٔ داوطلبانه است، در یادبود رهایی موسی. در سنت شیعه، یادبود کشته‌شدن حسین، نوهٔ پیامبر محمد، در کربلا در ۶۸۰ است، با دسته‌ها، نوحه‌ها و سوگواری عمومی. در افغانستان آن را بیش از همه هزاره‌ها و دیگر جوامع شیعه نگه می‌دارند.',
            ps: 'په سني دود کې، عاشورا د خپلې خوښې روژې ورځ ده، د موسی د خلاصون په یاد. په شیعه دود کې، دا په ۶۸۰ کې په کربلا کې د پیغمبر محمد د لمسي حسین د وژنې یاد دی، په لاریونونو، مرثیو او عامه ماتم نمانځل کېږي. په افغانستان کې یې تر ټولو ډېر هزاره او نورې شیعه ټولنې ساتي.',
          },
        ],
      },
      {
        heading: { en: 'Kabul, 2009 — the city dressed in black', fa: 'کابل، ۲۰۰۹ — شهر در سیاه', ps: 'کابل، ۲۰۰۹ — ښار په تورو کې' },
        body: [
          {
            en: 'What follows is one dated record: the observance of 2009, described in a cable sent by the US Embassy in Kabul on 30 December 2009. Black, red and green banners draped monuments, street lights and doors in Kabul more than a week in advance, and thousands of Shia processed through the streets of Kabul, Herat and other major cities.',
            fa: 'آنچه می‌آید یک سند تاریخ‌دار است: گرامی‌داشت ۲۰۰۹، شرح‌داده در کابلی که سفارت امریکا در کابل در ۳۰ دسامبر ۲۰۰۹ فرستاد. بیرق‌های سیاه، سرخ و سبز بیش از یک هفته پیشاپیش بناهای یادبود، چراغ‌های خیابان و درها را در کابل پوشانده بودند، و هزاران شیعه در خیابان‌های کابل، هرات و دیگر شهرهای بزرگ به راهپیمایی پرداختند.',
            ps: 'راتلونکی یو تاریخ‌لرونکی رېکارډ دی: د ۲۰۰۹ نمانځنه، په هغه کېبل کې شرح شوې چې په کابل کې د امریکا سفارت د ۲۰۰۹ د ډسمبر په ۳۰مه لېږلی و. تورو، سرو او شنو بیرغونو تر یوې اوونۍ مخکې په کابل کې یادګارونه، د سړک څراغونه او دروازې پوښلي وو، او زرګونو شیعه‌ګانو د کابل، هرات او نورو لویو ښارونو په واټونو کې لاریون وکړ.',
          },
          {
            en: 'The cable records the observance’s two registers side by side: some participants engaged in public self-flagellation, while others commemorated in quiet indoor ceremonies. Both were Ashura, in the same city, on the same day.',
            fa: 'کابل هر دو لحن گرامی‌داشت را کنار هم ثبت می‌کند: برخی شرکت‌کنندگان به سینه‌زنی و خودزنی عمومی پرداختند، و دیگران در مراسم آرام درون‌خانه‌ای گرامی داشتند. هر دو عاشورا بودند، در یک شهر، در یک روز.',
            ps: 'کېبل د نمانځنې دواړه بڼې څنګ په څنګ ثبتوي: ځینو ګډونوالو په عامه ځان وهنه وکړه، او نورو په ارامو دننه مراسمو کې ونمانځله. دواړه عاشورا وه، په یوه ښار کې، په یوه ورځ.',
          },
        ],
      },
      {
        heading: { en: 'Blood given, not shed', fa: 'خون داده‌شده، نه ریخته', ps: 'ورکړل شوې وینه، نه توی شوې' },
        body: [
          {
            en: 'For the second year running, the cable records, the Ministry of Public Health opened blood-donation centres in Kabul, Herat, Mazar-i-Sharif and Kandahar on Ashura, encouraging donation instead of self-injury. More than 500 people donated blood in Kabul, including the Second Vice President.',
            fa: 'برای دومین سال پیاپی، چنان‌که کابل ثبت می‌کند، وزارت صحت عامه در روز عاشورا مراکز اهدای خون در کابل، هرات، مزار شریف و قندهار گشود، و اهدا را به جای خودآزاری تشویق کرد. بیش از ۵۰۰ نفر در کابل خون اهدا کردند، از جمله معاون دوم رییس‌جمهور.',
            ps: 'د دویم پرله‌پسې کال لپاره، لکه کېبل چې ثبتوي، د عامه روغتیا وزارت د عاشورا په ورځ په کابل، هرات، مزار شریف او کندهار کې د وینې ورکولو مرکزونه پرانستل، او د ځان ژوبلولو پر ځای یې ورکړه وهڅوله. په کابل کې له ۵۰۰ ډېرو خلکو وینه ورکړه، د ولسمشر دویم مرستیال په ګډون.',
          },
          {
            en: 'The cable also records a national stage: Sunni political leaders attended ceremonies at Shia mosques in Kabul, and President Karzai addressed the congregation at Ayatollah Mohseni’s mosque. Participants described Ashura to the embassy as “a nationally respected event.” The record is from 2009, and this page leaves it there — dated, attributed, and complete as it stands.',
            fa: 'کابل همچنان صحنه‌ای ملی را ثبت می‌کند: رهبران سیاسی سنی در مراسم مسجدهای شیعه در کابل حاضر شدند، و رییس‌جمهور کرزی در مسجد آیت‌الله محسنی برای جماعت سخن گفت. شرکت‌کنندگان عاشورا را برای سفارت «رویدادی محترم در سطح ملی» وصف کردند. این سند از ۲۰۰۹ است، و این صفحه آن را همان‌جا می‌گذارد — تاریخ‌دار، نسبت‌داده، و کامل چنان‌که هست.',
            ps: 'کېبل هم یو ملي ډګر ثبتوي: سني سیاسي مشران په کابل کې د شیعه جوماتونو په مراسمو کې حاضر شول، او ولسمشر کرزی د آیت‌الله محسني په جومات کې جماعت ته وینا وکړه. ګډونوالو عاشورا سفارت ته «په ملي کچه درناوی لرونکی پېښه» وبلله. دا رېکارډ له ۲۰۰۹ دی، او دا پاڼه یې همالته پرېږدي — تاریخ‌لرونکی، نسبت ورکړل شوی، او بشپړ لکه څنګه چې دی.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Ashura, the tenth of Muharram, is a public holiday in Afghanistan: a day of voluntary fasting in the Sunni tradition, and in the Shia tradition the commemoration of Husayn’s killing at Karbala in 680.',
          fa: 'عاشورا، دهم محرم، در افغانستان تعطیل عمومی است: روز روزهٔ داوطلبانه در سنت سنی، و در سنت شیعه یادبود کشته‌شدن حسین در کربلا در ۶۸۰.',
          ps: 'عاشورا، د محرم لسمه، په افغانستان کې عامه رخصتي ده: په سني دود کې د خپلې خوښې روژې ورځ، او په شیعه دود کې په ۶۸۰ کې په کربلا کې د حسین د وژنې یاد.',
        },
        source: 'Shun Culture — Afghanistan year calendar',
      },
      {
        text: {
          en: 'In the 2009 observance recorded by the US Embassy in Kabul, black, red and green banners draped Kabul more than a week in advance, and thousands processed in Kabul, Herat and other major cities.',
          fa: 'در گرامی‌داشت ۲۰۰۹ که سفارت امریکا در کابل ثبت کرد، بیرق‌های سیاه، سرخ و سبز بیش از یک هفته پیشاپیش کابل را پوشاندند، و هزاران نفر در کابل، هرات و دیگر شهرهای بزرگ راهپیمایی کردند.',
          ps: 'په ۲۰۰۹ نمانځنه کې چې په کابل کې د امریکا سفارت ثبت کړې، تورو، سرو او شنو بیرغونو تر یوې اوونۍ مخکې کابل پوښلی و، او زرګونو په کابل، هرات او نورو لویو ښارونو کې لاریون وکړ.',
        },
        source: 'US Embassy Kabul cable, 30 December 2009 (09KABUL4211)',
      },
      {
        text: {
          en: 'On Ashura 2009 the Ministry of Public Health ran blood-donation centres in Kabul, Herat, Mazar-i-Sharif and Kandahar; more than 500 people donated in Kabul.',
          fa: 'در عاشورای ۲۰۰۹ وزارت صحت عامه مراکز اهدای خون در کابل، هرات، مزار شریف و قندهار برپا کرد؛ بیش از ۵۰۰ نفر در کابل خون اهدا کردند.',
          ps: 'د ۲۰۰۹ په عاشورا د عامه روغتیا وزارت په کابل، هرات، مزار شریف او کندهار کې د وینې ورکولو مرکزونه جوړ کړل؛ په کابل کې له ۵۰۰ ډېرو خلکو وینه ورکړه.',
        },
        source: 'US Embassy Kabul cable, 30 December 2009 (09KABUL4211)',
      },
    ],
    sources: [
      { label: 'Shun Culture — Afghanistan year calendar', url: 'https://shunculture.com/calendar/country/afghanistan' },
      { label: 'US Embassy Kabul cable 09KABUL4211, 30 Dec 2009 (Internet Archive)', url: 'https://ia801206.us.archive.org/11/items/09KABUL4211/09KABUL4211_djvu.txt' },
    ],
    credits: [
      'Hero photograph (the Sakhi mosque and shrine, Kabul): Hogai Aryoubi — Public domain — via Wikimedia Commons.',
    ],
    related: ['hazara-hazarajat', 'shab-e-barat', 'the-funeral-1919'],
  },

  {
    slug: 'the-funeral-1919',
    sections: [
      {
        heading: { en: 'A record, not a rule', fa: 'سندی، نه قاعده‌ای', ps: 'یو رېکارډ، نه قاعده' },
        body: [
          {
            en: 'In 1919 the journal Folklore published “The Folk Life of Afghanistan,” an ethnographic record of the customs of its author’s milieu. This story retells what that record says — no more. Practice varies by place and family, and much has changed since 1919; the date stays on the story because the date is part of the truth of it.',
            fa: 'در ۱۹۱۹ مجلهٔ فولکلور «زندگی عامیانهٔ افغانستان» را چاپ کرد، سندی مردم‌نگارانه از رسوم محیط نویسنده‌اش. این داستان آنچه آن سند می‌گوید بازمی‌گوید — نه بیشتر. عمل از جایی به جایی و از خانواده‌ای به خانواده‌ای فرق می‌کند، و از ۱۹۱۹ بسیار تغییر کرده است؛ تاریخ بر داستان می‌ماند چون تاریخ بخشی از راستی آن است.',
            ps: 'په ۱۹۱۹ کې د فولکلور مجلې «د افغانستان ولسي ژوند» خپور کړ، د لیکوال د چاپېریال د دودونو یو ولس‌پوهنیز رېکارډ. دا کیسه هغه څه بیا وايي چې هغه رېکارډ وايي — نه ډېر. عمل له ځایه ځای او له کورنۍ کورنۍ توپیر لري، او له ۱۹۱۹ راهیسې ډېر بدل شوی؛ نېټه پر کیسه پاتې کېږي ځکه چې نېټه د هغې د رښتیا برخه ده.',
          },
          {
            en: 'As the record tells it, burial comes quickly: when death is announced, a man is dispatched to make the grave ready, and another to bring white shrouds. The dead is washed in a temporary grave-like pit called a lahd, curtained all round, with benzoin — incense — burning; for a woman, the ghusl washing is done by a female relative, usually the mother or another elderly woman.',
            fa: 'چنان‌که سند می‌گوید، دفن زود می‌آید: وقتی مرگ اعلام می‌شود، مردی فرستاده می‌شود تا قبر را آماده کند، و دیگری تا کفن‌های سفید بیاورد. مرده در گودالی موقت و قبرمانند به نام لحد شسته می‌شود، پرده‌کشیده از هر سو، با بخور — بخور خوشبو — سوزان؛ برای زن، غسل را خویشاوند زنی انجام می‌دهد، معمولاً مادر یا زن سالخورده‌ای دیگر.',
            ps: 'لکه رېکارډ چې وايي، خښول ژر راځي: کله چې مرګ اعلان شي، یو سړی لېږل کېږي چې قبر چمتو کړي، او بل چې سپین کفنونه راوړي. مړی په یوه لنډمهالي قبر ته ورته کندې کې مینځل کېږي چې لحد بلل کېږي، له هرې خوا پرده پرې وي، بخور سوځي؛ د ښځې لپاره، غسل یوه ښځینه خپلوانه کوي، معمولاً مور یا بله بوډا ښځه.',
          },
        ],
      },
      {
        heading: { en: 'Forty steps', fa: 'چهل گام', ps: 'څلوېښت ګامونه' },
        body: [
          {
            en: 'A short fatiha is read before the bier is lifted, the record says; the bier is carried on shoulders by the nearest relatives, and the funeral prayer is held in a courtyard or a field where large numbers can pray, the imam leading.',
            fa: 'فاتحه‌ای کوتاه خوانده می‌شود پیش از آن‌که تابوت برداشته شود، سند می‌گوید؛ تابوت بر شانه‌های نزدیک‌ترین خویشاوندان حمل می‌شود، و نماز جنازه در حیاطی یا میدانی برگزار می‌شود که شمار بزرگی بتوانند نماز بخوانند، با پیشوایی امام.',
            ps: 'لنډه فاتحه لوستل کېږي مخکې له دې چې جنازه پورته شي، رېکارډ وايي؛ جنازه د نږدې خپلوانو پر اوږو وړل کېږي، او د جنازې لمونځ په یوه انګړ یا میدان کې کېږي چې ډېر خلک لمونځ وکړي، امام مخکښ وي.',
          },
          {
            en: 'Then the custom this record is remembered for: anyone who meets a funeral procession — whether he knew the dead person or not — must accompany it for at least forty steps, repeating the prayer for the dead. A rider must dismount and wait. Forty steps of a stranger’s road, walked for somebody else’s dead.',
            fa: 'سپس رسمی که این سند به آن یاد می‌شود: هر که با تشییع جنازه‌ای روبه‌رو شود — خواه مرده را می‌شناخت یا نه — باید دست‌کم چهل گام آن را همراهی کند، در حالی که دعای مردگان را تکرار می‌کند. سواره باید پیاده شود و بایستد. چهل گام از راه یک بیگانه، پیموده برای مردهٔ کسی دیگر.',
            ps: 'بیا هغه دود چې دا رېکارډ پرې یادیږي: هر څوک چې د جنازې له بهیر سره مخ شي — که مړی یې پېژانده یا نه — باید لږ تر لږه څلوېښت ګامونه ورسره ولاړ شي، د مړو دعا تکراروي. سپور باید راکښته شي او ودریږي. د یوه پردي د لارې څلوېښت ګامونه، د بل چا د مړي لپاره وهل شوي.',
          },
        ],
      },
      {
        heading: { en: 'Forty days', fa: 'چهل روز', ps: 'څلوېښت ورځې' },
        body: [
          {
            en: 'The grave, in the record, is a ditch about six feet deep with a side chamber — a baghli — in which the body is placed, the face turned towards Mecca. All the mourners throw handfuls of earth: the burial is finished by every hand present, not by workers alone.',
            fa: 'قبر، در سند، گودالی است حدود شش فوت ژرف با حجره‌ای کناری — بغلی — که بدن در آن نهاده می‌شود، چهره رو به مکه. همهٔ سوگواران مشت‌هایی خاک می‌ریزند: دفن را هر دست حاضر به پایان می‌برد، نه کارگران تنها.',
            ps: 'قبر، په رېکارډ کې، شاوخوا شپږ فوټه ژوره کنده ده چې یوه اړخیزه خونه لري — بغلي — چې بدن په کې ایښودل کېږي، مخ مکې ته اړول شوی. ټول ویرجن یو یو موټی خاوره اچوي: خښول هر حاضر لاس پای ته رسوي، نه یوازې کارګران.',
          },
          {
            en: 'Afterwards come the counted days. Feasts called jum’arati are held every Thursday, with mourners invited to dinner and to read the Koran for the dead; similar ceremonies fall on the fourteenth day, and on the fortieth — chahlum — when friends and relations come from far and near and all go to the grave to pray. The widow and the female relatives wear no colours and no ornaments; some widows, the record says, never again use colours, but always appear in pure white.',
            fa: 'پس از آن روزهای شمرده می‌آیند. مهمانی‌هایی به نام جمعه‌راتی هر پنجشنبه برگزار می‌شود، با سوگوارانی دعوت‌شده به شام و به خواندن قرآن برای مردگان؛ مراسم همانند در روز چهاردهم می‌افتد، و در چهلم — چهلم — وقتی دوستان و خویشاوندان از دور و نزدیک می‌آیند و همه به قبر می‌روند تا دعا کنند. بیوه و خویشاوندان زن هیچ رنگ و هیچ زیوری نمی‌پوشند؛ برخی بیوه‌ها، سند می‌گوید، هرگز دوباره رنگ به کار نمی‌برند، بل همیشه در سفید ناب ظاهر می‌شوند.',
            ps: 'وروسته شمېرل شوې ورځې راځي. جمعه‌راتي بلل شوې مېلمستیاوې هره پنجشنبه کېږي، ویرجن ډوډۍ او د مړو لپاره د قرآن لوستو ته بلل شوي؛ ورته مراسم په څوارلسمه ورځ راځي، او په څلوېښتمه — چهلم — کله چې ملګري او خپلوان له لرې او نږدې راځي او ټول قبر ته ځي چې دعا وکړي. کونډه او ښځینه خپلوانې هېڅ رنګ او هېڅ ګاڼه نه اغوندي؛ ځینې کونډې، رېکارډ وايي، هېڅکله بیا رنګ نه کاروي، بلکې تل په سوچه سپین کې ښکاري.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The 1919 record states that anyone meeting a funeral procession, known to the dead or not, must accompany it for at least forty steps; a rider must dismount and wait.',
          fa: 'سند ۱۹۱۹ می‌گوید هر که با تشییع جنازه‌ای روبه‌رو شود، مرده را می‌شناخت یا نه، باید دست‌کم چهل گام آن را همراهی کند؛ سواره باید پیاده شود و بایستد.',
          ps: 'د ۱۹۱۹ رېکارډ وايي هر څوک چې د جنازې له بهیر سره مخ شي، مړی یې پېژانده یا نه، باید لږ تر لږه څلوېښت ګامونه ورسره ولاړ شي؛ سپور باید راکښته شي او ودریږي.',
        },
        source: '“The Folk Life of Afghanistan,” Folklore, 1919',
      },
      {
        text: {
          en: 'The record describes a grave about six feet deep with a side chamber (baghli), the body’s face turned towards Mecca, and all mourners throwing handfuls of earth.',
          fa: 'سند قبری حدود شش فوت ژرف را با حجره‌ای کناری (بغلی) وصف می‌کند، چهرهٔ بدن رو به مکه، و همهٔ سوگواران مشت‌های خاک می‌ریزند.',
          ps: 'رېکارډ شاوخوا شپږ فوټه ژور قبر له اړخیزې خونې (بغلي) سره شرح کوي، د بدن مخ مکې ته اړول شوی، او ټول ویرجن موټي خاوره اچوي.',
        },
        source: '“The Folk Life of Afghanistan,” Folklore, 1919',
      },
      {
        text: {
          en: 'The record’s mourning calendar runs on Thursdays (jum’arati), the fourteenth day, and the fortieth day — chahlum — when all go to the grave to pray.',
          fa: 'تقویم سوگواری سند بر پنجشنبه‌ها (جمعه‌راتی)، روز چهاردهم، و روز چهلم — چهلم — می‌گردد، وقتی همه به قبر می‌روند تا دعا کنند.',
          ps: 'د رېکارډ د ویر جنتري پر پنجشنبو (جمعه‌راتي)، څوارلسمه ورځ، او څلوېښتمه ورځ — چهلم — ګرځي، کله چې ټول قبر ته ځي چې دعا وکړي.',
        },
        source: '“The Folk Life of Afghanistan,” Folklore, 1919',
      },
    ],
    sources: [
      { label: '“The Folk Life of Afghanistan,” Folklore (1919), pp. 278–280 — Wikisource', url: 'https://en.wikisource.org/wiki/Page:Folklore1919.djvu/290' },
    ],
    credits: [
      'Hero photograph (the old Karte Sakhi graveyard, Kabul): Masoud Akbari — CC BY-SA 3.0 — via Wikimedia Commons.',
    ],
    related: ['amanullah', 'ashura', 'shab-e-barat'],
  },

  // ── Wave 14 — Economy & Craft (bank 32 §§1–2) ─────────────────────────────
  {
    slug: 'the-lapis-trade',
    sections: [
      {
        heading: { en: 'One valley’s blue', fa: 'آبیِ یک دره', ps: 'د یوې درې شین' },
        body: [
          {
            en: 'High in Badakhshan’s Kokcha valley, at Sar-e Sang, the world’s lapis lazuli comes out of one mountainside: lenses of the blue stone up to 6 metres thick, folded into calcite and dolomite marble. The IUGS heritage-stone record calls Sar-e Sang “the most spectacular occurrence on Earth”, and says the district “has occupied mankind for more than about 10,000 years” — the survey’s own framing, printed here as its words, not as a date this page can prove.',
            fa: 'در بلندای درهٔ کوکچهٔ بدخشان، در سر سنگ، لاجورد جهان از یک دامنهٔ کوه بیرون می‌آید: عدسی‌های سنگ آبی تا ۶ متر ضخیم، تاخورده در مرمر کلسیت و دولومیت. سند میراث‌سنگی IUGS سر سنگ را «شگفت‌انگیزترین رخداد روی زمین» می‌خواند و می‌گوید این ناحیه «بیش از حدود ۱۰٬۰۰۰ سال بشر را مشغول داشته است» — چارچوب خود آن پیمایش، که اینجا به زبان خودش چاپ می‌شود، نه چون تاریخی که این صفحه بتواند ثابت کند.',
            ps: 'د بدخشان د کوکچې درې په لوړو کې، په سر سنګ کې، د نړۍ لاجورد له یوه غره څخه راوځي: د شین کاڼي عدسې تر ۶ مترو پورې ضخیمې، په کلسیټ او ډولومیټ مرمر کې تاو شوې. د IUGS میراثي کاڼو سند سر سنګ «پر ځمکه تر ټولو په زړه پورې پېښه» بولي، او وايي دا سیمه «له شاوخوا ۱۰٬۰۰۰ کلونو څخه زیات انسان بوخت ساتلی» — د هماغې سروې خپل چوکاټ، چې دلته یې په خپلو ټکو چاپېږي، نه د هغې نېټې په توګه چې دا پاڼه یې ثابتولی شي.',
          },
          {
            en: 'What can be dated is the jewellery. The IUGS record notes lapis jewellery found in graves dated 7,000–5,000 BC — the stone was already travelling, and being buried with the dead, in the Neolithic. No ancient itinerary survives; the road west is read backwards, from where the blue turns up.',
            fa: 'آنچه می‌توان تاریخ گذاشت، زیور است. سند IUGS از زیور لاجوردی یاد می‌کند که در گورهای تاریخ‌دار ۷٬۰۰۰–۵٬۰۰۰ پیش از میلاد یافته شده — سنگ از همان دورهٔ نوسنگی سفر می‌کرد و با مردگان دفن می‌شد. هیچ برنامهٔ سفر باستانی نمانده است؛ راه غرب را وارونه می‌خوانند، از جایی که آبی پدیدار می‌شود.',
            ps: 'هغه چې نېټه پرې ایښودل کېدی شي، ګاڼه ده. د IUGS سند د لاجوردو ګاڼې یادونه کوي چې په ۷٬۰۰۰–۵٬۰۰۰ مخزېږد نېټه‌لرونکو قبرونو کې موندل شوې — کاڼی له هماغه نوې ډبرې دورې راهیسې سفر کاوه او له مړو سره ښخېده. هېڅ لرغونی سفرنامه نه ده پاتې؛ لویدیځ لار برعکس لوستل کېږي، له هغه ځایه چې شین راپیدا کېږي.',
          },
        ],
      },
      {
        heading: { en: 'The stone in the far graves', fa: 'سنگ در گورهای دور', ps: 'کاڼی په لرو قبرونو کې' },
        body: [
          {
            en: 'In the Royal Cemetery of Ur, in what is now Iraq, the dead of about 2550–2450 BC went into the ground wearing gold, carnelian and lapis — like the necklace in this page’s photograph. Mesopotamia has no lapis mines of its own; every blue bead in those graves had crossed the Iranian plateau from the east, and the find-spots, laid end to end, draw the road that no text describes.',
            fa: 'در گورستان سلطنتی اور، در عراق امروزی، مردگان حدود ۲۵۵۰–۲۴۵۰ پیش از میلاد با طلا، عقیق و لاجورد به خاک رفتند — چون گردنبند عکس این صفحه. بین‌النهرین معدن لاجورد خودش را ندارد؛ هر مهرهٔ آبی در آن گورها از خاور، از فلات ایران گذشته بود، و جای‌های یافت، پشت سر هم، راهی را می‌کشند که هیچ متنی وصفش نمی‌کند.',
            ps: 'د اور په شاهي هدیره کې، په ننني عراق کې، د شاوخوا ۲۵۵۰–۲۴۵۰ مخزېږد مړي له سرو زرو، عقیق او لاجوردو سره خاورو ته لاړل — لکه د دې پاڼې د انځور غاړکۍ. بین‌النهرین خپل د لاجوردو کانونه نه لري؛ په هغو قبرونو کې هر شین دانی له ختیځه، د ایران له فلاته تېر شوی و، او د موندنو ځایونه، یو په بل پسې، هغه لار رسموي چې هېڅ متن یې نه بیانوي.',
          },
          {
            en: 'Egypt took the same blue further. The IUGS record states that Tutankhamun’s gold funerary mask contains lapis inlays “from Sar-e-Sang” — the Badakhshan stone, named to its valley, in the most famous burial object on Earth. The photograph here is a hand-coloured print from the ETH Library’s Wehrli collection, made when the tomb’s treasures were new to the world.',
            fa: 'مصر همان آبی را دورتر برد. سند IUGS می‌گوید ماسک طلایی تدفینی توت‌عنخ‌آمون خاتم‌های لاجورد «از سر سنگ» دارد — سنگ بدخشان، نام‌برده تا دره‌اش، در نام‌آورترین شیء تدفینی زمین. عکس اینجا چاپی رنگی‌شده با دست از مجموعهٔ ورلی کتابخانهٔ ETH است، از زمانی که گنجینه‌های مقبره برای جهان تازه بودند.',
            ps: 'مصر هماغه شین نور هم لرې یووړ. د IUGS سند وايي د توت‌عنخ‌آمون طلایي تدفیني ماسک د لاجوردو خاتمونه «له سر سنګ څخه» لري — د بدخشان کاڼی، تر خپلې درې پورې نومول شوی، د ځمکې په تر ټولو مشهور تدفیني شي کې. دلته انځور د ETH کتابتون د ورلي ټولګې لاس‌-رنګ شوی چاپ دی، له هغه وخته چې د مقبرې خزانې نړۍ ته نوې وې.',
          },
        ],
        image: {
          src: worldMedia('the-lapis-trade/s1.webp'),
          credit: P('Leo Wehrli / ETH-Bibliothek', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:ETH-BIB-Tut-Ank-Amon%27s_Treasures,_Massive_gold_mask_with_inlaid_Lapis_Lazuli-Dia_247-11140.tif'),
          caption: {
            en: 'Tutankhamun’s gold mask in a hand-coloured photograph (ETH Library, Wehrli collection) — its inlays include lapis the IUGS names to Sar-e Sang.',
            fa: 'ماسک طلایی توت‌عنخ‌آمون در عکسی رنگی‌شده با دست (کتابخانهٔ ETH، مجموعهٔ ورلی) — خاتم‌هایش لاجوردی دارد که IUGS آن را به سر سنگ نسبت می‌دهد.',
            ps: 'د توت‌عنخ‌آمون طلایي ماسک په لاس رنګ شوي انځور کې (د ETH کتابتون، ورلي ټولګه) — خاتمونه یې هغه لاجورد لري چې IUGS یې سر سنګ ته منسوبوي.',
          },
        },
      },
      {
        heading: { en: 'Beyond the sea', fa: 'آن سوی دریا', ps: 'له سمندره پور' },
        body: [
          {
            en: 'Europe met the stone as a powder. Ultramarine — from medieval Latin ultramarinus, “beyond the sea” — was not simply ground lapis: the National Gallery’s account describes a long extraction that coaxed the blue out of the grey rock. The best grades, it records, “could be worth more than gold”, and patrons wrote exact quantities of it into their painters’ contracts.',
            fa: 'اروپا سنگ را چون پودر شناخت. اولترامارین — از لاتین قرون وسطایی ultramarinus، «آن سوی دریا» — فقط لاجورد ساییده نبود: روایت نگارخانهٔ ملی فرایند دراز استخراجی را وصف می‌کند که آبی را از سنگ خاکستری بیرون می‌کشید. بهترین درجه‌هایش، چنان‌که ثبت کرده، «می‌توانست از طلا گران‌تر باشد»، و سفارش‌دهندگان مقدار دقیقش را در قرارداد نقاشانشان می‌نوشتند.',
            ps: 'اروپا کاڼی د پوډر په توګه وپېژانده. اولټرامارین — له منځنیو پېړیو لاتیني ultramarinus څخه، «له سمندره پور» — یوازې میده شوی لاجورد نه و: د ملي نګارخانې روایت هغه اوږد استخراج بیانوي چې شین یې له خړ کاڼي راویست. تر ټولو غوره درجې یې، لکه چې ثبت کړي، «له سرو زرو هم ګرانېدای شوې»، او سپارښتونکو یې کره اندازه د خپلو نقاشانو په قراردادونو کې لیکله.',
          },
          {
            en: 'So the blue was rationed by meaning: reserved, above all, for the robes of the Virgin. When Victorian cobalt overpaint was cleaned from Sassoferrato’s Virgin in Prayer, the original ultramarine came back underneath; Vermeer spent the costly blue lavishly. Then, in the 1820s, chemists made synthetic ultramarine — and the caravan trade in blue, thousands of years old, quietly ended.',
            fa: 'پس آبی به معنا جیره‌بندی شد: پیش از همه برای ردای مریم مقدس نگه داشته شد. وقتی رنگ کبالت ویکتوریایی از روی «مریم در دعا»ی ساسوفِراتو پاک شد، اولترامارین اصلی از زیرش بازگشت؛ ورمیر آبی گران را سخاوتمندانه خرج کرد. سپس، در دههٔ ۱۸۲۰، شیمی‌دانان اولترامارین مصنوعی ساختند — و تجارت کاروانی آبی، هزاران‌ساله، آرام پایان یافت.',
            ps: 'نو شین د مانا له مخې جیره شو: تر هر څه لومړی د مریم مقدسې چپنې ته وساتل شو. کله چې له ساسوفِراتو «په دعا کې مریم» څخه ویکټوریايي کوبالټ رنګ پاک شو، اصلي اولټرامارین یې له لاندې راستون شو؛ ورمیر ګران شین په سخاوت وکاراوه. بیا، په ۱۸۲۰ لسیزه کې، کیمیاګرانو مصنوعي اولټرامارین جوړ کړ — او د شین زرګونو کلونو کارواني سوداګري په ارامۍ پای ته ورسېده.',
          },
        ],
        image: {
          src: worldMedia('the-lapis-trade/s2.webp'),
          credit: P('Palladian', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Natural_ultramarine_pigment.jpg'),
          caption: {
            en: 'Natural ultramarine pigment — the blue extracted from lapis, worth more than gold at its best grades.',
            fa: 'رنگدانهٔ اولترامارین طبیعی — آبی استخراج‌شده از لاجورد، در بهترین درجه‌هایش گران‌تر از طلا.',
            ps: 'طبیعي اولټرامارین رنګدانه — له لاجوردو ایستل شوی شین، په غوره درجو کې له سرو زرو ګران.',
          },
        },
      },
    ],
    facts: [
      {
        text: {
          en: 'The IUGS heritage-stone record describes Sar-e Sang’s lapis lenses as up to 6 metres thick in calcite and dolomite marble, and calls the occurrence “the most spectacular on Earth”.',
          fa: 'سند میراث‌سنگی IUGS عدسی‌های لاجورد سر سنگ را تا ۶ متر ضخیم در مرمر کلسیت و دولومیت وصف می‌کند و این رخداد را «شگفت‌انگیزترین روی زمین» می‌خواند.',
          ps: 'د IUGS میراثي کاڼو سند د سر سنګ لاجورد عدسې په کلسیټ او ډولومیټ مرمر کې تر ۶ مترو ضخیمې بیانوي او دا پېښه «پر ځمکه تر ټولو په زړه پورې» بولي.',
        },
        source: 'IUGS Geoheritage — Sar-e Sang lapis lazuli, Afghanistan',
      },
      {
        text: {
          en: 'The same IUGS record states that Tutankhamun’s funerary mask contains lapis inlays “from Sar-e-Sang”.',
          fa: 'همان سند IUGS می‌گوید ماسک تدفینی توت‌عنخ‌آمون خاتم‌های لاجورد «از سر سنگ» دارد.',
          ps: 'هماغه IUGS سند وايي د توت‌عنخ‌آمون تدفیني ماسک د لاجوردو خاتمونه «له سر سنګ څخه» لري.',
        },
        source: 'IUGS Geoheritage — Sar-e Sang lapis lazuli, Afghanistan',
      },
      {
        text: {
          en: 'The National Gallery records that the best grades of ultramarine “could be worth more than gold”, and that its name comes from medieval Latin ultramarinus — “beyond the sea”.',
          fa: 'نگارخانهٔ ملی ثبت کرده که بهترین درجه‌های اولترامارین «می‌توانست از طلا گران‌تر باشد» و نامش از لاتین قرون وسطایی ultramarinus — «آن سوی دریا» — می‌آید.',
          ps: 'ملي نګارخانه ثبت کړي چې د اولټرامارین غوره درجې «له سرو زرو هم ګرانېدای شوې»، او نوم یې له منځنیو پېړیو لاتیني ultramarinus — «له سمندره پور» — څخه راځي.',
        },
        source: 'The National Gallery — Colour Stories: Blue (ultramarine)',
      },
    ],
    sources: [
      { label: 'IUGS Geoheritage — Sar-e Sang lapis lazuli' },
      { label: 'The National Gallery — Colour Stories: Blue' },
    ],
    credits: [
      'Hero photograph (the Ur necklace): Mary Harrsch — CC BY 2.0 — via Wikimedia Commons.',
      'Section photograph (Tutankhamun’s mask): Leo Wehrli / ETH-Bibliothek — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph (ultramarine pigment): Palladian — public domain — via Wikimedia Commons.',
    ],
    related: ['lapis-lazuli', 'balas-spinels', 'silk-road-entrepots', 'begram'],
  },
  {
    slug: 'hawala',
    sections: [
      {
        heading: { en: 'The saraf’s stool', fa: 'چوکی صراف', ps: 'د صراف چوکۍ' },
        body: [
          {
            en: 'In Kabul’s bazaars the money system begins at a plastic stool: bundles of afghanis bound with rubber bands, a calculator, and a man whose word settles the day’s prices. The money changers — the sarafs — are the visible counter of a much larger machine, and the photograph on this page is that machine at street level.',
            fa: 'در بازارهای کابل نظام پول از یک چوکی پلاستیکی آغاز می‌شود: بسته‌های افغانی بسته با کش، یک ماشین حساب، و مردی که سخنش نرخ روز را تعیین می‌کند. صراف‌ها پیشخوان دیدنی ماشین بسیار بزرگ‌تری‌اند، و عکس این صفحه همان ماشین است در سطح خیابان.',
            ps: 'د کابل په بازارونو کې د پیسو نظام له یوې پلاستیکي چوکۍ پیلېږي: د افغانیو بنډلونه په ربر تړل شوي، یو حساب ماشین، او یو سړی چې خبره یې د ورځې نرخونه ټاکي. صرافان د یوه خورا لوی ماشین ښکاره مخ دی، او د دې پاڼې انځور هماغه ماشین دی د کوڅې په کچه.',
          },
          {
            en: 'Behind the stool runs ograyi: trade credit between Kabul’s wholesalers that moves goods across the country on reputation and trust, standing in for the state registration or collateral a bank loan would demand. Fourteen months of fieldwork in the bazaar economy, published in 2022, documented the system from inside — credit as a relationship, not a form.',
            fa: 'پشت چوکی، اوگرایی جاری است: اعتبار تجارتی میان عمده‌فروشان کابل که کالا را در سراسر کشور بر اعتبار و اعتماد می‌گرداند، جای ثبت دولتی یا وثیقه‌ای که وام بانکی می‌خواهد. چهارده ماه کار میدانی در اقتصاد بازار، منتشرشده در ۲۰۲۲، این نظام را از درون مستند کرد — اعتبار چون رابطه، نه چون فورمه.',
            ps: 'د چوکۍ شاته اوګرايي چلېږي: د کابل د عمده پلورونکو ترمنځ سوداګریز پور چې توکي په ټول هېواد کې پر اعتبار او باور ګرځوي، د دولتي ثبت یا هغه ضمانت پر ځای چې بانکي پور یې غواړي. په بازار اقتصاد کې څوارلس میاشتې میداني کار، په ۲۰۲۲ کې خپور شوی، دا نظام له دننه مستند کړ — پور د اړیکې په توګه، نه د فورمې.',
          },
        ],
      },
      {
        heading: { en: 'Value moves, money stays', fa: 'ارزش می‌رود، پول می‌ماند', ps: 'ارزښت ځي، پیسې پاتې کېږي' },
        body: [
          {
            en: 'Hawala is the transfer half of the machine. A customer hands cash to a hawaladar in one city; a partner in another city pays the same value out to the receiver, and the two settle their balance later. The money itself never travels — only the obligation does, carried by a name, a code and a reputation that a defaulting dealer would lose for good.',
            fa: 'حواله نیمهٔ انتقال این ماشین است. مشتری پول نقد را به حواله‌داری در یک شهر می‌سپارد؛ شریکی در شهری دیگر همان ارزش را به گیرنده می‌پردازد، و آن دو حسابشان را بعداً تصفیه می‌کنند. خود پول هرگز سفر نمی‌کند — فقط تعهد سفر می‌کند، برده‌شده با یک نام، یک رمز و اعتباری که تاجر نکول‌کننده برای همیشه از دست می‌دهد.',
            ps: 'حواله د دې ماشین د لېږد نیمایی ده. یو پېرودونکی نغدې پیسې په یوه ښار کې یوه حواله‌دار ته سپاري؛ په بل ښار کې یې شریک هماغه ارزښت ترلاسه کوونکي ته ورکوي، او دواړه خپل حساب وروسته تصفیه کوي. پیسې پخپله هېڅکله سفر نه کوي — یوازې ژمنه سفر کوي، د یوه نوم، یوه رمز او هغه اعتبار په مټ چې نکول کوونکی سوداګر به یې د تل لپاره له لاسه ورکړي.',
          },
          {
            en: 'This is not a fringe of the economy; it is the plumbing. A 2024 CGAP and World Bank study of Afghanistan’s financial lives states it plainly: “hawaladars are the primary type of financial services provider for many Afghans” — the channel through which wages, remittances and trade money actually reach most hands.',
            fa: 'این حاشیهٔ اقتصاد نیست؛ لوله‌کشی آن است. مطالعهٔ ۲۰۲۴ CGAP و بانک جهانی از زندگی مالی افغانستان آن را روشن می‌گوید: «حواله‌داران برای بسیاری از افغان‌ها نوع اصلی ارائه‌دهندهٔ خدمات مالی‌اند» — مجرایی که مزد، پول ارسالی و پول تجارت واقعاً از آن به بیشتر دست‌ها می‌رسد.',
            ps: 'دا د اقتصاد څنډه نه ده؛ نلدواني یې ده. د افغانستان د مالي ژوند په اړه د ۲۰۲۴ د CGAP او نړیوال بانک څېړنه یې په روښانه وايي: «حواله‌داران د ډېرو افغانانو لپاره د مالي خدمتونو اصلي ډول وړاندې کوونکي دي» — هغه مجرا چې مزد، لېږل شوې پیسې او سوداګریزې پیسې په رښتیا له همدې لارې ډېرو لاسونو ته رسېږي.',
          },
        ],
      },
      {
        heading: { en: 'The regulator arrives', fa: 'ناظم می‌رسد', ps: 'تنظیموونکی راځي' },
        body: [
          {
            en: 'The system is old; its rulebook is new. Da Afghanistan Bank, the central bank, licenses and regulates money service providers and foreign-exchange dealers under its Money Service Provider Regulations — the sarafs and hawaladars work inside a written framework, filing and registering, rather than outside the law.',
            fa: 'نظام کهنه است؛ کتاب قانونش نو. د افغانستان بانک، بانک مرکزی، ارائه‌دهندگان خدمات پولی و دلالان ارز را تحت مقررات ارائه‌دهندگان خدمات پولی خود مجوز می‌دهد و تنظیم می‌کند — صراف‌ها و حواله‌داران در چارچوبی نوشته کار می‌کنند، با ثبت و پرونده، نه بیرون از قانون.',
            ps: 'نظام زوړ دی؛ قانون کتاب یې نوی دی. د افغانستان بانک، مرکزي بانک، د پیسو خدمتونو وړاندې کوونکي او د اسعارو دلالان د خپلو پیسو خدمتونو مقرراتو لاندې جوازوي او تنظیموي — صرافان او حواله‌داران په یوه لیکلي چوکاټ کې کار کوي، په ثبت او دوسیه، نه له قانونه بهر.',
          },
          {
            en: 'So the stool in the bazaar and the regulation in the bank are two ends of one Afghan institution: trust, written down. It survived war, exile and the collapse of banks because it never depended on any of them — it depends on names, and names are careful with money.',
            fa: 'پس چوکی در بازار و مقرره در بانک دو سر یک نهاد افغان‌اند: اعتماد، نوشته‌شده. از جنگ، تبعید و فروپاشی بانک‌ها جان به در برد چون هرگز به هیچ‌یک وابسته نبود — به نام‌ها وابسته است، و نام‌ها با پول محتاط‌اند.',
            ps: 'نو په بازار کې چوکۍ او په بانک کې مقرره د یوه افغان بنسټ دوه سرونه دي: باور، لیکل شوی. له جګړې، جلاوطنۍ او د بانکونو له نړېدو ژوندی پاتې شو ځکه هېڅکله پر هېڅ یوه یې تکیه نه وه — پر نومونو تکیه ده، او نومونه له پیسو سره احتیاط کوي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'A 2024 CGAP and World Bank study states that “hawaladars are the primary type of financial services provider for many Afghans”.',
          fa: 'مطالعهٔ ۲۰۲۴ CGAP و بانک جهانی می‌گوید «حواله‌داران برای بسیاری از افغان‌ها نوع اصلی ارائه‌دهندهٔ خدمات مالی‌اند».',
          ps: 'د ۲۰۲۴ د CGAP او نړیوال بانک څېړنه وايي «حواله‌داران د ډېرو افغانانو لپاره د مالي خدمتونو اصلي ډول وړاندې کوونکي دي».',
        },
        source: 'CGAP / World Bank — Hawala and mobile money in Afghanistan (November 2024)',
      },
      {
        text: {
          en: 'Da Afghanistan Bank regulates money service providers and foreign-exchange dealers under its Money Service Provider Regulations.',
          fa: 'د افغانستان بانک ارائه‌دهندگان خدمات پولی و دلالان ارز را تحت مقررات ارائه‌دهندگان خدمات پولی خود تنظیم می‌کند.',
          ps: 'د افغانستان بانک د پیسو خدمتونو وړاندې کوونکي او د اسعارو دلالان د خپلو پیسو خدمتونو مقرراتو لاندې تنظیموي.',
        },
        source: 'Da Afghanistan Bank — Money Service Provider Regulations',
      },
      {
        text: {
          en: 'Fieldwork published in 2022 documented ograyi — Kabul wholesalers’ trade credit running on reputation and trust, in place of state registration or collateral.',
          fa: 'کار میدانی منتشرشده در ۲۰۲۲ اوگرایی را مستند کرد — اعتبار تجارتی عمده‌فروشان کابل بر اعتبار و اعتماد، به جای ثبت دولتی یا وثیقه.',
          ps: 'په ۲۰۲۲ کې خپور شوی میداني کار اوګرايي مستند کړه — د کابل عمده پلورونکو سوداګریز پور پر اعتبار او باور، د دولتي ثبت یا ضمانت پر ځای.',
        },
        source: 'N. Choudhury — Life of a Banknote: The Credit Economy of Kabul’s Money Bazaar (2022)',
      },
    ],
    sources: [
      { label: 'CGAP / World Bank — Hawala & mobile money study (Nov 2024)' },
      { label: 'Da Afghanistan Bank — MSP Regulations' },
      { label: 'Choudhury (LSE) — Life of a Banknote (2022)' },
    ],
    credits: [
      'Hero photograph: Institute for Money, Technology and Financial Inclusion — CC BY-SA 2.0 — via Wikimedia Commons.',
    ],
    related: ['the-bazaars', 'the-afghani', 'silk-road-entrepots'],
  },
  {
    slug: 'the-afghani',
    sections: [
      {
        heading: { en: 'From rupee to afghani', fa: 'از روپیه تا افغانی', ps: 'له روپۍ تر افغانۍ' },
        body: [
          {
            en: 'For a generation Afghanistan paid in the Afghan rupee, in use since 1891. Under King Amanullah the country struck a money of its own name: the first afghani, introduced in the 1920s. This page prints the decade, not a year — the library’s sources give both 1923 and 1925 for the first issue, and until they agree, the honest date is the one both allow.',
            fa: 'یک نسل افغانستان با روپیهٔ افغان پرداخت، رایج از ۱۸۹۱. در دورهٔ شاه امان‌الله کشور پولی به نام خودش زد: نخستین افغانی، عرضه‌شده در دههٔ ۱۹۲۰. این صفحه دهه را چاپ می‌کند، نه سالی را — منابع کتابخانه برای نخستین ضرب هم ۱۹۲۳ می‌دهند هم ۱۹۲۵، و تا توافق نکنند، تاریخ صادقانه همان است که هر دو روا می‌دارند.',
            ps: 'یو نسل افغانستان په افغان روپۍ ورکړه وکړه، له ۱۸۹۱ راهیسې چلېده. د شاه امان‌الله په دوره کې هېواد په خپل نوم پیسې ووهلې: لومړۍ افغانۍ، په ۱۹۲۰ لسیزه کې وړاندې شوې. دا پاڼه لسیزه چاپوي، نه کال — د کتابتون سرچینې د لومړي ضرب لپاره هم ۱۹۲۳ ورکوي هم ۱۹۲۵، او تر څو چې هوکړه ونه کړي، رښتینی نېټه هماغه ده چې دواړه یې مني.',
          },
          {
            en: 'A name on a coin is a claim: one country, one money. Through the century that followed, the afghani would be re-issued, fought over and printed by rivals — but the name Amanullah’s reform chose has outlived every government that printed it.',
            fa: 'نام روی سکه یک ادعاست: یک کشور، یک پول. در سدهٔ پس از آن، افغانی بارها از نو صادر شد، بر سرش جنگیدند و رقیبان چاپش کردند — اما نامی که اصلاح امان‌الله برگزید از هر دولتی که چاپش کرد بیشتر زیست.',
            ps: 'پر سکه نوم یو دعوه ده: یو هېواد، یوه پیسه. په ورپسې پېړۍ کې افغانۍ بیا بیا نوې صادره شوه، پرې جګړې وشوې او سیالانو چاپ کړه — خو هغه نوم چې د امان‌الله اصلاح وټاکه له هر هغه حکومته زیات وژوندېده چې چاپ یې کړه.',
          },
        ],
      },
      {
        heading: { en: 'A bank of one’s own', fa: 'بانکی از آنِ خود', ps: 'خپل بانک' },
        body: [
          {
            en: 'Money needs a keeper. In 1933 Bank-e-Millie Afghan was founded as the country’s first bank; in 1939 Da Afghanistan Bank was established — by Cabinet Approval No. 152 of 23 April 1939, the central bank’s own history records — with initial capital of AFN 120,000,000, taking over government banking and the issuing of notes.',
            fa: 'پول نگهبان می‌خواهد. در ۱۹۳۳ بانک ملی افغان چون نخستین بانک کشور بنیان گذاشته شد؛ در ۱۹۳۹ د افغانستان بانک تأسیس شد — با تصویب‌نامهٔ شمارهٔ ۱۵۲ کابینه، ۲۳ اپریل ۱۹۳۹، چنان‌که تاریخ خود بانک مرکزی ثبت کرده — با سرمایهٔ نخستین ۱۲۰٬۰۰۰٬۰۰۰ افغانی، و بانکداری دولتی و نشر اسکناس را به دست گرفت.',
            ps: 'پیسې ساتونکي ته اړتیا لري. په ۱۹۳۳ کې بانک ملي افغان د هېواد د لومړي بانک په توګه جوړ شو؛ په ۱۹۳۹ کې د افغانستان بانک تأسیس شو — د کابینې د ۱۵۲ شمېرې تصویب‌نامې له مخې، د ۱۹۳۹ د اپریل ۲۳مه، لکه چې د مرکزي بانک خپل تاریخ ثبت کړی — په ۱۲۰٬۰۰۰٬۰۰۰ افغانۍ لومړنۍ پانګه، او دولتي بانکداري او د نوټونو خپرول یې په غاړه واخیستل.',
          },
          {
            en: 'From then on the afghani had an address: one institution answerable for its value. That arrangement — a central bank standing behind the note in your pocket — is the quiet machinery the rest of this story tests to breaking point.',
            fa: 'از آن پس افغانی نشانی داشت: یک نهاد پاسخ‌گو برای ارزشش. آن ترتیب — بانک مرکزی پشت اسکناس جیب شما — ماشین خاموشی است که بقیهٔ این داستان تا نقطهٔ شکست می‌آزمایدش.',
            ps: 'له هغه وروسته افغانۍ پته درلوده: یو بنسټ د هغې د ارزښت ځواب ویونکی. هغه ترتیب — مرکزي بانک ستاسو په جیب کې د نوټ شاته ولاړ — هغه چپ ماشین دی چې د دې کیسې پاتې برخه یې تر ماتېدو پورې ازمويي.',
          },
        ],
      },
      {
        heading: { en: 'Three monies, then one', fa: 'سه پول، سپس یکی', ps: 'درې پیسې، بیا یوه' },
        body: [
          {
            en: 'In the 1990s the claim broke. Rival authorities printed rival afghanis — the government’s issues and the northern issues of General Dostum’s zone — and the rate swung wildly: reference accounts record 73,000 afghanis to the dollar in September 2001, 23,000 that December, 36,000 in January 2002. Money had become a map of who held which valley.',
            fa: 'در دههٔ ۱۹۹۰ آن ادعا شکست. مقامات رقیب افغانی‌های رقیب چاپ کردند — نشرهای دولت و نشرهای شمالی منطقهٔ جنرال دوستم — و نرخ سخت چرخید: روایت‌های مرجع ۷۳٬۰۰۰ افغانی به دالر در سپتمبر ۲۰۰۱، ۲۳٬۰۰۰ در دسمبر همان سال، و ۳۶٬۰۰۰ در جنوری ۲۰۰۲ ثبت کرده‌اند. پول نقشهٔ این شده بود که کدام دره دست کیست.',
            ps: 'په ۱۹۹۰ لسیزه کې هغه دعوه ماته شوه. سیالو واکمنو سیالې افغانۍ چاپ کړې — د حکومت خپرونې او د جنرال دوستم د سیمې شمالي خپرونې — او نرخ سخت وګرځېده: مرجع روایتونه په ډالر ۷۳٬۰۰۰ افغانۍ د ۲۰۰۱ په سپتمبر کې، ۲۳٬۰۰۰ په هماغه کال دسمبر کې، او ۳۶٬۰۰۰ د ۲۰۰۲ په جنوري کې ثبت کړي. پیسې د دې نقشه شوې وه چې کومه دره د چا په لاس کې ده.',
          },
          {
            en: 'The reform came fast. Announced by President Karzai on 4 September 2002 and introduced on 7–8 October, the new afghani replaced the old government issues at 1,000 to 1 and the northern issues at 2,000 to 1; most old notes were destroyed by the end of 2002, and the new money floated at about 43 to the dollar. Contemporary assessments, quoted in the reference accounts, praised a country that was sole-currency again — and no longer had to carry many bags of money.',
            fa: 'اصلاح تند آمد. اعلام‌شده از سوی رئیس‌جمهور کرزی در ۴ سپتمبر ۲۰۰۲ و عرضه‌شده در ۷–۸ اکتوبر، افغانی نو نشرهای کهنهٔ دولت را ۱٬۰۰۰ به ۱ و نشرهای شمالی را ۲٬۰۰۰ به ۱ جایگزین کرد؛ بیشتر اسکناس‌های کهنه تا پایان ۲۰۰۲ نابود شد، و پول نو حدود ۴۳ به دالر شناور بود. ارزیابی‌های آن زمان، نقل‌شده در روایت‌های مرجع، کشوری را ستودند که دوباره تک‌پول شده بود — و دیگر مجبور نبود کیسه‌های بسیار پول حمل کند.',
            ps: 'اصلاح په چټکۍ راغی. د ولسمشر کرزی له خوا د ۲۰۰۲ د سپتمبر په ۴مه اعلان شوې او د اکتوبر په ۷–۸ وړاندې شوې، نوې افغانۍ زړې دولتي خپرونې په ۱٬۰۰۰ په ۱ او شمالي خپرونې په ۲٬۰۰۰ په ۱ بدلې کړې؛ ډېری زاړه نوټونه د ۲۰۰۲ تر پایه ونړول شول، او نوې پیسې شاوخوا ۴۳ په ډالر وګرځېدې. د هغه وخت ارزونې، په مرجع روایتونو کې نقل شوې، هغه هېواد وستایه چې بیا یوازېنۍ پیسه لري — او نور اړ نه و چې د پیسو ډېرې کڅوړې یوسي.',
          },
        ],
        image: {
          src: worldMedia('the-afghani/s1.webp'),
          credit: P('Sayfullah Al Maslul', 'CC0', 'https://commons.wikimedia.org/wiki/File:1000_Afghanis_(2022_-_top).jpg'),
          caption: {
            en: 'A 1,000-afghani note of the post-2002 series — the one-money settlement, still in pockets today.',
            fa: 'اسکناس ۱٬۰۰۰ افغانی سری پس از ۲۰۰۲ — توافق تک‌پولی، هنوز در جیب‌ها.',
            ps: 'د ۲۰۰۲ وروسته لړۍ ۱٬۰۰۰ افغانۍ نوټ — د یوې پیسې هوکړه، لا هم په جیبونو کې.',
          },
        },
      },
    ],
    facts: [
      {
        text: {
          en: 'Da Afghanistan Bank’s own history records its establishment in 1939 (Cabinet Approval No. 152, 23 April 1939) with initial capital of AFN 120,000,000, taking over government banking and note issuance.',
          fa: 'تاریخ خود د افغانستان بانک تأسیسش را در ۱۹۳۹ (تصویب‌نامهٔ شمارهٔ ۱۵۲ کابینه، ۲۳ اپریل ۱۹۳۹) با سرمایهٔ نخستین ۱۲۰٬۰۰۰٬۰۰۰ افغانی ثبت کرده، با به‌دست‌گرفتن بانکداری دولتی و نشر اسکناس.',
          ps: 'د افغانستان بانک خپل تاریخ خپل تأسیس په ۱۹۳۹ کې (د کابینې ۱۵۲ شمېره تصویب‌نامه، د ۱۹۳۹ د اپریل ۲۳مه) په ۱۲۰٬۰۰۰٬۰۰۰ افغانۍ لومړنۍ پانګه ثبت کړی، په دولتي بانکدارۍ او نوټ خپرولو په غاړه اخیستو سره.',
        },
        source: 'Da Afghanistan Bank — History',
      },
      {
        text: {
          en: 'The October 2002 reform replaced the old government issues at 1,000 afghanis to 1 new afghani, and the northern issues at 2,000 to 1.',
          fa: 'اصلاح اکتوبر ۲۰۰۲ نشرهای کهنهٔ دولت را ۱٬۰۰۰ افغانی به ۱ افغانی نو، و نشرهای شمالی را ۲٬۰۰۰ به ۱ جایگزین کرد.',
          ps: 'د ۲۰۰۲ اکتوبر اصلاح زړې دولتي خپرونې په ۱٬۰۰۰ افغانۍ په ۱ نوې افغانۍ، او شمالي خپرونې په ۲٬۰۰۰ په ۱ بدلې کړې.',
        },
        source: 'Reference account — the 2002 afghani currency reform',
      },
      {
        text: {
          en: 'The afghani replaced the Afghan rupee, in use since 1891; the first afghani was introduced in the 1920s under King Amanullah — the library’s sources give both 1923 and 1925, so this page prints the decade.',
          fa: 'افغانی جای روپیهٔ افغان را گرفت، رایج از ۱۸۹۱؛ نخستین افغانی در دههٔ ۱۹۲۰ در دورهٔ شاه امان‌الله عرضه شد — منابع کتابخانه هم ۱۹۲۳ می‌دهند هم ۱۹۲۵، پس این صفحه دهه را چاپ می‌کند.',
          ps: 'افغانۍ د افغان روپۍ ځای ونیو، له ۱۸۹۱ راهیسې چلېده؛ لومړۍ افغانۍ په ۱۹۲۰ لسیزه کې د شاه امان‌الله په دوره کې وړاندې شوه — د کتابتون سرچینې هم ۱۹۲۳ ورکوي هم ۱۹۲۵، نو دا پاڼه لسیزه چاپوي.',
        },
        source: 'Da Afghanistan Bank — History',
      },
    ],
    sources: [
      { label: 'Da Afghanistan Bank — History' },
      { label: 'Afghan afghani — reference summary (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Afghan_afghani' },
    ],
    credits: [
      'Hero photograph (the 1,000-afghani note): Sayfullah Al Maslul — CC0 — via Wikimedia Commons.',
      'Section photograph (the 2022-series note): Sayfullah Al Maslul — CC0 — via Wikimedia Commons.',
    ],
    related: ['hawala', 'the-bazaars', 'amanullah'],
  },
  {
    slug: 'the-saffron-trade',
    sections: [
      {
        heading: { en: 'A refugee seed', fa: 'بذر پناهنده', ps: 'د کډوال تخم' },
        body: [
          {
            en: 'Saffron is not an old Afghan crop wearing a new name. The World Bank’s 2011 study of the trade opens with the fact: saffron “is a relatively new crop for Afghanistan. It was brought by Afghans returning from Iran” — a spice carried home in the luggage of exile, planted in Herat’s soil within living memory.',
            fa: 'زعفران محصول کهن افغان با نامی نو نیست. مطالعهٔ ۲۰۱۱ بانک جهانی از این تجارت با همین واقعیت آغاز می‌شود: زعفران «محصولی نسبتاً نو برای افغانستان است. افغان‌هایی که از ایران بازمی‌گشتند آن را آوردند» — ادویه‌ای که در بکس تبعید به خانه رسید و در خاک هرات، در حافظهٔ زندگان، کاشته شد.',
            ps: 'زعفران د نوي نوم لرونکی زوړ افغان محصول نه دی. د دې سوداګرۍ په اړه د نړیوال بانک ۲۰۱۱ څېړنه په همدې واقعیت پیلېږي: زعفران «د افغانستان لپاره نسبتاً نوی محصول دی. له ایرانه راستنېدونکو افغانانو راوړ» — هغه مساله چې د جلاوطنۍ په بکسونو کې کور ته راورسېده او د هرات په خاوره کې، په ژوندۍ حافظه کې، وکرل شوه.',
          },
          {
            en: 'The plant asks little water and much patience: the crimson threads are the stigmas of a crocus flower, picked by hand at dawn in a short autumn season. What Herat did with that patience is a trade story, not a farming one.',
            fa: 'گیاه آب کم می‌خواهد و صبر بسیار: تارهای سرخ کلالهٔ گل زعفران‌اند، سحرگاه با دست چیده‌شده در فصلی کوتاه از خزان. آنچه هرات با آن صبر کرد داستان تجارت است، نه کشت.',
            ps: 'بوټی لږې اوبه او ډېر صبر غواړي: سره تارونه د زعفران ګل کلاله ده، په لنډ مني موسم کې سهار په لاس راټولېږي. هغه چې هرات په هغه صبر وکړل د سوداګرۍ کیسه ده، نه د کرنې.',
          },
        ],
      },
      {
        heading: { en: 'Herat’s red gold, counted', fa: 'طلای سرخ هرات، شمرده', ps: 'د هرات سره زر، شمېرل شوي' },
        body: [
          {
            en: 'The Bank counted the climb. Saffron area grew from 16 hectares in 2004 to 310 hectares in 2009; Herat province alone produced 1,500 kilograms in 2008. A crop that had arrived with returnees was, within a decade, a measurable export line.',
            fa: 'بانک آن صعود را شمرد. سطح زیر کشت زعفران از ۱۶ هکتار در ۲۰۰۴ به ۳۱۰ هکتار در ۲۰۰۹ رسید؛ تنها ولایت هرات در ۲۰۰۸، ۱٬۵۰۰ کیلوگرام تولید کرد. محصولی که با بازگشتگان رسیده بود، در یک دهه، خط صادراتی سنجیدنی شد.',
            ps: 'بانک هغه ختلا وشمېرله. د زعفرانو کرل شوې ځمکه له ۱۶ هکتارو په ۲۰۰۴ کې ۳۱۰ هکتارو ته په ۲۰۰۹ کې ورسېده؛ یوازې هرات ولایت په ۲۰۰۸ کې ۱٬۵۰۰ کیلوګرامه تولید کړل. هغه محصول چې له راستنېدونکو سره راغلی و، په یوه لسیزه کې، د شمېرلو وړ صادراتي کرښه شوه.',
          },
          {
            en: 'And it began to travel under its own name: in 2008/09 Afghanistan was, in the study’s words, “beginning to export it formally to Spain, Italy, and the USA, and informally to Iran” — the seed’s road run backwards, from the refugee’s suitcase to the merchant’s invoice.',
            fa: 'و سفر را با نام خودش آغاز کرد: در ۲۰۰۸/۰۹ افغانستان، به سخن مطالعه، «آغاز کرده بود که آن را رسماً به اسپانیا، ایتالیا و آمریکا، و غیررسمی به ایران صادر کند» — راه بذر وارونه پیموده شد، از چمدان پناهنده تا صورت‌حساب تاجر.',
            ps: 'او په خپل نوم یې سفر پیل کړ: په ۲۰۰۸/۰۹ کې افغانستان، د څېړنې په ټکو، «پیل کړی و چې هغه په رسمي توګه هسپانیې، ایټالیې او امریکا ته، او په غیررسمي توګه ایران ته صادر کړي» — د تخم لار برعکس ووهل شوه، د کډوال له بکسه د سوداګر تر بل پورې.',
          },
        ],
      },
      {
        heading: { en: 'Women’s hands, thin margins', fa: 'دست زنان، حاشیه‌های باریک', ps: 'د ښځو لاسونه، نرۍ ګټې' },
        body: [
          {
            en: 'The harvest is largely women’s work. The Bank’s study records the substantial role of women in saffron’s harvesting and post-harvest handling — the dawn picking and the separating of thread from flower on which the grade, and therefore the price, depends.',
            fa: 'برداشت بیشتر کار زنان است. مطالعهٔ بانک نقش چشمگیر زنان را در برداشت و فراوری پس از برداشت زعفران ثبت می‌کند — چیدن سحرگاهی و جدا کردن تار از گل، که درجه و در نتیجه قیمت به آن بستگی دارد.',
            ps: 'لو زیاتره د ښځو کار دی. د بانک څېړنه په زعفرانو لو او له لو وروسته سمبالښت کې د ښځو د پام وړ رول ثبتوي — سهار راټولول او له ګله د تار جلا کول، چې درجه او له همدې امله بیه پرې تړلې ده.',
          },
          {
            en: 'The study’s analysis — printed here as analysis, not as fact — is blunt about the margins: the largest share of the value is added outside Afghanistan, and the bottleneck is not farm production but Afghan capacity in processing, branding and marketing. The threads leave Herat worth a fraction of what the packet sells for abroad.',
            fa: 'تحلیل مطالعه — اینجا چون تحلیل چاپ می‌شود، نه واقعیت — دربارهٔ حاشیه‌ها رک است: بزرگ‌ترین سهم ارزش بیرون از افغانستان افزوده می‌شود، و گلوگاه تولید مزرعه نیست بلکه ظرفیت افغان در فراوری، برندسازی و بازاریابی است. تارها هرات را به کسری از آنچه بسته در بیرون فروخته می‌شود ترک می‌کنند.',
            ps: 'د څېړنې تحلیل — دلته د تحلیل په توګه چاپېږي، نه د واقعیت — د ګټو په اړه ښکاره دی: د ارزښت تر ټولو لویه برخه له افغانستانه بهر زیاتېږي، او خنډ د کرنې تولید نه دی بلکې په پروسس، برانډ او بازار موندنه کې افغان وړتیا ده. تارونه هرات د هغه څه په یوه برخه پرېږدي چې بسته یې بهر پلورل کېږي.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The World Bank’s 2011 study states that saffron “is a relatively new crop for Afghanistan. It was brought by Afghans returning from Iran”.',
          fa: 'مطالعهٔ ۲۰۱۱ بانک جهانی می‌گوید زعفران «محصولی نسبتاً نو برای افغانستان است. افغان‌هایی که از ایران بازمی‌گشتند آن را آوردند».',
          ps: 'د نړیوال بانک ۲۰۱۱ څېړنه وايي زعفران «د افغانستان لپاره نسبتاً نوی محصول دی. له ایرانه راستنېدونکو افغانانو راوړ».',
        },
        source: 'World Bank — Afghanistan Saffron value chain study (Report 62323-AF, 2011)',
      },
      {
        text: {
          en: 'The same study counts saffron area growing from 16 hectares in 2004 to 310 hectares in 2009, with Herat producing 1,500 kg in 2008.',
          fa: 'همان مطالعه سطح زعفران را از ۱۶ هکتار در ۲۰۰۴ تا ۳۱۰ هکتار در ۲۰۰۹ می‌شمارد، با تولید ۱٬۵۰۰ کیلوگرام هرات در ۲۰۰۸.',
          ps: 'هماغه څېړنه د زعفرانو ځمکه له ۱۶ هکتارو په ۲۰۰۴ کې تر ۳۱۰ هکتارو په ۲۰۰۹ کې شمېري، په ۲۰۰۸ کې د هرات په ۱٬۵۰۰ کیلوګرامه تولید سره.',
        },
        source: 'World Bank — Afghanistan Saffron value chain study (Report 62323-AF, 2011)',
      },
      {
        text: {
          en: 'The study records the substantial role of women in saffron’s harvesting and post-harvest stages.',
          fa: 'مطالعه نقش چشمگیر زنان را در مراحل برداشت و پس از برداشت زعفران ثبت می‌کند.',
          ps: 'څېړنه د زعفرانو په لو او له لو وروسته پړاوونو کې د ښځو د پام وړ رول ثبتوي.',
        },
        source: 'World Bank — Afghanistan Saffron value chain study (Report 62323-AF, 2011)',
      },
    ],
    sources: [
      { label: 'World Bank — Saffron study, Report 62323-AF (2011)' },
    ],
    credits: [
      'Hero photograph: USAID Afghanistan — public domain — via Wikimedia Commons.',
    ],
    related: ['herat-saffron', 'raisin-houses', 'the-bazaars'],
  },

  {
    slug: 'xuanzang-in-kapisa',
    sections: [
      {
        heading: { en: 'Kia-pi-shi', fa: 'کیا-پی-شی', ps: 'کیا-پي-شي' },
        body: [
          {
            en: 'Around AD 630 the Chinese pilgrim Xuanzang, walking to India in search of Buddhist scriptures, crossed the Hindu Kush and entered a kingdom his book calls Kia-pi-shi — Kapisa. Western books had barely named it; his record made it real.',
            fa: 'حدود ۶۳۰ میلادی، زائر چینی شوان‌تسانگ، که پیاده به سوی هند در جست‌وجوی نوشته‌های بودایی می‌رفت، از هندوکش گذشت و به پادشاهی‌ای درآمد که کتابش آن را کیا-پی-شی می‌خواند — کاپیسا. کتاب‌های غربی به‌زحمت نامش را برده بودند؛ ثبت او آن را واقعی کرد.',
            ps: 'شاوخوا ۶۳۰ میلادي، چینایي زیارت کوونکی شوان‌څانګ، چې هند ته په پښو د بودایي لیکنو په لټه روان و، له هندوکش تېر شو او یوې پاچاهۍ ته ننوت چې کتاب یې کیا-پي-شي بولي — کاپیسا. لوېدیځو کتابونو یې نوم په سختۍ اخیستی و؛ د هغه ثبت هغه رښتینې کړه.',
          },
          {
            en: 'His Kapisa is measured like a surveyor’s report: a kingdom some 4,000 li in circuit — well over a thousand kilometres around — with snow mountains to the north and black ridges standing on its other three sides. Between the ridges, the valleys of today’s Kapisa and its neighbours.',
            fa: 'کاپیسای او چون گزارش نقشه‌بردار سنجیده شده است: پادشاهی‌ای حدود ۴٬۰۰۰ لی در محیط — بسی بیش از هزار کیلومتر دورادور — با کوه‌های برفی در شمال و تیغه‌های سیاه بر سه سوی دیگرش. در میان تیغه‌ها، دره‌های کاپیسای امروز و همسایگانش.',
            ps: 'د هغه کاپیسا د سروې کوونکي د راپور په څېر کچه شوې ده: یوه پاچاهي شاوخوا ۴٬۰۰۰ لي په چاپېر کې — له زرو کیلومترو ډېر شاوخوا — شمال ته یې واورو غرونه او په نورو دریو خواوو یې تورې څوکې ولاړې. د څوکو په منځ کې، د نن کاپیسا او ګاونډیانو درې.',
          },
        ],
      },
      {
        heading: { en: 'Horses, fruit and a scented root', fa: 'اسپ‌ها، میوه و ریشه‌ای خوشبو', ps: 'اسونه، مېوه او یوه خوشبویه ریښه' },
        body: [
          {
            en: 'He describes a working land: cereals and fruit trees in the valleys, and horses of a famous breed — the Shen — that other countries prized. Among its products he names a scented root, Yu-kin, which scholars take to be turmeric.',
            fa: 'او سرزمینی کاری را وصف می‌کند: غلات و درختان میوه در دره‌ها، و اسپ‌هایی از نسلی نام‌آور — شن — که کشورهای دیگر قدرش را می‌دانستند. در میان محصولاتش ریشه‌ای خوشبو را نام می‌برد، یو-کین، که دانشمندان آن را زردچوبه می‌دانند.',
            ps: 'هغه یوه کاري ځمکه بیانوي: په درو کې غلې او د مېوو ونې، او د یوه مشهور نسل اسونه — شن — چې نورو هېوادونو یې قدر کاوه. په محصولاتو کې یې یوه خوشبویه ریښه نوموي، یو-کین، چې پوهان یې کورکمن بولي.',
          },
          {
            en: 'And he describes a market of the world: in Kapisa, his book says, could be found “objects of merchandise from all parts”. Fourteen centuries before the phrase existed, the pilgrim had written down a Silk Road entrepôt — a place where the goods of everywhere changed hands.',
            fa: 'و بازاری از جهان را وصف می‌کند: در کاپیسا، کتابش می‌گوید، «اشیای تجارت از همه سو» یافت می‌شد. چهارده قرن پیش از آن‌که این اصطلاح ساخته شود، زائر یک انبارگاه راه ابریشم را نوشته بود — جایی که کالای همه‌جا دست‌به‌دست می‌شد.',
            ps: 'او د نړۍ یو بازار بیانوي: په کاپیسا کې، کتاب یې وايي، «له هرې خوا د سوداګرۍ شیان» موندل کېدل. څوارلس پېړۍ مخکې له دې چې دا اصطلاح جوړه شي، زیارت کوونکي د ورېښمو لارې یوه سوداګریز تمځای لیکلی و — هغه ځای چې د هر ځای توکي پکې لاس په لاس کېدل.',
          },
        ],
      },
      {
        heading: { en: 'A hundred convents', fa: 'صد صومعه', ps: 'سل خانقاهونه' },
        body: [
          {
            en: 'The pilgrim counted the faith as carefully as the land — and his numbers are printed here as his report, not as measured fact: about one hundred convents and six thousand priests, most of them of the Great Vehicle, the Mahayana. Over them stood a Kshatriya king, ruler — Xuanzang says — of some ten neighbouring countries, who each year cast an eighteen-foot silver image of the Buddha.',
            fa: 'زائر ایمان را به همان دقت زمین شمرد — و شماره‌هایش اینجا چون گزارش خود او چاپ می‌شود، نه چون واقعیت سنجیده: حدود صد صومعه و شش هزار راهب، بیشترشان از «وسیلهٔ بزرگ»، ماهایانا. بر فراز آنان پادشاهی کشتریه ایستاده بود، فرمانروای — شوان‌تسانگ می‌گوید — حدود ده کشور همسایه، که هر سال پیکره‌ای نقره‌ای هجده‌پایی از بودا می‌ریخت.',
            ps: 'زیارت کوونکي عقیده د ځمکې په دقت وشمېرله — او شمېرې یې دلته د هغه د راپور په توګه چاپېږي، نه د کچه شوي حقیقت په توګه: شاوخوا سل خانقاهونه او شپږ زره راهبان، ډېری یې د «لویې وسیلې»، ماهایانا. پر هغو یو کشتریه پاچا ولاړ و، واکمن — شوان‌څانګ وايي — د شاوخوا لسو ګاونډیو هېوادو، چې هر کال یې د بودا اتلس فوټه د سپینو زرو بوت جوړاوه.',
          },
          {
            en: 'Where exactly was his capital? The translator’s footnote records the scholar Julien’s answer: the district lay across the Panjshir and Tagab valleys, and the capital stood perhaps in the Nijrab or the Tagab valley — inside today’s Kapisa. “Perhaps” is where the evidence ends, and this library leaves it there.',
            fa: 'پایتخت او دقیقاً کجا بود؟ پانویس مترجم پاسخ دانشمند ژولین را ثبت می‌کند: ناحیه در امتداد دره‌های پنجشیر و تگاب بود، و پایتخت شاید در درهٔ نجراب یا تگاب ایستاده بود — در کاپیسای امروز. «شاید» آنجاست که سند پایان می‌یابد، و این کتابخانه آن را همانجا می‌گذارد.',
            ps: 'د هغه پلازمېنه کره چېرته وه؟ د ژباړونکي پانویس د پوه ژولین ځواب ثبت کوي: ناحیه د پنجشیر او تګاب په درو کې وه، او پلازمېنه کېدای شي د نجراب یا تګاب په دره کې ولاړه وه — د نن په کاپیسا کې. «کېدای شي» هغه ځای دی چې سند پای ته رسېږي، او دا کتابتون یې همالته پرېږدي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Xuanzang reports about 100 convents and 6,000 priests in Kapisa, most of the Mahayana — printed here as his report, not measured fact.', fa: 'شوان‌تسانگ حدود ۱۰۰ صومعه و ۶٬۰۰۰ راهب در کاپیسا گزارش می‌دهد، بیشتر از ماهایانا — اینجا چون گزارش او چاپ می‌شود، نه واقعیت سنجیده.', ps: 'شوان‌څانګ په کاپیسا کې شاوخوا ۱۰۰ خانقاهونه او ۶٬۰۰۰ راهبان راپور ورکوي، ډېری ماهایانا — دلته د هغه د راپور په توګه چاپېږي، نه د کچه شوي حقیقت په توګه.' }, source: 'Xuanzang, Si-yu-ki, trans. Beal, vol. 1, pp. 54–57' },
      { text: { en: 'His Kapisa stretched some 4,000 li in circuit, with snow mountains to the north and black ridges on three sides.', fa: 'کاپیسای او حدود ۴٬۰۰۰ لی در محیط بود، با کوه‌های برفی در شمال و تیغه‌های سیاه بر سه سو.', ps: 'د هغه کاپیسا شاوخوا ۴٬۰۰۰ لي په چاپېر کې وه، شمال ته یې واورو غرونه او په دریو خواوو تورې څوکې.' }, source: 'Xuanzang, Si-yu-ki, trans. Beal, vol. 1, pp. 54–57' },
      { text: { en: 'Julien placed Kapisa’s capital perhaps in the Nijrab or Tagab valley — inside today’s Kapisa province.', fa: 'ژولین پایتخت کاپیسا را شاید در درهٔ نجراب یا تگاب دانست — در ولایت کاپیسای امروز.', ps: 'ژولین د کاپیسې پلازمېنه کېدای شي د نجراب یا تګاب په دره کې وبلله — د نن په کاپیسا ولایت کې.' }, source: 'Beal, Si-yu-ki, vol. 1, footnote 19 (after Julien)' },
    ],
    sources: [
      { label: 'Xuanzang — Si-yu-ki — Buddhist Records of the Western World (trans. Beal)' },
    ],
    credits: [
      'Hero photograph: Sgt. Teddy Wade (U.S. Army) — public domain — via Wikimedia Commons.',
    ],
    related: ['kapisa-kingdom', 'kapisa-wine', 'bamiyan'],
  },
  {
    slug: 'kunduz-hoard',
    sections: [
      {
        heading: { en: 'A jar on the Oxus, 1946', fa: 'کوزه‌ای بر آمو، ۱۹۴۶', ps: 'پر آمو یوه کوزه، ۱۹۴۶' },
        body: [
          {
            en: 'In 1946, at Khisht Tepe in Qala-i-Zal district — a mound on the Oxus plain, 56 kilometres north-west of Kunduz city — a jar came out of the ground full of Greek silver. Inside were more than 600 coins of the Greco-Bactrian kings, struck in the third and second centuries BC.',
            fa: 'در ۱۹۴۶، در خشت‌تپه در ولسوالی قلعهٔ زال — تپه‌ای بر جلگهٔ آمو، ۵۶ کیلومتر شمال‌غرب شهر کندز — کوزه‌ای از زمین بیرون آمد پر از نقرهٔ یونانی. درونش بیش از ۶۰۰ سکهٔ پادشاهان یونانی-باختری بود، ضرب‌شده در قرن‌های سوم و دوم پیش از میلاد.',
            ps: 'په ۱۹۴۶ کې، د قلعه زال ولسوالۍ په خښت تپه کې — د آمو پر دښته یوه غونډۍ، د کندوز ښار ۵۶ کیلومتره شمال لوېدیځ ته — یوه کوزه له ځمکې راووتله ډکه د یوناني سپینو زرو. دننه یې تر ۶۰۰ ډېرې د یوناني-باختري پاچاهانو سکې وې، په درېیمه او دویمه پېړۍ مخزېږد وهل شوې.',
          },
          {
            en: 'Someone, in the age of the falling Greek kingdoms, had buried a fortune in silver and never come back for it. The jar kept its secret for some twenty-one centuries, until the year after the Second World War.',
            fa: 'کسی، در عصر فروپاشی پادشاهی‌های یونانی، دارایی‌ای از نقره را دفن کرده بود و هرگز برایش بازنگشته بود. کوزه رازش را حدود بیست‌ویک قرن نگه داشت، تا سال پس از جنگ جهانی دوم.',
            ps: 'یو چا، د یوناني پاچاهیو د لوېدو په پېر کې، د سپینو زرو یوه شتمني ښخه کړې وه او هېڅکله ورته را نه غی. کوزې خپل راز شاوخوا یوویشت پېړۍ وساته، د دویمې نړیوالې جګړې تر وروستي کال پورې.',
          },
        ],
      },
      {
        heading: { en: 'The largest Greek coins ever discovered', fa: 'بزرگ‌ترین سکه‌های یونانی که تا کنون یافته شده‌اند', ps: 'تر ټولو لویې یوناني سکې چې تر اوسه موندل شوې دي' },
        body: [
          {
            en: 'Among the coins were pieces that still stop specialists mid-sentence: double decadrachmas of King Amyntas, struck about 120 BC, each one 3.4 ounces of silver — the largest Greek coins ever discovered, in the words of Archaeology magazine, the journal of the Archaeological Institute of America. The superlative is theirs, and it is printed here as theirs.',
            fa: 'در میان سکه‌ها قطعه‌هایی بود که هنوز متخصصان را میان جمله بازمی‌دارد: دکادراخم‌های دوچندان پادشاه آمینتاس، ضرب‌شده حدود ۱۲۰ پیش از میلاد، هر یک ۳٫۴ اونس نقره — بزرگ‌ترین سکه‌های یونانی که تا کنون یافته شده‌اند، به گفتهٔ مجلهٔ آرکیولوژی، نشریهٔ مؤسسهٔ باستان‌شناسی آمریکا. این برترین‌صفت از آنِ آنان است و اینجا چون از آنِ آنان چاپ می‌شود.',
            ps: 'په سکو کې داسې ټوټې وې چې اوس هم متخصصان د جملې په منځ کې دروي: د پاچا امینتاس دوه چنده ډکاډراخمونه، شاوخوا ۱۲۰ مخزېږد وهل شوي، هر یو ۳٫۴ اونسه سپین زر — تر ټولو لویې یوناني سکې چې تر اوسه موندل شوې دي، د ارکیولوژي مجلې په وینا، د امریکا د لرغونپوهنې بنسټ خپرونه. دا برتري د هغو ده او دلته د هغو په توګه چاپېږي.',
          },
          {
            en: 'The counts, honestly kept, vary by catalogue: the American Numismatic Society’s hoard record lists more than 627 coins and dates the burial to 140–100 BC; the ACKU catalogue counts 637. This library prints “more than 600” — the figure every source agrees on.',
            fa: 'شمارها، با نگهداری صادقانه، بر اساس کاتالوگ فرق می‌کند: ثبت گنجینهٔ انجمن سکه‌شناسی آمریکا بیش از ۶۲۷ سکه فهرست می‌کند و دفن را ۱۴۰–۱۰۰ پیش از میلاد می‌داند؛ کاتالوگ ACKU ۶۳۷ می‌شمارد. این کتابخانه «بیش از ۶۰۰» چاپ می‌کند — رقمی که همهٔ منابع بر آن توافق دارند.',
            ps: 'شمېرې، په رښتینې ساتنه، د کاټالوګ له مخې توپیر لري: د امریکا د سکوشناسۍ ټولنې د خزانې ثبت تر ۶۲۷ ډېرې سکې لېست کوي او ښخېدل یې ۱۴۰–۱۰۰ مخزېږد بولي؛ د ACKU کاټالوګ ۶۳۷ شمېري. دا کتابتون «تر ۶۰۰ ډېر» چاپوي — هغه شمېره چې ټولې سرچینې پرې توافق لري.',
          },
        ],
      },
      {
        heading: { en: 'A king-list in metal', fa: 'فهرست پادشاهان در فلز', ps: 'په فلز کې د پاچاهانو لېست' },
        body: [
          {
            en: 'In 1965 the hoard received its scholarly monument: Curiel and Fussman’s Le trésor monétaire de Qunduz, published in Paris, cataloguing the coins king by king. Read in order, the jar is a king-list in metal — the Greek rulers of Bactria, preserved because a subject hid their money in a bad year.',
            fa: 'در ۱۹۶۵ گنجینه یادمان علمی‌اش را یافت: «گنجینهٔ پولی قندز» کوریِل و فوسمان، چاپ پاریس، که سکه‌ها را پادشاه‌به‌پادشاه کاتالوگ کرد. به ترتیب خوانده‌شده، کوزه فهرست پادشاهان در فلز است — فرمانروایان یونانی باختر، نگه داشته‌شده چون رعیت‌ای پول‌شان را در سالی بد پنهان کرده بود.',
            ps: 'په ۱۹۶۵ کې خزانې خپل علمي یادګار وموند: د کوریېل او فوسمان «د قندز پولي خزانه»، د پاریس چاپ، چې سکې یې پاچا په پاچا کاټالوګ کړې. په ترتیب لوستل شوې، کوزه په فلز کې د پاچاهانو لېست دی — د باختر یوناني واکمنان، ساتل شوي ځکه یو رعیت خپلې پیسې په یوه بد کال کې پټې کړې وې.',
          },
          {
            en: 'Archaeology magazine lists the hoard among the treasures of the National Museum in Kabul — which is where its modern story belongs: found in a Kunduz field, kept in the capital, and known to the world through catalogues rather than photographs. No freely licensed photograph of the coins was found in the sources checked; this page shows Kunduz itself, and says so.',
            fa: 'مجلهٔ آرکیولوژی گنجینه را در میان گنجینه‌های موزیم ملی کابل فهرست می‌کند — و داستان نوین‌اش همانجا تعلق دارد: در کشتزاری کندزی یافته، در پایتخت نگه داشته، و نزد جهان از راه کاتالوگ‌ها شناخته‌شده نه عکس‌ها. در منابع بررسی‌شده هیچ عکس آزادی از سکه‌ها یافت نشد؛ این صفحه خود کندز را نشان می‌دهد و چنین می‌گوید.',
            ps: 'ارکیولوژي مجله خزانه د کابل د ملي موزیم په خزانو کې لېست کوي — او عصري کیسه یې همالته اړونده ده: د کندوز په یوه پټي کې موندل شوې، په پلازمېنه کې ساتل شوې، او نړۍ ته د کاټالوګونو له لارې پېژندل شوې نه د انځورونو. په کتل شوو سرچینو کې د سکو هېڅ وړیا انځور ونه موندل شو؛ دا پاڼه پخپله کندوز ښيي او داسې وايي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'The hoard was found in 1946 at Khisht Tepe, Qala-i-Zal district, 56 km north-west of Kunduz city — more than 600 Greco-Bactrian coins.', fa: 'گنجینه در ۱۹۴۶ در خشت‌تپه، ولسوالی قلعهٔ زال، ۵۶ کیلومتر شمال‌غرب شهر کندز یافته شد — بیش از ۶۰۰ سکهٔ یونانی-باختری.', ps: 'خزانه په ۱۹۴۶ کې په خښت تپه، د قلعه زال ولسوالۍ، د کندوز ښار ۵۶ کیلومتره شمال لوېدیځ ته وموندل شوه — تر ۶۰۰ ډېرې یوناني-باختري سکې.' }, source: 'ACKU catalogue; American Numismatic Society, IGCH 1826' },
      { text: { en: 'Its double decadrachmas of Amyntas (c. 120 BC) weigh 3.4 ounces each — “the largest Greek coins ever discovered”, in Archaeology magazine’s words.', fa: 'دکادراخم‌های دوچندان آمینتاس (حدود ۱۲۰ پیش از میلاد) هر یک ۳٫۴ اونس وزن دارند — «بزرگ‌ترین سکه‌های یونانی که تا کنون یافته شده‌اند»، به گفتهٔ مجلهٔ آرکیولوژی.', ps: 'د امینتاس دوه چنده ډکاډراخمونه (شاوخوا ۱۲۰ مخزېږد) هر یو ۳٫۴ اونسه وزن لري — «تر ټولو لویې یوناني سکې چې تر اوسه موندل شوې دي»، د ارکیولوژي مجلې په وینا.' }, source: 'Archaeology magazine (Archaeological Institute of America)' },
      { text: { en: 'Curiel and Fussman published the hoard in Paris in 1965; the Numismatic Society dates its burial to 140–100 BC.', fa: 'کوریِل و فوسمان گنجینه را در ۱۹۶۵ در پاریس چاپ کردند؛ انجمن سکه‌شناسی دفن آن را ۱۴۰–۱۰۰ پیش از میلاد می‌داند.', ps: 'کوریېل او فوسمان خزانه په ۱۹۶۵ کې په پاریس کې خپره کړه؛ د سکوشناسۍ ټولنه یې ښخېدل ۱۴۰–۱۰۰ مخزېږد بولي.' }, source: 'Curiel & Fussman (1965); American Numismatic Society, IGCH 1826' },
    ],
    sources: [
      { label: 'Archaeology magazine (AIA) — Museum Under Siege: the Kunduz hoard', url: 'https://archive.archaeology.org/online/features/afghan/list.html' },
      { label: 'American Numismatic Society — CoinHoards record IGCH 1826' },
      { label: 'ACKU Photo Archive — Kunduz hoard catalogue entry' },
    ],
    credits: [
      'Hero photograph: ISAF Headquarters Public Affairs Office — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['tillya-tepe', 'ai-khanoum', 'drapsaka-to-qataghan'],
  },

  {
    slug: 'lampaka-kingdom',
    sections: [
      {
        heading: { en: 'A name that is a fossil', fa: 'نامی که سنگواره است', ps: 'هغه نوم چې فوسیل دی' },
        body: [
          {
            en: 'The name itself is the fossil. Laghman, the province of today, was older Lamyān, from Lambayān, from Lampakāna — and the Sanskritists know the district by its clearest form: Lampāka, also written Lambāka. Four scripts, one valley: the word has been continuously spoken, in changing alphabets, for well over two thousand years.',
            fa: 'خود نام سنگواره است. لغمان، ولایت امروز، لامیانِ کهن‌تر بود، از لمبیان، از لامپاکانا — و سانسکریت‌شناسان ناحیه را به روشن‌ترین شکل‌اش می‌شناسند: لامپاکا، که لمباکا نیز نوشته می‌شود. چهار خط، یک دره: واژه پیوسته گفته شده است، در الفباهای دگرگون، بسی بیش از دو هزار سال.',
            ps: 'پخپله نوم فوسیل دی. لغمان، د نن ولایت، پخوانی لامیان و، له لمبیان، له لامپاکانا — او سانسکریټ پوهان ناحیه په خپل روښانه شکل پېژني: لامپاکا، چې لمباکا هم لیکل کېږي. څلور خطونه، یوه دره: کلمه په پرله‌پسې توګه ویل شوې ده، په بدلېدونکو الفباګانو کې، له دوو زرو کلونو ډېر.',
          },
          {
            en: 'Lampaka’s ground is exact: a district on the left — the northern — bank of the Kabul river, a little above Jalalabad, taking in the valleys of the lower Alingar and the Alishang. Stand in Mehtar Lam today and you stand in its heartland.',
            fa: 'زمین لامپاکا دقیق است: ناحیه‌ای بر کرانهٔ چپ — شمالی — رود کابل، کمی بالاتر از جلال‌آباد، که دره‌های پایین الینگار و الیشنگ را در بر می‌گیرد. امروز در مهترلام بایستید و در قلب آن ایستاده‌اید.',
            ps: 'د لامپاکا ځمکه کره ده: د کابل سیند په چپه — شمالي — غاړه یوه ناحیه، د جلال آباد لږ پورته، چې د ښکته الینګار او الیشنګ درې په بر کې نیسي. نن په مهترلام کې ودرېږئ او د هغه په زړه کې ولاړ یاست.',
          },
        ],
        image: {
          src: worldMedia('lampaka-kingdom/s1.webp'),
          caption: { en: 'Mehtar Lam city, Laghman’s capital — Lampaka’s heartland today.', fa: 'شهر مهترلام، مرکز لغمان — قلب لامپاکا امروز.', ps: 'مهترلام ښار، د لغمان مرکز — نن د لامپاکا زړه.' },
          credit: P('Staff Sgt. Ryan Crane (U.S. Air Force)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:PRT_patrols_in_Mehtar_Lam_City_110926-F-RN211-129.jpg'),
        },
      },
      {
        heading: { en: 'The edge of the Indian world', fa: 'لبهٔ جهان هندی', ps: 'د هندي نړۍ څنډه' },
        body: [
          {
            en: 'Lampaka was traditionally regarded as part of the Indian borderlands — in the phrase of the SOAS scholarship, the ultima Thule of Jambudvipa: the far edge of the Indian world, the last named place before the land changed its gods, its scripts and its kings.',
            fa: 'لامپاکا به‌طور سنتی بخشی از مرزهای هندی دانسته می‌شد — به گفتهٔ دانش SOAS، «اولتیما تولهٔ» جمبودویپا: دورترین لبهٔ جهان هندی، واپسین جای نام‌دار پیش از آن‌که سرزمین خدایان، خط‌ها و پادشاهانش را عوض کند.',
            ps: 'لامپاکا په دودیز ډول د هندي سرحدونو برخه بلل کېده — د SOAS د پوهې په وینا، د جمبودویپا «اولټیما توله»: د هندي نړۍ تر ټولو لرې څنډه، وروستی نومول شوی ځای مخکې له دې چې ځمکه خپل خدایان، خطونه او پاچاهان بدل کړي.',
          },
          {
            en: 'That is why Ashoka’s Aramaic stones stand here (their own story is told in this library): an emperor addressing the edge of his world in the language the edge could read. The borderland was not a margin to him; it was a doorstep, and doorsteps get inscriptions.',
            fa: 'برای همین سنگ‌های آرامی اشوکا اینجا ایستاده‌اند (داستان خودشان در این کتابخانه گفته می‌شود): امپراتوری که با لبهٔ جهانش به زبانی سخن می‌گوید که لبه می‌توانست بخواند. سرزمین مرزی برای او حاشیه نبود؛ آستانه بود، و آستانه‌ها کتیبه می‌گیرند.',
            ps: 'له همدې امله د اشوکا ارامي ډبرې دلته ولاړې دي (خپله کیسه یې په دې کتابتون کې ویل کېږي): یو امپراتور چې د خپلې نړۍ له څنډې سره په هغه ژبه خبرې کوي چې څنډې لوستلای شوه. سرحدي ځمکه هغه ته حاشیه نه وه؛ دروازه وه، او دروازې ډبرلیکونه اخلي.',
          },
        ],
      },
      {
        heading: { en: 'Lan-po', fa: 'لان-پو', ps: 'لان-پو' },
        body: [
          {
            en: 'Nine centuries after Ashoka, the pilgrim Xuanzang walked the same doorstep. His itinerary, quoted in the SOAS article from the Mémoires of his journey, leaves Kapisi, crosses the “black mountains”, enters the frontiers of northern India and arrives at the kingdom of Lan-po — Lampaka. For a traveller from Central Asia, this valley was where India began.',
            fa: 'نه قرن پس از اشوکا، زائر شوان‌تسانگ بر همان آستانه راه رفت. مسیرش، که در مقالهٔ SOAS از یادداشت‌های سفرش نقل شده، کاپیسی را ترک می‌کند، از «کوه‌های سیاه» می‌گذرد، به مرزهای هند شمالی درمی‌آید و به پادشاهی لان-پو می‌رسد — لامپاکا. برای مسافری از آسیای میانه، این دره آنجا بود که هند آغاز می‌شد.',
            ps: 'نهه پېړۍ وروسته له اشوکا، زیارت کوونکي شوان‌څانګ پر هماغه دروازه وګرځېده. د هغه لار، چې د SOAS په مقاله کې د سفر له یادښتونو نقل شوې، کاپیسي پرېږدي، له «تورو غرونو» اوړي، د شمالي هند پولو ته ننوځي او د لان-پو پاچاهۍ ته رسېږي — لامپاکا. د منځنۍ آسیا مسافر لپاره، دا دره هغه ځای و چې هند پکې پیلېده.',
          },
          {
            en: 'The scholarly presumption is that the tradition is old because the conditions are old: the view of Lampaka as India’s gateway already reflects the world of the Maurya dynasty — Ashoka’s world. Lan-po, Lampaka, Lamghan, Laghman: the scripts changed, the empires changed, and the valley kept its name through all of them.',
            fa: 'گمان دانشمندان این است که سنت کهن است چون شرایط کهن‌اند: دیدن لامپاکا چون دروازهٔ هند پیش‌تر جهان دودمان موریا را بازتاب می‌دهد — جهان اشوکا. لان-پو، لامپاکا، لمغان، لغمان: خط‌ها عوض شدند، امپراتوری‌ها عوض شدند، و دره نامش را از همه نگه داشت.',
            ps: 'د پوهانو ګومان دا دی چې دود زوړ دی ځکه شرایط زاړه دي: د لامپاکا لیدل د هند د دروازې په توګه دمخه د موریا کورنۍ نړۍ انعکاسوي — د اشوکا نړۍ. لان-پو، لامپاکا، لمغان، لغمان: خطونه بدل شول، امپراتورۍ بدلې شوې، او درې خپل نوم له ټولو وساته.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Lampāka survives in today’s Laghman through the chain Lampakāna → Lambayān → Lamyān → Laghmān.', fa: 'لامپاکا در لغمان امروز از زنجیرهٔ لامپاکانا ← لمبیان ← لامیان ← لغمان مانده است.', ps: 'لامپاکا د نن په لغمان کې د لامپاکانا ← لمبیان ← لامیان ← لغمان ځنځیر له لارې پاتې ده.' }, source: 'W.B. Henning, Bulletin of the School of Oriental and African Studies' },
      { text: { en: 'Lampaka lay on the northern bank of the Kabul river above Jalalabad, in the lower Alingar and Alishang valleys.', fa: 'لامپاکا بر کرانهٔ شمالی رود کابل بالاتر از جلال‌آباد بود، در دره‌های پایین الینگار و الیشنگ.', ps: 'لامپاکا د جلال آباد پورته د کابل سیند په شمالي غاړه وه، په ښکته الینګار او الیشنګ درو کې.' }, source: 'W.B. Henning, Bulletin of the School of Oriental and African Studies' },
      { text: { en: 'Xuanzang’s itinerary arrives at Lan-po — Lampaka — as the first kingdom of northern India after the black mountains.', fa: 'مسیر شوان‌تسانگ به لان-پو می‌رسد — لامپاکا — چون نخستین پادشاهی هند شمالی پس از کوه‌های سیاه.', ps: 'د شوان‌څانګ لار لان-پو ته رسېږي — لامپاکا — د تورو غرونو وروسته د شمالي هند لومړۍ پاچاهي.' }, source: 'Henning, BSOAS, quoting the Mémoires de Hiouen-thsang' },
    ],
    sources: [
      { label: 'W.B. Henning — The Aramaic Inscription of Asoka found in Lampāka (BSOAS)', url: 'https://www.cambridge.org/core/journals/bulletin-of-the-school-of-oriental-and-african-studies/article/abs/aramaic-inscription-of-asoka-found-in-lampaka/D303BF6480BEA4B3019020B6C4415651' },
    ],
    credits: [
      'Hero photograph: Usman Mansoor Ansari — CC BY-SA 4.0 — via Wikimedia Commons.',
      'Section photograph: Staff Sgt. Ryan Crane (U.S. Air Force) — public domain — via Wikimedia Commons.',
    ],
    related: ['ashoka-aramaic-laghman', 'xuanzang-in-kapisa', 'kapisa-kingdom'],
  },
  {
    slug: 'paktia-german-years',
    sections: [
      {
        heading: { en: '1965: an authority for a province', fa: '۱۹۶۵: اداره‌ای برای یک ولایت', ps: '۱۹۶۵: د یوه ولایت لپاره یوه اداره' },
        body: [
          {
            en: 'In 1965 the Afghan monarchy made a wager on its southeast: the Paktia Development Authority, funded by Germany, established to develop a whole region at once — Gardez, Khost and the valleys between. It became one of the largest rural development efforts of the monarchy era.',
            fa: 'در ۱۹۶۵ سلطنت افغانستان بر جنوب‌شرق‌اش شرط بست: ادارهٔ انکشاف پکتیا، با بودجهٔ آلمان، تأسیس شد تا ناحیه‌ای کامل را یکجا انکشاف دهد — گردیز، خوست و دره‌های میان‌شان. به یکی از بزرگ‌ترین کوشش‌های انکشاف روستایی عصر سلطنت بدل شد.',
            ps: 'په ۱۹۶۵ کې د افغانستان سلطنت پر خپل سوېل ختیځ شرط کېښود: د پکتیا د پراختیا اداره، د جرمني په بودجه، جوړه شوه چې یوه بشپړه ناحیه په یوه ځای پراخه کړي — ګردېز، خوست او په منځ کې یې درې. د سلطنت د پېر له لویو کلیوالو پراختیایي هڅو څخه شوه.',
          },
          {
            en: 'The signature work was the road. Asphalting the Kabul road turned a fortress town into a market town: goods that had come over the passes by animal and lorry-season now rolled in on blacktop, in all weathers, all year.',
            fa: 'کار امضادار راه بود. اسفالت راه کابل شهر دژی را به شهر بازاری بدل کرد: کالاهایی که از گذرگاه‌ها با چارپا و فصل لاری می‌آمدند اکنون بر اسفالت می‌غلتیدند، در هر هوا، سراسر سال.',
            ps: 'لاسلیک کار لار وه. د کابل لارې اسفالټول کلا ښار په بازار ښار بدل کړ: هغه توکي چې له کوتلونو په څارویو او د لاریو په موسم راتلل اوس پر اسفالټ رغلېدل، په هره هوا کې، ټول کال.',
          },
        ],
      },
      {
        heading: { en: '117 shops, then 600', fa: '۱۱۷ دکان، سپس ۶۰۰', ps: '۱۱۷ دوکانونه، بیا ۶۰۰' },
        body: [
          {
            en: 'The bazaar count tells the story better than any report. The Encyclopaedia Iranica, drawing on Wiebe’s 1979 study, gives Gardez’s shops: 117 in 1965, more than 600 by 1977. A fivefold bazaar in twelve years — that is what a road does to a town that was waiting for one.',
            fa: 'شمار بازار داستان را بهتر از هر گزارشی می‌گوید. دایرةالمعارف ایرانیکا، با تکیه بر مطالعهٔ ۱۹۷۹ ویبه، دکان‌های گردیز را می‌دهد: ۱۱۷ در ۱۹۶۵، بیش از ۶۰۰ تا ۱۹۷۷. بازاری پنج‌برابر در دوازده سال — این کاری است که راه با شهری می‌کند که در انتظارش بود.',
            ps: 'د بازار شمېر کیسه له هر راپور ښه وايي. ایرانیکا انسایکلوپیډیا، د ویبه په ۱۹۷۹ مطالعه تکیه، د ګردېز دوکانونه ورکوي: په ۱۹۶۵ کې ۱۱۷، تر ۱۹۷۷ پورې تر ۶۰۰ ډېر. په دولسو کلونو کې پنځه چنده بازار — دا هغه کار دی چې لار له هغه ښار سره کوي چې په تمه یې و.',
          },
          {
            en: 'The town the project served fills out in Iranica’s inventory of the 1970s: a 60-bed hospital, four schools — among them a girls’ school with 650 students in 1976 — a teacher-training institute and a madrasa. And in 1971 the Handicraft Promotion Center opened its doors: machinery repair, carpentry and concrete products — small industry, planted deliberately in a provincial capital.',
            fa: 'شهری که پروژه خدمتش می‌کرد در فهرست ایرانیکا از دههٔ ۱۹۷۰ پر می‌شود: شفاخانه‌ای ۶۰ بستری، چهار مکتب — در میان‌شان مکتب دخترانه‌ای با ۶۵۰ شاگرد در ۱۹۷۶ — مؤسسهٔ تربیت معلم و یک مدرسه. و در ۱۹۷۱ مرکز ترویج صنایع دستی درهایش را گشود: ترمیم ماشین‌آلات، نجاری و محصولات کانکریتی — صنعت کوچک، که عمداً در مرکز ولایتی کاشته شد.',
            ps: 'هغه ښار چې پروژې یې خدمت کاوه د ایرانیکا په ۱۹۷۰ لسیزه لېست کې ډکېږي: یوه ۶۰ بستره روغتون، څلور ښوونځي — په منځ کې یې په ۱۹۷۶ کې د ۶۵۰ زده کوونکو نجونو ښوونځی — د ښوونکو روزنې بنسټ او یوه مدرسه. او په ۱۹۷۱ کې د لاسي صنایعو د ودې مرکز خپلې دروازې پرانستې: د ماشینونو ترمیم، نجاري او کانکرېټي محصولات — کوچنی صنعت، چې په قصد په ولایتي مرکز کې کېنول شو.',
          },
        ],
      },
      {
        heading: { en: 'The elegy', fa: 'مرثیه', ps: 'ویر' },
        body: [
          {
            en: 'Iranica itself writes the ending, and this page will not improve on it: “Not much must have remained of these as the province of Paktia has lost almost all its population in the 1980s owing to the civil war.” The sentence is quoted in substance, with its attribution, because it is the item’s honest close.',
            fa: 'خود ایرانیکا پایان را می‌نویسد، و این صفحه بر آن نخواهد افزود: «نباید چندانی از این‌ها مانده باشد، چون ولایت پکتیا در دههٔ ۱۹۸۰ به‌سبب جنگ داخلی تقریباً همهٔ جمعیت‌اش را از دست داده است.» جمله در مضمون نقل می‌شود، با نسبت‌دادنش، چون پایان صادقانهٔ این مطلب است.',
            ps: 'پخپله ایرانیکا پای لیکي، او دا پاڼه به پرې څه ور زیات نه کړي: «باید له دې څخه ډېر څه نه وي پاتې، ځکه د پکتیا ولایت په ۱۹۸۰ لسیزه کې د کورنۍ جګړې له امله نږدې ټول وګړي له لاسه ورکړل.» جمله په مضمون نقلېږي، په منسوبولو یې، ځکه دا د دې مطلب رښتینی پای دی.',
          },
          {
            en: 'What the German years left behind is harder to burn: a road alignment, a bazaar habit, a memory in the province that development once had its address here — in Gardez, at 2,300 metres, where the shops had multiplied fivefold in a decade of peace.',
            fa: 'آنچه سال‌های آلمانی پشت سر گذاشتند سخت‌تر می‌سوزد: راستای یک راه، عادت یک بازار، خاطره‌ای در ولایت که انکشاف روزگاری نشانی‌اش اینجا بود — در گردیز، در ۲٬۳۰۰ متر، آنجا که دکان‌ها در دهه‌ای از صلح پنج‌برابر شده بودند.',
            ps: 'هغه څه چې جرمني کلونو شاته پرېښودل سوځول یې ګران دي: د یوې لارې لوری، د یوه بازار عادت، په ولایت کې یوه خاطره چې پراختیا یو وخت خپل پته دلته درلوده — په ګردېز کې، په ۲٬۳۰۰ مترو کې، هلته چې دوکانونه د سولې په یوه لسیزه کې پنځه چنده شوي وو.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'The German-funded Paktia Development Authority was established in 1965 for the whole southeast.', fa: 'ادارهٔ انکشاف پکتیا با بودجهٔ آلمان در ۱۹۶۵ برای سراسر جنوب‌شرق تأسیس شد.', ps: 'د جرمني په بودجه د پکتیا د پراختیا اداره په ۱۹۶۵ کې د ټول سوېل ختیځ لپاره جوړه شوه.' }, source: 'Encyclopaedia Iranica, “Gardīz i”' },
      { text: { en: 'Gardez’s shops grew from 117 in 1965 to more than 600 by 1977.', fa: 'دکان‌های گردیز از ۱۱۷ در ۱۹۶۵ به بیش از ۶۰۰ تا ۱۹۷۷ رشد کردند.', ps: 'د ګردېز دوکانونه له ۱۱۷ څخه په ۱۹۶۵ کې تر ۱۹۷۷ پورې تر ۶۰۰ ډېر شول.' }, source: 'Encyclopaedia Iranica, “Gardīz i”, after Wiebe (1979)' },
      { text: { en: 'The Handicraft Promotion Center opened in 1971 — machinery repair, carpentry and concrete products.', fa: 'مرکز ترویج صنایع دستی در ۱۹۷۱ گشوده شد — ترمیم ماشین‌آلات، نجاری و محصولات کانکریتی.', ps: 'د لاسي صنایعو د ودې مرکز په ۱۹۷۱ کې پرانستل شو — د ماشینونو ترمیم، نجاري او کانکرېټي محصولات.' }, source: 'Encyclopaedia Iranica, “Gardīz i”' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Gardīz i. Geography and History', url: 'https://www.iranicaonline.org/articles/gardiz-i-geography-and-history/' },
    ],
    credits: [
      'Hero photograph: Afghanistan Matters — CC BY 2.0 — via Wikimedia Commons.',
    ],
    related: ['gardez-fortress', 'two-capitals', 'chilgoza-forests'],
  },
  {
    slug: 'paktika-herodotus',
    sections: [
      {
        heading: { en: 'The oldest text', fa: 'کهن‌ترین متن', ps: 'تر ټولو زوړ متن' },
        body: [
          {
            en: 'The oldest text that may name this province was written in Greek, twenty-five centuries ago. Herodotus, listing the tribute districts of Darius’s Persia, names a “Pactyic country” (Histories 3.93) — and returns to it (3.102) with a traveller’s precision: “Other Indians dwell near the town of Caspatyrus and the Pactyic country, northward of the rest of India; these live like the Bactrians; they are of all Indians the most warlike, and it is they who are charged with the getting of the gold.”',
            fa: 'کهن‌ترین متنی که شاید این ولایت را نام ببرد به یونانی نوشته شد، بیست‌وپنج قرن پیش. هرودوت، در فهرست ناحیه‌های خراج‌دار پارسِ داریوش، «سرزمین پکتی» را نام می‌برد (تاریخ‌ها ۳٫۹۳) — و به آن بازمی‌گردد (۳٫۱۰۲) با دقت مسافری: «هندیان دیگر نزدیک شهر کاسپاتیروس و سرزمین پکتی می‌زیند، شمال‌تر از باقی هند؛ اینان چون باختریان زندگی می‌کنند؛ از همهٔ هندیان جنگجوترین‌اند، و اینان‌اند که گرفتن طلا بر عهدهٔ آنان است.»',
            ps: 'تر ټولو زوړ متن چې کېدای شي دا ولایت ونوموي په یوناني لیکل شوی و، پنځویشت پېړۍ پخوا. هېرودوټ، د داریوش د پارس د خراج ناحیو په لېست کې، یو «پکتیک هېواد» نوموي (تاریخونه ۳٫۹۳) — او هغه ته راګرځي (۳٫۱۰۲) د مسافر په دقت: «نور هندیان د کاسپاتیروس ښار او پکتیک هېواد ته نږدې اوسي، د پاتې هند شمال ته؛ دوی د باختریانو په څېر ژوند کوي؛ له ټولو هندیانو تر ټولو جنګیالي دي، او دوی دي چې د سرو زرو اخیستل ور په غاړه دي.»',
          },
          {
            en: 'To this same Pactyic country Herodotus attaches his most famous marvel: the giant ants of the desert, digging up gold-bearing sand, which the Indians harvest at dawn and flee before the heat. It is printed here as what it is — Herodotus’s tale, labelled as the marvel he made of it.',
            fa: 'به همین سرزمین پکتی هرودوت نام‌آورترین شگفتی‌اش را می‌بندد: میش‌های غول‌پیکر بیابان، که شِن زرخیز را می‌کنند، و هندیان در سپیده‌دم برمی‌دارند و پیش از گرما می‌گریزند. اینجا چون آنچه هست چاپ می‌شود — قصهٔ هرودوت، با برچسب شگفتی‌ای که او از آن ساخت.',
            ps: 'همدې پکتیک هېواد ته هېرودوټ خپله تر ټولو مشهوره حیرانتیا تړي: د دښتې لوی مېږیان، چې زرلرونکې شګه کېندي، او هندیان یې په سپېدو چاودو کې راټولوي او د ګرمۍ دمخه تښتي. دلته لکه هغه څه چې دی چاپېږي — د هېرودوټ کیسه، د هغه حیرانتیا په برچسپ چې هغه ترې جوړه کړه.',
          },
        ],
      },
      {
        heading: { en: 'The claim, stated exactly', fa: 'ادعا، دقیقاً گفته‌شده', ps: 'ادعا، کره ویل شوې' },
        body: [
          {
            en: 'Now the claim, stated exactly as scholarship states it: the resemblance between Herodotus’s Pactyans — his Pactyic country — and the names Paktia and Paktika has long been noted, and the connection is associated with the reading of the scholar Heinrich Zimmer. It is a scholarly suggestion about a name. It is not a proven pedigree, and this page prints it as a suggestion, with its question mark kept.',
            fa: 'اکنون ادعا، دقیقاً چنان‌که دانش می‌گوید: همانندی میان پکتی‌های هرودوت — سرزمین پکتی او — و نام‌های پکتیا و پکتیکا دیرگاهی است که یاد شده، و این پیوند با خوانش دانشمند هاینریش زیمر همراه است. پیشنهاد دانشمندی است دربارهٔ یک نام. شجره‌ای ثابت‌شده نیست، و این صفحه آن را چون پیشنهاد چاپ می‌کند، با علامت سؤال نگه‌داشته‌اش.',
            ps: 'اوس ادعا، کره لکه پوهه یې وايي: د هېرودوټ د پکتیانو — د هغه پکتیک هېواد — او د پکتیا او پکتیکا نومونو ترمنځ ورته والي له پخوا یاد شوی دی، او دا تړاو د پوه هاینریش زیمر له لوستنې سره تړلی دی. دا د یوه نوم په اړه علمي وړاندیز دی. ثابت شجره نه ده، او دا پاڼه هغه د وړاندیز په توګه چاپوي، د پوښتنې نښه یې ساتلې.',
          },
          {
            en: 'No tribal genealogy is printed here, and none is needed. What stands on the record is enough: a Greek historian’s word from the fifth century BCE, a modern province’s name, and the honest distance between them — two and a half millennia, bridged by a resemblance that scholars still argue over.',
            fa: 'هیچ شجرهٔ قبیله‌ای اینجا چاپ نمی‌شود، و نیازی هم نیست. آنچه بر ثبت ایستاده بس است: واژهٔ تاریخ‌نگاری یونانی از قرن پنجم پیش از میلاد، نام ولایتی نوین، و فاصلهٔ صادقانهٔ میان‌شان — دو و نیم هزاره، که همانندی‌ای بر آن پل می‌زند که دانشمندان هنوز بر سرش بحث می‌کنند.',
            ps: 'هېڅ قبیلوي شجره دلته نه چاپېږي، او اړتیا هم نشته. هغه څه چې پر ثبت ولاړ دي بس دي: د پنځمې پېړۍ مخزېږد د یوه یوناني تاریخ لیکونکي کلمه، د یوه عصري ولایت نوم، او په منځ کې یې رښتینی واټن — دوه نیم زریزې، چې هغه ورته والي پرې پل جوړوي چې پوهان اوس هم پرې بحث کوي.',
          },
        ],
      },
      {
        heading: { en: 'The land the name now covers', fa: 'سرزمینی که نام اکنون می‌پوشاند', ps: 'هغه ځمکه چې نوم یې اوس پوښي' },
        body: [
          {
            en: 'Whatever its pedigree, the name today covers the southernmost part of Loya Paktia — Greater Paktia, the historical region that once formed a single southern province with today’s Paktia and Khost. Its capital is Sharana; its old fortress town is Urgun; its districts run down to the border hills.',
            fa: 'شجره‌اش هر چه باشد، نام امروز جنوبی‌ترین بخش لویه پکتیا را می‌پوشاند — پکتیای بزرگ، ناحیهٔ تاریخی که روزگاری با پکتیا و خوست امروز یک ولایت جنوبی واحد بود. مرکز آن شرنه است؛ شهر دژی کهن‌اش ارگون است؛ ولسوالی‌هایش تا تپه‌های مرزی می‌دوند.',
            ps: 'شجره یې هر څه وي، نوم نن د لویې پکتیا تر ټولو سویلي برخه پوښي — لویه پکتیا، هغه تاریخي ناحیه چې یو وخت یې د نن له پکتیا او خوست سره یو واحد سویلي ولایت جوړاوه. مرکز یې شرنه ده؛ زوړ کلا ښار یې ارګون دی؛ ولسوالۍ یې تر سرحدي غونډیو ځي.',
          },
          {
            en: 'So the story ends where it began — with a word. Herodotus heard something at the edge of India and wrote it down as Pactyic. Whether he was hearing this province’s ancestors is a question scholarship keeps open. That the question can still be asked, twenty-five centuries later, is the wonder this page exists to record.',
            fa: 'پس داستان آنجا پایان می‌یابد که آغاز شد — با یک واژه. هرودوت چیزی را در لبهٔ هند شنید و آن را پکتی نوشت. آیا نیاکان این ولایت را می‌شنید پرسشی است که دانش باز نگه می‌دارد. این‌که پرسش هنوز، بیست‌وپنج قرن بعد، پرسیده می‌شود همان شگفتی است که این صفحه برای ثبت‌اش وجود دارد.',
            ps: 'نو کیسه هلته پای ته رسېږي چې پیل شوه — په یوه کلمه. هېرودوټ د هند په څنډه کې څه واورېدل او هغه یې پکتیک ولیکل. ایا هغه د دې ولایت نیکونه اورېدل هغه پوښتنه ده چې پوهه یې خلاصه ساتي. دا چې پوښتنه اوس هم، پنځویشت پېړۍ وروسته، کېدای شي هماغه حیرانتیا ده چې دا پاڼه یې د ثبت لپاره شته.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Herodotus (3.102) places the Pactyic country near Caspatyrus, “northward of the rest of India”, and charges its people with getting the gold.', fa: 'هرودوت (۳٫۱۰۲) سرزمین پکتی را نزدیک کاسپاتیروس می‌داند، «شمال‌تر از باقی هند»، و مردمش را مسؤول گرفتن طلا می‌کند.', ps: 'هېرودوټ (۳٫۱۰۲) پکتیک هېواد کاسپاتیروس ته نږدې بولي، «د پاتې هند شمال ته»، او خلک یې د سرو زرو د اخیستو مسؤول کوي.' }, source: 'Herodotus, Histories 3.102 (Loeb, via LacusCurtius)' },
      { text: { en: 'The Pactyans–Paktika connection is a scholarly suggestion associated with Heinrich Zimmer — printed here as a suggestion, never a pedigree.', fa: 'پیوند پکتی‌ها–پکتیکا پیشنهادی دانشمندی است همراه با هاینریش زیمر — اینجا چون پیشنهاد چاپ می‌شود، هرگز شجره نه.', ps: 'د پکتیانو–پکتیکا تړاو یو علمي وړاندیز دی له هاینریش زیمر سره تړلی — دلته د وړاندیز په توګه چاپېږي، هېڅکله شجره نه.' }, source: 'Reference literature on the Pashtuns, citing Zimmer' },
      { text: { en: 'Paktika is the southernmost part of Loya Paktia, the historical region once administered as one Southern Province with Paktia and Khost.', fa: 'پکتیکا جنوبی‌ترین بخش لویه پکتیاست، ناحیهٔ تاریخی که روزگاری چون یک ولایت جنوبی با پکتیا و خوست اداره می‌شد.', ps: 'پکتیکا د لویې پکتیا تر ټولو سویلي برخه ده، هغه تاریخي ناحیه چې یو وخت د پکتیا او خوست سره د یوه سویلي ولایت په توګه اداره کېده.' }, source: 'Ruttig & Noack, Afghanistan Analysts Network (2024)' },
    ],
    sources: [
      { label: 'Herodotus — Histories, book 3 (Loeb text via LacusCurtius)', url: 'http://penelope.uchicago.edu/Thayer/e/roman/texts/herodotus/3d*.html' },
    ],
    credits: [
      'Hero photograph: Spc. Lorenzo Ware (U.S. Army) — public domain — via Wikimedia Commons.',
    ],
    related: ['paktika-province-birth', 'paktika-earthquake', 'khost-rebellion-1924'],
  },
  {
    slug: 'khost-rebellion-1924',
    sections: [
      {
        heading: { en: 'A district, not yet a province', fa: 'ولسوالی‌ای، هنوز نه ولایت', ps: 'یوه ولسوالي، لا ولایت نه' },
        body: [
          {
            en: 'In 1924 Khost was not yet a province. It was one of four districts of the Southern Great-District, the Hukumat-e Ala-ye Janubi, strung along the border with British India — a frontier country of tribes, mullahs and mountain valleys, governed from far away.',
            fa: 'در ۱۹۲۴ خوست هنوز ولایت نبود. یکی از چهار ولسوالی حکومت اعلای جنوبی بود، ناحیهٔ بزرگ جنوبی، در امتداد مرز با هند بریتانیایی کشیده — سرزمینی مرزی از قبایل، ملاها و دره‌های کوهستانی، که از دور اداره می‌شد.',
            ps: 'په ۱۹۲۴ کې خوست لا ولایت نه و. هغه د سویلي لویې ناحیې، حکومت اعلای جنوبي، له څلورو ولسوالیو څخه یوه وه، د برتانوي هند په پوله غځېدلې — د قبیلو، ملایانو او غرنیو درو سرحدي ځمکه، چې له لرې اداره کېده.',
          },
          {
            en: 'In Kabul sat King Amanullah, driving the first great modernisation programme in Afghan history — new laws, new taxes, new schools, a new state. In Khost, the programme arrived as orders from a distant capital, and the country began to answer back.',
            fa: 'در کابل شاه امان‌الله نشسته بود، که نخستین برنامهٔ بزرگ نوسازی در تاریخ افغانستان را می‌راند — قوانین نو، مالیات‌های نو، مکتب‌های نو، دولتی نو. در خوست، برنامه چون فرمان‌هایی از پایتختی دور رسید، و سرزمین آغاز کرد پاسخ دهد.',
            ps: 'په کابل کې شاه امان‌الله ناست و، چې د افغانستان په تاریخ کې لومړی لوی عصري پروګرام یې چلاوه — نوي قوانین، نوي مالیات، نوي ښوونځي، نوی دولت. په خوست کې، پروګرام د لرې پلازمېنې د فرمانونو په توګه ورسېده، او ځمکې ځواب پیل کړ.',
          },
        ],
      },
      {
        heading: { en: 'The rising', fa: 'خیزش', ps: 'پاڅون' },
        body: [
          {
            en: 'The rising — the Khost Rebellion, also called the Mangal Rebellion for the Pashtun tribe that rose first — was led by local mullahs in the country around Khost town. The rebels proclaimed an amir of their own, and twice their bodies of fighters came close to threatening the capital itself: Fraser-Tytler, quoted in the centenary report, records rebel forces reaching a point only thirty-five miles from Kabul, where panic showed in the city.',
            fa: 'خیزش — شورش خوست، که شورش منگل نیز خوانده می‌شود برای قبیلهٔ پشتونی که نخست برخاست — ملاهای محلی در سرزمین پیرامون شهر خوست رهبری‌اش کردند. شورشیان امیری از خود اعلام کردند، و دو بار دسته‌های جنگجویان‌شان به تهدید خود پایتخت نزدیک شدند: فریزر-تایتلر، که در گزارش صدمین سال نقل شده، ثبت می‌کند که نیروهای شورشی به نقطه‌ای تنها سی‌وپنج مایل از کابل رسیدند، آنجا که وحشت در شهر پدیدار شد.',
            ps: 'پاڅون — د خوست پاڅون، چې د منګل پاڅون هم بلل کېږي د هغه پښتون قوم لپاره چې لومړی راپورته شو — د خوست ښار شاوخوا ځمکې سیمه‌ییزو ملایانو رهبري کړ. پاڅون کوونکو خپل امیر اعلان کړ، او دوه ځله یې د جنګیالیو ډلې پخپله پلازمېنې ګواښلو ته نږدې شوې: فریزر-ټایټلر، چې د سلمې کلیزې په راپور کې نقل شوی، ثبت کوي چې پاڅوني ځواکونه یوازې پنځه دېرش میله له کابل څخه یوه ټکي ته ورسېدل، هلته چې په ښار کې وېره ښکاره شوه.',
          },
          {
            en: 'Amanullah answered in the old way: he mobilised lashkars — traditional irregular levies — from other Pashtun tribes and peoples, and turned them on the south. The whole Southern Province was involved before the end; the fighting spread into Katawaz, Ghazni and Zurmat.',
            fa: 'امان‌الله به شیوهٔ کهن پاسخ داد: لشکرها برانگیخت — بسیج‌های سنتی نامنظم — از قبایل و مردم‌های دیگر پشتون، و آنان را بر جنوب گماشت. سراسر ولایت جنوبی پیش از پایان درگیر بود؛ جنگ به کتواز، غزنی و زرمَت پخش شد.',
            ps: 'امان‌الله په زاړه ډول ځواب ورکړ: لښکرونه یې راوپارول — دودیز نامنظم راټولونې — له نورو پښتنو قبیلو او ولسونو، او پر سوېل یې وګومارل. ټول سویلي ولایت تر پایه ښکېل و؛ جګړه کټواز، غزني او زرمت ته خپره شوه.',
          },
        ],
      },
      {
        heading: { en: 'The end, and the long shadow', fa: 'پایان، و سایهٔ دراز', ps: 'پای، او اوږد سیوری' },
        body: [
          {
            en: 'By the end of 1924 government forces had suppressed the rebellion. Its mullah leaders were publicly executed in May 1925; the rebels’ pretender-amir fled. The first major challenge the reformist project of an Afghan government ever faced had been beaten — at a price the centenary report weighs carefully, and without the death tolls that later summaries invented: no total is printed here, because the strongest source builds none.',
            fa: 'تا پایان ۱۹۲۴ نیروهای حکومت شورش را فرونشانده بودند. رهبران ملای آن در می ۱۹۲۵ آشکارا اعدام شدند؛ امیر مدعی شورشیان گریخت. نخستین چالش بزرگ که پروژهٔ اصلاح‌طلب دولتی افغان هرگز با آن روبه‌رو شد شکست خورده بود — به بهایی که گزارش صدمین سال با دقت می‌سنجد، و بی آن شمار کشته‌هایی که خلاصه‌های بعدی اختراع کردند: هیچ مجموعی اینجا چاپ نمی‌شود، چون قوی‌ترین منبع هیچ نمی‌سازد.',
            ps: 'د ۱۹۲۴ تر پایه حکومتي ځواکونو پاڅون غلې کړی و. ملا مشران یې د ۱۹۲۵ په مې کې ښکاره اعدام شول؛ د پاڅون کوونکو مدعي امیر وتښتېده. لومړی لوی ګواښ چې د یوه افغان حکومت اصلاحي پروژې هېڅکله ورسره مخ شوې وه مات شوی و — په هغه بیه چې د سلمې کلیزې راپور یې په دقت کچه کوي، او بې له هغو مرګ شمېرو چې وروستیو لنډیزونو اختراع کړې: هېڅ مجموعه دلته نه چاپېږي، ځکه تر ټولو پیاوړې سرچینه هېڅ نه جوړوي.',
          },
          {
            en: 'The Afghanistan Analysts Network, writing the rebellion’s centenary history in December 2024, frames its long shadow plainly: 1924 forced the questions every later Afghan government would face — state law against sharia, central power against local power. Khost asked them first, with guns.',
            fa: 'شبکهٔ تحلیلگران افغانستان، که تاریخ صدمین سال شورش را در دسمبر ۲۰۲۴ نوشت، سایهٔ درازش را روشن قاب می‌کند: ۱۹۲۴ پرسش‌هایی را برانگیخت که هر حکومت بعدی افغان با آن روبه‌رو می‌شد — قانون دولت در برابر شریعت، قدرت مرکزی در برابر قدرت محلی. خوست آنان را نخست پرسید، با تفنگ.',
            ps: 'د افغانستان شنونکو شبکه، چې د پاڅون د سلمې کلیزې تاریخ یې په ډسمبر ۲۰۲۴ کې ولیکه، اوږد سیوری یې روښانه چوکاټوي: ۱۹۲۴ هغه پوښتنې راپورته کړې چې هر وروستی افغان حکومت به ورسره مخ کېده — د دولت قانون د شریعت پر وړاندې، مرکزي واک د سیمه‌ییز واک پر وړاندې. خوست هغه لومړی وپوښتلې، په ټوپکو.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'In 1924 Khost was a district of the Southern Great-District (Hukumat-e Ala-ye Janubi), not yet a province.', fa: 'در ۱۹۲۴ خوست ولسوالی‌ای از ناحیهٔ بزرگ جنوبی (حکومت اعلای جنوبی) بود، هنوز نه ولایت.', ps: 'په ۱۹۲۴ کې خوست د سویلي لویې ناحیې (حکومت اعلای جنوبي) یوه ولسوالي وه، لا ولایت نه.' }, source: 'Ruttig & Noack, Afghanistan Analysts Network (2024)' },
      { text: { en: 'The rebels proclaimed their own amir and twice neared the capital — once to within thirty-five miles of Kabul, in Fraser-Tytler’s account.', fa: 'شورشیان امیر خود را اعلام کردند و دو بار به پایتخت نزدیک شدند — یک بار تا سی‌وپنج مایلی کابل، به روایت فریزر-تایتلر.', ps: 'پاڅون کوونکو خپل امیر اعلان کړ او دوه ځله پلازمېنې ته نږدې شول — یو ځل د کابل تر پنځه دېرش میلو پورې، د فریزر-ټایټلر په روایت.' }, source: 'Ruttig & Noack (2024), quoting Fraser-Tytler' },
      { text: { en: 'The rebellion was suppressed by the end of 1924; its mullah leaders were publicly executed in May 1925.', fa: 'شورش تا پایان ۱۹۲۴ فرونشانده شد؛ رهبران ملای آن در می ۱۹۲۵ آشکارا اعدام شدند.', ps: 'پاڅون د ۱۹۲۴ تر پایه غلې شو؛ ملا مشران یې د ۱۹۲۵ په مې کې ښکاره اعدام شول.' }, source: 'Ruttig & Noack, Afghanistan Analysts Network (2024)' },
    ],
    sources: [
      { label: 'Ruttig & Noack — The Khost Rebellion of 1924: The Centenary of an Overlooked but Significant Episode (AAN, 2024)', url: 'https://www.afghanistan-analysts.org/en/wp-content/uploads/sites/2/2024/12/Khost-Rebellion-of-1924.pdf' },
    ],
    credits: [
      'Hero photograph: Spc. Alex Amen (U.S. Army) — public domain — via Wikimedia Commons.',
    ],
    related: ['two-capitals', 'paktika-province-birth', 'chilgoza-forests'],
  },
  {
    slug: 'two-capitals',
    sections: [
      {
        heading: { en: 'The migrating governorship', fa: 'والیِ کوچنده', ps: 'کوچېدونکی والي' },
        body: [
          {
            en: 'The governor of Paktia kept two residences, and used them with the weather: Gardez in summer, Khost in winter. The provincial headquarters itself migrated between the two towns with the seasons — a government that packed up and moved, twice a year, as a matter of custom.',
            fa: 'والی پکتیا دو اقامتگاه داشت و آنان را با هوا به کار می‌برد: گردیز در تابستان، خوست در زمستان. خود مرکز ولایت میان دو شهر با فصل‌ها کوچ می‌کرد — حکومتی که بار می‌بست و می‌رفت، دو بار در سال، چون رسمی.',
            ps: 'د پکتیا والي دوه استوګنځي درلودل او له هوا سره یې کارول: ګردېز په اوړي کې، خوست په ژمي کې. پخپله د ولایت مرکز د دواړو ښارونو ترمنځ له موسمونو سره کوچېده — هغه حکومت چې بار یې تړه او تللو، په کال کې دوه ځله، د دود په توګه.',
          },
          {
            en: 'The Encyclopaedia Iranica reads the custom for what it is: “one of the last vestiges in Afghanistan of the once common seasonal migration of administrative authorities, directly moulded on nomadic traditions”. The state, in Paktia, still moved like a tribe.',
            fa: 'دایرةالمعارف ایرانیکا این رسم را چنان می‌خواند که هست: «یکی از واپسین بازمانده‌ها در افغانستان از کوچ فصلی زمانی رایج مقامات اداری، که مستقیماً بر سنت‌های کوچی‌گری قالب گرفته است». دولت، در پکتیا، هنوز چون قبیله‌ای می‌جنبید.',
            ps: 'ایرانیکا انسایکلوپیډیا دا دود لکه هغه څه چې دی لولي: «په افغانستان کې د اداري چارواکو د پخوا عام موسمي کوچ له وروستیو پاتې شونو څخه یو، چې نېغ په نېغه په کوچیاني دودونو قالب شوی دی». دولت، په پکتیا کې، لا د قبیلې په څېر خوځېده.',
          },
        ],
        image: {
          src: worldMedia('two-capitals/s1.webp'),
          caption: { en: 'Flags lowered at FOB Salerno on the Khost plain, 2013 — Khost, the winter seat.', fa: 'بیرق‌ها پایین‌آورده در پایگاه سالرنو بر جلگهٔ خوست، ۲۰۱۳ — خوست، نشستگاه زمستانی.', ps: 'په ۲۰۱۳ کې د خوست پر دښته د سالرنو په اډه کې ښکته شوي بیرغونه — خوست، ژمنی ځای.' },
          credit: P('MAJ Kamil Sztalkoper (U.S. Army)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:U.S._Soldiers_with_the_2nd_Battalion,_506th_Infantry_Regiment,_4th_Brigade_Combat_Team,_101st_Airborne_Division_lower_the_regimental_flags_and_the_U.S._flag_at_Forward_Operating_Base_Salerno,_Khost_province_131031-A-QG286-006.jpg'),
        },
      },
      {
        heading: { en: 'The logic of altitude', fa: 'منطق ارتفاع', ps: 'د لوړوالي منطق' },
        body: [
          {
            en: 'The custom is climate written into administration. Gardez stands at 2,300 metres: in summer its air is the coolest seat in the southeast; in winter its snow closes the town in. The Khost plain lies far lower, mild when Gardez freezes. A governor who wintered in Khost and summered in Gardez was not indulging himself — he was following the only calendar the mountains allow.',
            fa: 'این رسم آب‌وهواست که در اداره نوشته شده است. گردیز در ۲٬۳۰۰ متر ایستاده است: در تابستان هوایش سردترین نشستگاه جنوب‌شرق است؛ در زمستان برفش شهر را می‌بندد. جلگهٔ خوست بسی پایین‌تر است، ملایم وقتی گردیز یخ می‌بندد. والی‌ای که زمستان را در خوست و تابستان را در گردیز می‌گذراند خود را ناز نمی‌داد — تنها تقویمی را پی می‌گرفت که کوه‌ها اجازه می‌دهند.',
            ps: 'دا دود هغه اقلیم دی چې په اداره کې لیکل شوی دی. ګردېز په ۲٬۳۰۰ مترو کې ولاړ دی: په اوړي کې یې هوا د سوېل ختیځ تر ټولو یخ ځای دی؛ په ژمي کې یې واوره ښار بندوي. د خوست دښته ډېره ټیټه ده، نرمه کله چې ګردېز کنګل کېږي. هغه والي چې ژمی یې په خوست او اوړی یې په ګردېز تېروه ځان یې نه نازاوه — هغه یوازې هغه کالیندر تعقیبوه چې غرونه یې اجازه ورکوي.',
          },
          {
            en: 'Beneath the custom lies an older map. In 1924 the two towns were not even administered together: Khost belonged to the Southern Great-District while Gardez lay in the Kabul welayat. They were joined only later — and the migrating governorship is the human trace of that joining, two capitals for one government because the land itself has two seasons of rule.',
            fa: 'زیر این رسم نقشه‌ای کهن‌تر خفته است. در ۱۹۲۴ دو شهر حتی با هم اداره نمی‌شدند: خوست به ناحیهٔ بزرگ جنوبی تعلق داشت و گردیز در ولایت کابل بود. تنها بعدها پیوستند — و والیِ کوچنده رد انسانی آن پیوستن است، دو پایتخت برای یک حکومت چون خود سرزمین دو فصل فرمانروایی دارد.',
            ps: 'د دود لاندې یوه زړه نقشه پرته ده. په ۱۹۲۴ کې دواړه ښارونه ان سره نه اداره کېدل: خوست د سویلي لویې ناحیې و او ګردېز د کابل په ولایت کې و. یوازې وروسته سره یوځای شول — او کوچېدونکی والي د هغه یوځای کېدو انساني نښه ده، د یوه حکومت لپاره دوه پلازمېنې ځکه ځمکه پخپله د واک دوه موسمونه لري.',
          },
        ],
      },
      {
        heading: { en: 'Told exactly as far as it goes', fa: 'دقیقاً تا آنجا که می‌رود گفته‌شده', ps: 'کره هومره ویل شوی چې ځي' },
        body: [
          {
            en: 'This is a small story, and this library tells it exactly as far as the sources go — no more is claimed. A custom recorded by Iranica, an older separation recorded by the historians of 1924, and a logic of altitude anyone can verify with a thermometer.',
            fa: 'این داستانی کوچک است، و این کتابخانه آن را دقیقاً تا آنجا می‌گوید که منابع می‌روند — بیش از آن ادعا نمی‌شود. رسمی که ایرانیکا ثبت کرده، جدایی کهن‌تری که تاریخ‌نگاران ۱۹۲۴ ثبت کرده‌اند، و منطق ارتفاعی که هر کس با دماسنجی می‌تواند بیازماید.',
            ps: 'دا یوه کوچنۍ کیسه ده، او دا کتابتون هغه کره هومره وايي چې سرچینې ځي — ډېر ادعا نه کېږي. یو دود چې ایرانیکا ثبت کړی، یوه زړه جلا کېدنه چې د ۱۹۲۴ تاریخ لیکونکو ثبت کړې، او د لوړوالي منطق چې هر څوک یې په ترمامیټر ازمېیلای شي.',
          },
          {
            en: 'In a country of capitals that move — Kabul’s court once summered in the hills too — Paktia’s two-seat government is the modest, durable version: not a palace progress, but an office with two addresses, following the snowline up and down the mountains.',
            fa: 'در کشوری از پایتخت‌هایی که می‌جنبند — دربار کابل نیز روزگاری در تپه‌ها تابستان می‌گذراند — حکومت دوشستگاهی پکتیا گونهٔ فروتن و پایدار آن است: نه گردش درباری، بلکه دفتری با دو نشانی، که خط برف را بالا و پایین کوه‌ها پی می‌گیرد.',
            ps: 'په هغه هېواد کې چې پلازمېنې خوځي — د کابل دربار هم یو وخت په غونډیو کې اوړی تېروه — د پکتیا دوه ځایه حکومت د هغه عادي، ټینګ ډول دی: نه درباري ګرځېدنه، بلکې یو دفتر په دوو پتو، چې د واورې کرښه د غرونو پورته او ښکته تعقیبوي.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Paktia’s governor kept two residences — Gardez in summer, Khost in winter — and the headquarters migrated with the seasons.', fa: 'والی پکتیا دو اقامتگاه داشت — گردیز در تابستان، خوست در زمستان — و مرکز با فصل‌ها کوچ می‌کرد.', ps: 'د پکتیا والي دوه استوګنځي درلودل — ګردېز په اوړي کې، خوست په ژمي کې — او مرکز له موسمونو سره کوچېده.' }, source: 'Encyclopaedia Iranica, “Gardīz i. Geography and History”' },
      { text: { en: 'Iranica calls it “one of the last vestiges in Afghanistan of the once common seasonal migration of administrative authorities”.', fa: 'ایرانیکا آن را «یکی از واپسین بازمانده‌ها در افغانستان از کوچ فصلی زمانی رایج مقامات اداری» می‌خواند.', ps: 'ایرانیکا هغه «په افغانستان کې د اداري چارواکو د پخوا عام موسمي کوچ له وروستیو پاتې شونو څخه یو» بولي.' }, source: 'Encyclopaedia Iranica, “Gardīz i. Geography and History”' },
      { text: { en: 'In 1924 Khost and Gardez were administered apart — Khost in the Southern Great-District, Gardez in the Kabul welayat.', fa: 'در ۱۹۲۴ خوست و گردیز جدا اداره می‌شدند — خوست در ناحیهٔ بزرگ جنوبی، گردیز در ولایت کابل.', ps: 'په ۱۹۲۴ کې خوست او ګردېز جلا اداره کېدل — خوست په سویلي لویه ناحیه کې، ګردېز د کابل په ولایت کې.' }, source: 'Ruttig & Noack, Afghanistan Analysts Network (2024)' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Gardīz i. Geography and History', url: 'https://www.iranicaonline.org/articles/gardiz-i-geography-and-history/' },
      { label: 'Ruttig & Noack — The Khost Rebellion of 1924 (Afghanistan Analysts Network, 2024)', url: 'https://www.afghanistan-analysts.org/en/wp-content/uploads/sites/2/2024/12/Khost-Rebellion-of-1924.pdf' },
    ],
    credits: [
      'Hero photograph: SPC Robert Porter (U.S. Army) — public domain — via Wikimedia Commons.',
      'Section photograph: MAJ Kamil Sztalkoper (U.S. Army) — public domain — via Wikimedia Commons.',
    ],
    related: ['khost-rebellion-1924', 'gardez-fortress', 'paktia-german-years'],
  },

  {
    slug: 'panjshir-1982',
    sections: [
      {
        heading: { en: 'May 1982: the arithmetic', fa: 'می ۱۹۸۲: حساب', ps: 'د ۱۹۸۲ مې: حساب' },
        body: [
          {
            en: 'In May 1982 the Soviet command committed about 12,000 troops to a single valley. The valley — the Panjshir, winding almost 250 kilometres through the Hindu Kush — was the centre of the Jamiat-i-Islami resistance, and the force waiting inside it was not small: a guerrilla main force of over 5,000 combatants, concentrated in the valley, with Soviet reconnaissance counting 95 detachments of up to 3,000 more men across the region.',
            fa: 'در می ۱۹۸۲ فرماندهی شوروی نزدیک ۱۲٬۰۰۰ سرباز را به یک دره گماشت. دره — پنجشیر، که نزدیک ۲۵۰ کیلومتر در هندوکش می‌پیچد — مرکز مقاومت جمعیت اسلامی بود، و نیروی منتظر درونش کوچک نبود: نیروی اصلی چریکی بیش از ۵٬۰۰۰ جنگجو، متمرکز در دره، با شناسایی شوروی که ۹۵ دسته تا ۳٬۰۰۰ مرد دیگر را در سراسر ناحیه می‌شمرد.',
            ps: 'د ۱۹۸۲ په مې کې شوروي قوماندې نږدې ۱۲٬۰۰۰ سرتېري یوې درې ته وګومارل. دره — پنجشېر، چې نږدې ۲۵۰ کیلومتره په هندوکش کې تاوېږي — د جمعیت اسلامي مقاومت مرکز وه، او دننه منتظر ځواک کوچنی نه و: له ۵٬۰۰۰ ډېر جنګیالي اصلي چریکي ځواک، په دره کې متمرکز، د شوروي پلټنې سره چې په ټوله ناحیه کې یې ۹۵ ډلې تر ۳٬۰۰۰ نورو سړیو شمېرلې.',
          },
          {
            en: 'The operation ran across a 60-kilometre front and up to 220 kilometres of depth, and was planned to last thirteen to fifteen days. On paper, two and a half attackers for every defender. The valley’s answer is the rest of the story.',
            fa: 'عملیات در جبهه‌ای ۶۰ کیلومتری و تا ۲۲۰ کیلومتر ژرفا می‌دوید، و برنامه بود که سیزده تا پانزده روز بکشد. بر کاغذ، دو و نیم مهاجم برای هر مدافع. پاسخ دره باقی داستان است.',
            ps: 'عملیات په ۶۰ کیلومتري محاذ او تر ۲۲۰ کیلومترو ژوروالي وځغلېده، او پلان و چې دیارلس تر پنځلس ورځې ونیسي. پر کاغذ، د هر مدافع لپاره دوه نیم برید کوونکي. د درې ځواب د کیسې پاتې دی.',
          },
        ],
        image: {
          src: worldMedia('panjshir-1982/s1.webp'),
          caption: { en: 'Kuchi nomads in the Panjshir valley, May 2011 — the valley at peace, twenty-nine years on.', fa: 'کوچی‌ها در درهٔ پنجشیر، می ۲۰۱۱ — دره در صلح، بیست‌ونه سال بعد.', ps: 'کوچیان د پنجشېر په دره کې، د ۲۰۱۱ مې — دره په سوله کې، نهه ویشت کاله وروسته.' },
          credit: P("MSgt Michael O'Connor (U.S. Air Force)", 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Kuchi_nomads_in_Panjshir_River_Valley.jpg'),
        },
      },
      {
        heading: { en: 'The verdict, from their own staff college', fa: 'داوری، از دانشکدهٔ ستاد خودشان', ps: 'پرېکړه، د دوی له خپل سټاف کالج' },
        body: [
          {
            en: 'This library does not have to characterise the operation, because the other side’s own historians did. The Russian General Staff’s study of the war — The Soviet-Afghan War: How a Superpower Fought and Lost, in the Grau and Gress translation — gives Panjshir 1982 as an example of an offensive whose expenditure of forces “did not always achieve the desired results”.',
            fa: 'این کتابخانه نیازی ندارد عملیات را وصف کند، چون تاریخ‌نگاران سوی دیگر خود کردند. مطالعهٔ ستاد کل روسیه از جنگ — «جنگ شوروی-افغان: چگونه ابرقدرتی جنگید و باخت»، در ترجمهٔ گراو و گرس — پنجشیر ۱۹۸۲ را چون نمونه‌ای از حمله‌ای می‌دهد که خرج نیروهایش «همیشه نتایج دلخواه را به دست نیاورد».',
            ps: 'دا کتابتون اړتیا نه لري عملیات وصف کړي، ځکه د بلې خوا تاریخ لیکونکو پخپله وکړ. د روسي عمومي سټاف د جګړې مطالعه — «شوروي-افغان جګړه: یوه ستر ځواک څنګه وجنګېده او وبایلله»، د ګراو او ګرس په ژباړه کې — پنجشېر ۱۹۸۲ د هغه برید د بېلګې په توګه ورکوي چې د ځواکونو لګښت یې «تل غوښتل شوې پایلې ترلاسه نه کړې».',
          },
          {
            en: 'The same staff study states the economics underneath the operation: the valley’s emerald, ruby and lapis deposits were mined, in the General Staff’s account, to fund arms purchases. (The lapis claim is printed here as theirs — attributed, as this library attributes every claim it cannot verify itself. The emeralds have their own story in these pages.)',
            fa: 'همان مطالعهٔ ستاد اقتصاد زیر عملیات را می‌گوید: کان‌های زمرد، یاقوت و لاجورد دره کنده می‌شدند، در روایت ستاد کل، تا خرید سلاح را تأمین کنند. (ادعای لاجورد اینجا چون از آنان چاپ می‌شود — نسبت‌داده‌شده، چنان‌که این کتابخانه هر ادعایی را که خود نتواند بیازماید نسبت می‌دهد. زمردها داستان خود را در این صفحه‌ها دارند.)',
            ps: 'هماغه سټاف مطالعه د عملیات لاندې اقتصاد وايي: د درې زمرد، یاقوت او لاجورد کانې کېندل کېدل، د عمومي سټاف په روایت کې، چې د وسلو پېرود تمویل کړي. (د لاجورد ادعا دلته د دوی په توګه چاپېږي — منسوب شوې، لکه دا کتابتون هره ادعا چې پخپله یې نه شي ازمېیلای منسوبوي. زمرد خپله کیسه په دې پاڼو کې لري.)',
          },
        ],
      },
      {
        heading: { en: 'What is not printed here', fa: 'آنچه اینجا چاپ نمی‌شود', ps: 'هغه څه چې دلته نه چاپېږي' },
        body: [
          {
            en: 'A note on a number this page refuses: the famous count of “nine Soviet offensives” into the Panjshir rests, in the research behind this library, on Wikipedia alone. The General Staff study verifies the May 1982 operation in staff-college detail; it does not carry the number nine. So the count is not printed — the operation is.',
            fa: 'یادداشتی بر شماری که این صفحه سر باز می‌زند: شمار نام‌آور «نه حملهٔ شوروی» به پنجشیر، در پژوهش پشت این کتابخانه، تنها بر ویکی‌پدیا تکیه دارد. مطالعهٔ ستاد کل عملیات می ۱۹۸۲ را با جزئیات دانشکدهٔ ستاد می‌آزماید؛ شمار نه را ندارد. پس شمار چاپ نمی‌شود — عملیات می‌شود.',
            ps: 'پر هغه شمېر یادښت چې دا پاڼه یې ردوي: د پنجشېر په اړه مشهور «نهه شوروي بریدونه» شمېر، د دې کتابتون شاته څېړنه کې، یوازې پر ویکیپیډیا تکیه لري. د عمومي سټاف مطالعه د ۱۹۸۲ مې عملیات د سټاف کالج په جزئیاتو تاییدوي؛ نهه شمېر نه لري. نو شمېر نه چاپېږي — عملیات چاپېږي.',
          },
          {
            en: 'What remains is the arithmetic that failed: 12,000 men, a 60-kilometre front, a fortnight’s plan — against a valley that had been fortifying its name for a thousand years. When the army that planned the operation writes the history itself, and still calls it a failure of arithmetic, the valley’s story needs no exaggeration.',
            fa: 'آنچه می‌ماند حسابی است که ناکام ماند: ۱۲٬۰۰۰ مرد، جبهه‌ای ۶۰ کیلومتری، برنامه‌ای دو هفته‌ای — در برابر دره‌ای که هزار سال نامش را استوار می‌کرد. وقتی لشکری که عملیات را برنامه کرد خود تاریخ را می‌نویسد، و هنوز آن را ناکامی حساب می‌خواند، داستان دره به اغراق نیاز ندارد.',
            ps: 'هغه څه چې پاتې دي هغه حساب دی چې ناکام شو: ۱۲٬۰۰۰ سړي، ۶۰ کیلومتري محاذ، د دوو اونیو پلان — د هغې درې پر وړاندې چې زر کاله یې خپل نوم ټینګاوه. کله چې هغه پوځ چې عملیات یې پلان کړ پخپله تاریخ لیکي، او لا هغه د حساب ناکامي بولي، د درې کیسه مبالغې ته اړتیا نه لري.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('panjshir-1982/closer.webp'),
      caption: { en: 'Sheep on the valley highway — the road the offensives fought over, in peacetime use.', fa: 'گوسفندان بر شاهراه دره — راهی که حمله‌ها بر سرش جنگیدند، در کار صلح‌آمیز.', ps: 'پسونه د درې پر لویه لار — هغه لار چې بریدونو پرې جګړه وکړه، په سوله‌ییز کار کې.' },
      credit: P("MSgt Michael O'Connor (U.S. Air Force)", 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Sheep_in_Panjshir_Valley.jpg'),
    },
    facts: [
      { text: { en: 'The May 1982 operation committed about 12,000 Soviet troops against a guerrilla main force of over 5,000 in the valley.', fa: 'عملیات می ۱۹۸۲ نزدیک ۱۲٬۰۰۰ سرباز شوروی را در برابر نیروی اصلی چریکی بیش از ۵٬۰۰۰ در دره گماشت.', ps: 'د ۱۹۸۲ مې عملیاتو نږدې ۱۲٬۰۰۰ شوروي سرتېري په دره کې د ۵٬۰۰۰ ډېر اصلي چریکي ځواک پر وړاندې وګومارل.' }, source: 'Grau & Gress (eds.), The Soviet-Afghan War (Russian General Staff study, 2002), pp. 73–76' },
      { text: { en: 'The offensive ran on a 60 km front, up to 220 km deep, planned for 13–15 days.', fa: 'حمله بر جبهه‌ای ۶۰ کیلومتری می‌دوید، تا ۲۲۰ کیلومتر ژرف، برنامه‌شده برای ۱۳–۱۵ روز.', ps: 'برید په ۶۰ کیلومتري محاذ وځغلېده، تر ۲۲۰ کیلومترو ژور، د ۱۳–۱۵ ورځو لپاره پلان شوی.' }, source: 'Grau & Gress (eds.), The Soviet-Afghan War (2002), pp. 73–76' },
      { text: { en: 'The General Staff study itself gives Panjshir 1982 as an offensive whose force expenditure “did not always achieve the desired results”.', fa: 'خود مطالعهٔ ستاد کل پنجشیر ۱۹۸۲ را چون حمله‌ای می‌دهد که خرج نیروی‌اش «همیشه نتایج دلخواه را به دست نیاورد».', ps: 'پخپله د عمومي سټاف مطالعه پنجشېر ۱۹۸۲ د هغه برید په توګه ورکوي چې د ځواک لګښت یې «تل غوښتل شوې پایلې ترلاسه نه کړې».' }, source: 'Grau & Gress (eds.), The Soviet-Afghan War (2002), pp. 73–76' },
    ],
    sources: [
      { label: 'Grau & Gress (eds./trans.) — The Soviet-Afghan War: How a Superpower Fought and Lost (Russian General Staff study, University Press of Kansas, 2002)' },
    ],
    credits: [
      'Hero photograph: Jim Kelly — CC BY 2.0 — via Wikimedia Commons.',
      "Section and closer photographs: MSgt Michael O'Connor (U.S. Air Force) — CC BY 2.0 — via Wikimedia Commons.",
    ],
    related: ['panjshir-province', 'khawak-pass', 'ahmad-shah-massoud'],
  },

  {
    slug: 'uruzgan-split',
    sections: [
      {
        heading: { en: 'Before 2004', fa: 'پیش از ۲۰۰۴', ps: 'له ۲۰۰۴ دمخه' },
        body: [
          {
            en: 'Before 2004, the map of Uruzgan reached much further north. Today’s Daykundi — the Hazara-majority highlands — was the northern half of Uruzgan province: one province, two peoples, two geographies, administered from Tarin Kowt.',
            fa: 'پیش از ۲۰۰۴، نقشهٔ ارزگان بسی شمال‌تر می‌رسید. دایکندی امروز — بلندی‌های هزاره‌نشین — نیمهٔ شمالی ولایت ارزگان بود: یک ولایت، دو مردم، دو جغرافیا، اداره‌شده از ترین‌کوت.',
            ps: 'له ۲۰۰۴ دمخه، د ارزګان نقشه ډېر شمال ته رسېده. د نن دایکندي — هزاره لوړې ځمکې — د ارزګان ولایت شمالي نیمه وه: یو ولایت، دوه ولسونه، دوې جغرافیې، له ترینکوټ څخه اداره کېده.',
          },
          {
            en: 'The Liaison Office’s assessment of the province, built on some 190 interviews, tells the split plainly: Day Kundi was created “a few months prior to the 2004 presidential elections”, by carving the Hazara-majority northern districts out of Uruzgan.',
            fa: 'ارزیابی دفتر رابط از ولایت، ساخته بر نزدیک ۱۹۰ مصاحبه، تقسیم را روشن می‌گوید: دایکندی «چند ماه پیش از انتخابات ریاست‌جمهوری ۲۰۰۴» ساخته شد، با بریدن ولسوالی‌های شمالی هزاره‌نشین از ارزگان.',
            ps: 'د اړیکو دفتر د ولایت ارزونه، پر نږدې ۱۹۰ مرکو جوړه شوې، وېش په روښانه توګه وايي: دایکندي «د ۲۰۰۴ له ولسمشریزو ټاکنو څو میاشتې دمخه» جوړه شوه، د ارزګان د هزاره شمالي ولسوالیو په پرې کولو.',
          },
        ],
      },
      {
        heading: { en: 'What remained', fa: 'آنچه ماند', ps: 'هغه څه چې پاتې شول' },
        body: [
          {
            en: 'What remained was an overwhelmingly Pashtun Uruzgan. The TLO records where the Hazara presence survived the line: sizeable minorities in Gizab and Khas Uruzgan districts, and an estimated Hazara share of about 8 percent of the provincial population.',
            fa: 'آنچه ماند ارزگانی بیشتر پشتون بود. TLO ثبت می‌کند حضور هزاره کجا از خط جان برد: اقلیت‌های بزرگ در ولسوالی‌های گیزاب و خاص ارزگان، و سهم برآوردی هزاره نزدیک ۸ درصد جمعیت ولایت.',
            ps: 'هغه څه چې پاتې شول ډېر پښتون ارزګان و. TLO ثبت کوي چې هزاره شتون له کرښې چېرته ژوندی پاتې شو: په ګیزاب او خاص ارزګان ولسوالیو کې لویې لږکۍ، او د ولایت د وګړو نږدې ۸ سلنه اټکل شوې هزاره برخه.',
          },
          {
            en: 'The older history beneath the line is handled here exactly as the TLO handles it — attributed: the assessment records earlier Hazara expulsion waves under Ahmad Shah Durrani in the late 18th century and Amir Abdur Rahman in the late 19th. The 2004 line was drawn over older lines, and this page names them as the source names them.',
            fa: 'تاریخ کهن‌تر زیر خط اینجا دقیقاً چنان گرفته می‌شود که TLO می‌گیرد — نسبت‌داده: ارزیابی موج‌های پیشین اخراج هزاره را زیر احمد شاه درانی در اواخر قرن هجدهم و امیر عبدالرحمن در اواخر قرن نوزدهم ثبت می‌کند. خط ۲۰۰۴ بر خط‌های کهن‌تر کشیده شد، و این صفحه آنان را چنان نام می‌برد که منبع می‌برد.',
            ps: 'د کرښې لاندې زوړ تاریخ دلته کره لکه TLO یې چې اخلي اخیستل کېږي — منسوب: ارزونه د احمد شاه دراني په وخت کې د اتلسمې پېړۍ په وروستیو او امیر عبدالرحمن په وخت کې د نولسمې پېړۍ په وروستیو کې د هزاره شړلو پخواني څپې ثبت کوي. د ۲۰۰۴ کرښه پر زړو کرښو راښکل شوه، او دا پاڼه هغه لکه سرچینه یې چې نوموي نوموي.',
          },
        ],
      },
      {
        heading: { en: 'One line, two provinces', fa: 'یک خط، دو ولایت', ps: 'یوه کرښه، دوه ولایتونه' },
        body: [
          {
            en: 'Daykundi’s own story — its first woman mayor, its almond valleys — stands in this library under its own province. This page is the other half of that birthday: the province that was split, and the district, Gizab, that would be handed back within the decade, in the neighbouring story.',
            fa: 'داستان خود دایکندی — نخستین شاروال زن‌اش، دره‌های بادام‌اش — در این کتابخانه زیر ولایت خودش ایستاده است. این صفحه نیمهٔ دیگر آن زادروز است: ولایتی که تقسیم شد، و ولسوالی‌ای، گیزاب، که در همان دهه بازگردانده می‌شد، در داستان همسایه.',
            ps: 'د دایکندي خپله کیسه — لومړۍ ښځینه ښارواله یې، د بادامو درې یې — په دې کتابتون کې د خپل ولایت لاندې ولاړه ده. دا پاڼه د هغه زېږون ورځې بله نیمه ده: هغه ولایت چې ووېشل شو، او هغه ولسوالي، ګیزاب، چې په هماغه لسیزه کې به بېرته ورکړل شي، په ګاونډۍ کیسه کې.',
          },
          {
            en: 'One administrative line on a map, drawn a few months before an election — and two different provinces ever since.',
            fa: 'یک خط اداری بر نقشه، کشیده چند ماه پیش از انتخاباتی — و دو ولایت متفاوت از آن پس.',
            ps: 'پر نقشه یوه اداري کرښه، له ټاکنو څو میاشتې دمخه راښکل شوې — او له هغه راهیسې دوه بېل ولایتونه.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Daykundi was created “a few months prior to the 2004 presidential elections” from Uruzgan’s Hazara-majority northern districts (TLO).', fa: 'دایکندی «چند ماه پیش از انتخابات ریاست‌جمهوری ۲۰۰۴» از ولسوالی‌های شمالی هزاره‌نشین ارزگان ساخته شد (TLO).', ps: 'دایکندي «د ۲۰۰۴ له ولسمشریزو ټاکنو څو میاشتې دمخه» د ارزګان له هزاره شمالي ولسوالیو جوړه شوه (TLO).' }, source: 'The Liaison Office (TLO), Uruzgan assessment (2009)' },
      { text: { en: 'After the split, sizeable Hazara minorities remained in Gizab and Khas Uruzgan; TLO estimates Hazara at about 8% of Uruzgan.', fa: 'پس از تقسیم، اقلیت‌های بزرگ هزاره در گیزاب و خاص ارزگان ماندند؛ TLO هزاره را نزدیک ۸٪ ارزگان برآورد می‌کند.', ps: 'له وېش وروسته، لویې هزاره لږکۍ په ګیزاب او خاص ارزګان کې پاتې شوې؛ TLO هزاره د ارزګان نږدې ۸٪ اټکل کوي.' }, source: 'The Liaison Office (TLO), Uruzgan assessment (2009)' },
    ],
    sources: [
      { label: 'The Liaison Office (TLO) — Three Years Later: Uruzgan Province 2006–2009 (2009)', url: 'https://app.1848.nl/static/pdf/fd/83/fd83e01d4d25692ce10b1582b772dc88d5e7c985.pdf' },
    ],
    credits: [
      'Hero photograph: Petty Officer 2nd Class Jacob Dillon (U.S. Navy) — public domain — via Wikimedia Commons.',
    ],
    related: ['gizab-district', 'daikundi-province-split', 'deh-rawood-rivers'],
  },
  {
    slug: 'kajaki-third-turbine',
    sections: [
      {
        heading: { en: '1953, 1975 — and a third chair empty', fa: '۱۹۵۳، ۱۹۷۵ — و صندلی سومی خالی', ps: '۱۹۵۳، ۱۹۷۵ — او درېیمه څوکۍ تشه' },
        body: [
          {
            en: 'Kajaki Dam was originally constructed in 1953, on the Helmand river in the north of the province. Its powerhouse was built for three turbines; the first two were commissioned in 1975, and rehabilitated by USAID in 2005 and 2009. The third slot — Unit 2, in the engineers’ numbering — waited.',
            fa: 'بند کجکی نخست در ۱۹۵۳ ساخته شد، بر رود هلمند در شمال ولایت. نیروگاه‌اش برای سه توربین ساخته شد؛ دو نخست در ۱۹۷۵ به کار افتادند، و از سوی USAID در ۲۰۰۵ و ۲۰۰۹ بازسازی شدند. جای سوم — یونیت ۲، در شماره‌گذاری مهندسان — منتظر ماند.',
            ps: 'د کجکي بند لومړی په ۱۹۵۳ کې جوړ شو، د ولایت په شمال کې د هلمند پر سیند. برېښنا کور یې د درېو توربینونو لپاره جوړ شو؛ لومړي دوه په ۱۹۷۵ کې چالان شول، او د USAID له خوا په ۲۰۰۵ او ۲۰۰۹ کې بیا جوړ شول. درېیم ځای — یونټ ۲، د انجینرانو په شمېرنه کې — منتظر پاتې شو.',
          },
          {
            en: 'The dam’s basics — the reservoir, the irrigation, the Helmand Valley Authority years — stand elsewhere in this library. This story is only the third turbine: the machine that took a battle, an airlift and eight years to switch on.',
            fa: 'بنیادهای بند — مخزن، آبیاری، سال‌های ادارهٔ درهٔ هلمند — جای دیگر این کتابخانه ایستاده‌اند. این داستان تنها توربین سوم است: ماشینی که جنگی، هوابردی و هشت سال خواست تا روشن شود.',
            ps: 'د بند بنسټونه — زېرمه، اوبه، د هلمند درې ادارې کلونه — د دې کتابتون بل ځای ولاړ دي. دا کیسه یوازې درېیم توربین دی: هغه ماشین چې جګړه، هوایي لېږد او اته کاله یې وغوښتل چې چالان شي.',
          },
        ],
        image: {
          src: worldMedia('kajaki-third-turbine/s1.webp'),
          caption: { en: 'The Kajaki reservoir — the water the third turbine waited to work with.', fa: 'مخزن کجکی — آبی که توربین سوم منتظر ماند با آن کار کند.', ps: 'د کجکي زېرمه — هغه اوبه چې درېیم توربین منتظر و ورسره کار وکړي.' },
          credit: P('U.S. Army Corps of Engineers', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Kajaki_Reservoir_in_Afghanistan.jpg'),
        },
      },
      {
        heading: { en: '2008: delivered by battle', fa: '۲۰۰۸: رسانده با جنگ', ps: '۲۰۰۸: په جګړه رسول شوی' },
        body: [
          {
            en: 'In 2008 the parts for the third turbine finally travelled. The U.S. Special Inspector General for Afghanistan Reconstruction (SIGAR) tells it without decoration: British, U.S., Afghan and other troops escorted the convoy up to Kajaki, “fighting their way up into the hills, suffering deaths and wounds”.',
            fa: 'در ۲۰۰۸ قطعات توربین سوم سرانجام سفر کردند. بازرس ویژهٔ ایالات متحده برای بازسازی افغانستان (SIGAR) بی‌آرایش می‌گویدش: سربازان بریتانیایی، آمریکایی، افغان و دیگران کاروان را تا کجکی همراهی کردند، «جنگ‌کنان راه‌شان را به تپه‌ها گشودند، با کشته و زخمی».',
            ps: 'په ۲۰۰۸ کې د درېیم توربین برخې په پای کې سفر وکړ. د افغانستان بیا رغونې لپاره د متحده ایالاتو ځانګړی څارونکی (SIGAR) هغه بې سینګار وايي: برتانوي، امریکایي، افغان او نورو سرتېرو کاروان تر کجکي بدرګه کړ، «په جګړه یې غونډیو ته لار پرانیسته، په مرګ او ټپي کېدو سره».',
          },
          {
            en: 'And then — nothing. The parts sat, in SIGAR’s phrase, “unassembled and uninstalled, languishing in crates and under tarps”, for eight years. The road to Kajaki, Route 611, the only road from Kandahar, closed in December 2014 and stayed closed.',
            fa: 'و سپس — هیچ. قطعات نشستند، به گفتهٔ SIGAR، «سرهم‌نشده و نصب‌نشده، پژمرده در صندوق‌ها و زیر برزنت‌ها»، هشت سال. راه کجکی، راه ۶۱۱، تنها راه از قندهار، در دسمبر ۲۰۱۴ بسته شد و بسته ماند.',
            ps: 'او بیا — هېڅ. برخې کېناستې، د SIGAR په وینا، «نه راټولې شوې او نه لګول شوې، په صندوقونو او تر ترپالونو لاندې پژمرده»، اته کاله. د کجکي لار، ۶۱۱ لار، له کندهار څخه یوازې لار، د ۲۰۱۴ په ډسمبر کې بنده شوه او بنده پاتې شوه.',
          },
        ],
      },
      {
        heading: { en: '2016: the world’s biggest helicopter', fa: '۲۰۱۶: بزرگ‌ترین هلیکوپتر جهان', ps: '۲۰۱۶: د نړۍ تر ټولو لوی هلیکوپټر' },
        body: [
          {
            en: 'With the road closed, the sky took over. In March 2016 the contractor Tetra Tech helicoptered all equipment and material from Kandahar to Kajaki; USAID at one point rented “the world’s biggest helicopter”, an Mi-26, to airlift supplies. The turbine was assembled in a war zone, by air, piece by piece.',
            fa: 'با راه بسته، آسمان گرفت. در مارچ ۲۰۱۶ پیمانکار تترا تک همهٔ تجهیزات و مواد را از قندهار به کجکی هلیکوپتر کرد؛ USAID در نقطه‌ای «بزرگ‌ترین هلیکوپتر جهان»، یک Mi-26، را کرایه کرد تا تدارکات را هوابرد کند. توربین در ناحیهٔ جنگی، با هوا، قطعه به قطعه سرهم شد.',
            ps: 'په بنده لار سره، اسمان واخیست. د ۲۰۱۶ په مارچ کې قراردادي ټیټرا ټېک ټول تجهیزات او مواد له کندهار څخه کجکي ته په هلیکوپټر یووړل؛ USAID په یوه ټکي کې «د نړۍ تر ټولو لوی هلیکوپټر»، یو Mi-26، په کرایه واخیست چې توکي په هوا یوسي. توربین په جګړه سیمه کې، په هوا، ټوټه په ټوټه راټول شو.',
          },
          {
            en: 'On 1 October 2016, Unit 2 was commissioned: 18.8 megawatts, bringing the powerhouse to a maximum of 51.5 MW. Those are SIGAR’s commissioning figures, and they are the ones this page prints — a larger “151 MW” figure in circulation was a planned expansion, never installed capacity, and it is not printed here.',
            fa: 'در ۱ اکتبر ۲۰۱۶، یونیت ۲ به کار افتاد: ۱۸٫۸ مگاوات، که نیروگاه را به بیشینهٔ ۵۱٫۵ مگاوات رساند. اینان ارقام به‌کارافتادن SIGAR‌اند، و همانان‌اند که این صفحه چاپ می‌کند — رقم بزرگ‌تر «۱۵۱ مگاوات» در چرخش توسعه‌ای برنامه‌ریزی‌شده بود، هرگز ظرفیت نصب‌شده نه، و اینجا چاپ نمی‌شود.',
            ps: 'د ۲۰۱۶ د اکتوبر په ۱، یونټ ۲ چالان شو: ۱۸٫۸ مېګاواټه، چې برېښنا کور یې ۵۱٫۵ مېګاواټو لوړې کچې ته ورساوه. دا د SIGAR د چالانولو شمېرې دي، او همدا دي چې دا پاڼه یې چاپوي — په ګرځېدو کې لویه «۱۵۱ مېګاواټه» شمېره پلان شوې پراختیا وه، هېڅکله لګول شوې کچه نه، او دلته نه چاپېږي.',
          },
        ],
      },
    ],
    closer: {
      src: worldMedia('kajaki-third-turbine/closer.webp'),
      caption: { en: 'Kajaki Dam in 2013 — while the third turbine still waited in its crates.', fa: 'بند کجکی در ۲۰۱۳ — وقتی توربین سوم هنوز در صندوق‌هایش منتظر بود.', ps: 'د کجکي بند په ۲۰۱۳ کې — کله چې درېیم توربین لا په خپلو صندوقونو کې منتظر و.' },
      credit: P('aka4ajax', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Kajaki_Dam_-_panoramio_(1).jpg'),
    },
    facts: [
      { text: { en: 'Kajaki was built in 1953; its first two turbines were commissioned in 1975 and rehabilitated in 2005 and 2009 (SIGAR).', fa: 'کجکی در ۱۹۵۳ ساخته شد؛ دو توربین نخست‌اش در ۱۹۷۵ به کار افتادند و در ۲۰۰۵ و ۲۰۰۹ بازسازی شدند (SIGAR).', ps: 'کجکي په ۱۹۵۳ کې جوړ شو؛ لومړي دوه توربینونه یې په ۱۹۷۵ کې چالان شول او په ۲۰۰۵ او ۲۰۰۹ کې بیا جوړ شول (SIGAR).' }, source: 'SIGAR Quarterly Report, 30 July 2016' },
      { text: { en: 'The 2008 convoy “fought their way up into the hills, suffering deaths and wounds”; the parts then lay in crates for eight years (SIGAR).', fa: 'کاروان ۲۰۰۸ «جنگ‌کنان راه‌شان را به تپه‌ها گشودند، با کشته و زخمی»؛ قطعات سپس هشت سال در صندوق‌ها ماندند (SIGAR).', ps: 'د ۲۰۰۸ کاروان «په جګړه یې غونډیو ته لار پرانیسته، په مرګ او ټپي کېدو سره»؛ برخې بیا اته کاله په صندوقونو کې پاتې شوې (SIGAR).' }, source: 'SIGAR Quarterly Report, 30 July 2016' },
      { text: { en: 'Unit 2 (18.8 MW) was commissioned on 1 October 2016; the powerhouse maximum is 51.5 MW (SIGAR, 30 Oct 2016).', fa: 'یونیت ۲ (۱۸٫۸ مگاوات) در ۱ اکتبر ۲۰۱۶ به کار افتاد؛ بیشینهٔ نیروگاه ۵۱٫۵ مگاوات است (SIGAR، ۳۰ اکتبر ۲۰۱۶).', ps: 'یونټ ۲ (۱۸٫۸ مېګاواټه) د ۲۰۱۶ د اکتوبر په ۱ چالان شو؛ د برېښنا کور لوړه کچه ۵۱٫۵ مېګاواټه ده (SIGAR، د ۲۰۱۶ اکتوبر ۳۰).' }, source: 'SIGAR Quarterly Report, 30 October 2016' },
    ],
    sources: [
      { label: 'SIGAR — Quarterly Report to Congress, 30 July 2016', url: 'https://webarchive.library.unt.edu/web/20161019104604mp_/https://sigar.mil/pdf/quarterlyreports/2016-07-30qr-intro-section1.pdf' },
      { label: 'SIGAR — Quarterly Report to Congress, 30 October 2016' },
    ],
    credits: [
      'Hero photograph: Mark Ray (U.S. Army Corps of Engineers) — public domain — via Wikimedia Commons.',
      'Section photograph: U.S. Army Corps of Engineers — public domain — via Wikimedia Commons.',
      'Closer photograph: aka4ajax — CC BY 3.0 — via Wikimedia Commons.',
    ],
    related: ['haetumant-river', 'peace-march', 'deh-rawood-rivers'],
  },
  {
    slug: 'peace-march',
    sections: [
      {
        heading: { en: 'A bombing, then sit-ins', fa: 'بمب‌گذاری‌ای، سپس تحصن‌ها', ps: 'یو بمباري، بیا ناستې' },
        body: [
          {
            en: 'In March 2018 a suicide bombing struck outside a stadium in Lashkar Gah, during a wrestling match. The answer that followed was not another armed movement: it was a sit-in. Protesters camped in the south’s cities demanding peace — and then, eight of them decided to walk.',
            fa: 'در مارچ ۲۰۱۸ بمب‌گذاری انتحاری بیرون ورزشگاهی در لشکرگاه زد، در جریان مسابقهٔ کشتی. پاسخی که پس آمد جنبش مسلح دیگری نبود: تحصنی بود. معترضان در شهرهای جنوب برای صلح چادر زدند — و سپس، هشت از آنان تصمیم گرفتند راه بروند.',
            ps: 'د ۲۰۱۸ په مارچ کې یو ځانمرګي برید په لښکرګاه کې د یوه لوبغالي بهر ووهلو، د غېږنیونې لوبې په جریان کې. هغه ځواب چې پسې راغی بل وسله وال غورځنګ نه و: هغه ناسته وه. لاریون کوونکو د سولې لپاره د سوېل په ښارونو کې خیمې ووهلې — او بیا، اتو یې پرېکړه وکړه چې وګرځي.',
          },
          {
            en: 'The People’s Peace Movement set out from Lashkar Gah on foot for Kabul — through Kandahar, Zabul, Ghazni and Wardak, the provinces of this very shelf of the library, on the highway the armies use.',
            fa: 'جنبش صلح مردم از لشکرگاه پیاده به سوی کابل راه افتاد — از قندهار، زابل، غزنی و وردک، ولایت‌های همین قفسهٔ کتابخانه، بر شاهراهی که لشکرها به کار می‌برند.',
            ps: 'د خلکو سولې غورځنګ له لښکرګاه څخه په پښو کابل ته روان شو — د کندهار، زابل، غزني او وردګو له لارې، د دې کتابتون د همدې المارۍ ولایتونه، پر هغه لویه لار چې پوځونه یې کاروي.',
          },
        ],
      },
      {
        heading: { en: '38 days, 700 kilometres', fa: '۳۸ روز، ۷۰۰ کیلومتر', ps: '۳۸ ورځې، ۷۰۰ کیلومتره' },
        body: [
          {
            en: 'They walked for 38 days and some 700 kilometres, in TOLOnews’s account of the march. Eight became about a hundred by Kabul: people aged 17 to 65 — students, athletes, farmers — led by Mohammad Iqbal Khyber. Villages fed them; towns turned out; the march grew by being seen.',
            fa: 'آنان ۳۸ روز و نزدیک ۷۰۰ کیلومتر راه رفتند، در گزارش تولونیوز از راه‌پیمایی. هشت تا کابل نزدیک صد شدند: مردمی ۱۷ تا ۶۵ ساله — دانشجویان، ورزشکاران، کشاورزان — به رهبری محمد اقبال خیبر. روستاها سیرشان کردند؛ شهرها بیرون آمدند؛ راه‌پیمایی با دیده‌شدن رشد کرد.',
            ps: 'هغوی ۳۸ ورځې او نږدې ۷۰۰ کیلومتره وګرځېدل، د ټولو نیوز د لاریون په راپور کې. اته تر کابل نږدې سل شول: د ۱۷ تر ۶۵ کلونو خلک — زده کوونکي، لوبغاړي، بزګران — د محمد اقبال خیبر په مشرۍ. کلیو هغه مړه کړل؛ ښارونه راووتل؛ لاریون په لیدل کېدو وده وکړه.',
          },
          {
            en: 'The United Nations Secretary-General’s report fixes the arrival: the marchers reached Kabul on 18 June 2018. There they sat in at the embassies of Iran, Pakistan, Russia, the United Kingdom and the United States, and at a UNAMA compound — taking the demand, on foot, to every door that had a flag.',
            fa: 'گزارش دبیرکل سازمان ملل رسیدن را تثبیت می‌کند: راه‌پیمایان در ۱۸ جون ۲۰۱۸ به کابل رسیدند. آنجا در سفارت‌های ایران، پاکستان، روسیه، بریتانیا و ایالات متحده تحصن کردند، و در محوطهٔ یوناما — خواسته را، پیاده، به هر دری بردند که بیرقی داشت.',
            ps: 'د ملګرو ملتونو د سرمنشي راپور رسېدنه ټینګوي: لاریون کوونکي د ۲۰۱۸ د جون په ۱۸ کابل ته ورسېدل. هلته هغوی د ایران، پاکستان، روسیې، بریتانیا او متحده ایالاتو په سفارتونو کې، او د یوناما په انګړ کې کېناستل — غوښتنه یې، په پښو، هرې دروازې ته یووړه چې بیرغ یې درلود.',
          },
        ],
      },
      {
        heading: { en: 'And then, Balkh', fa: 'و سپس، بلخ', ps: 'او بیا، بلخ' },
        body: [
          {
            en: 'Kabul was not the end: the UN report records that the movement then marched on to Balkh Province — north, across the Hindu Kush, still on foot. A peace movement whose method was walking had, by then, walked the length of the country’s two great roads.',
            fa: 'کابل پایان نبود: گزارش ملل متحد ثبت می‌کند که جنبش سپس به ولایت بلخ راه رفت — شمال، از هندوکش، هنوز پیاده. جنبش صلحی که روش‌اش راه‌رفتن بود، تا آن هنگام، درازای دو راه بزرگ کشور را پیموده بود.',
            ps: 'کابل پای نه و: د ملګرو ملتونو راپور ثبت کوي چې غورځنګ بیا بلخ ولایت ته لاړ — شمال، له هندوکش، لا په پښو. هغه سوله غورځنګ چې طریقه یې ګرځېدل وه، تر هغه وخته، د هېواد د دوو لویو لارو اوږدوالی وهلی و.',
          },
          {
            en: 'This library holds no photograph of the march itself — none is freely licensed — and prints Lashkar Gah’s streets, where it began, with the caption saying so. The marchers’ own record is the road: 700 kilometres of it, walked in 38 days, by people whose only weapon was arriving.',
            fa: 'این کتابخانه هیچ عکس خود راه‌پیمایی را ندارد — هیچ‌یک آزادانه مجوز ندارد — و خیابان‌های لشکرگاه را چاپ می‌کند، آنجا که آغاز شد، با شرحی که چنین می‌گوید. ثبت خود راه‌پیمایان راه است: ۷۰۰ کیلومتر از آن، پیموده در ۳۸ روز، از سوی مردمی که تنها سلاح‌شان رسیدن بود.',
            ps: 'دا کتابتون پخپله د لاریون هېڅ عکس نه لري — هېڅ یو ازاد جواز نه لري — او د لښکرګاه سړکونه چاپوي، هلته چې پیل شو، په هغه شرح سره چې داسې وايي. د لاریون کوونکو خپل ثبت لار ده: ۷۰۰ کیلومتره یې، په ۳۸ ورځو کې وهل شوې، د هغو خلکو له خوا چې یوازې وسله یې رسېدل وه.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'The People’s Peace Movement marched from Lashkar Gah through Kandahar, Zabul, Ghazni and Wardak, reaching Kabul on 18 June 2018 (UN SG report).', fa: 'جنبش صلح مردم از لشکرگاه از قندهار، زابل، غزنی و وردک راه رفت، و در ۱۸ جون ۲۰۱۸ به کابل رسید (گزارش دبیرکل ملل متحد).', ps: 'د خلکو سولې غورځنګ له لښکرګاه څخه د کندهار، زابل، غزني او وردګو له لارې لاړ، او د ۲۰۱۸ د جون په ۱۸ کابل ته ورسېده (د ملګرو ملتونو د سرمنشي راپور).' }, source: 'UN Secretary-General report A/73/374–S/2018/824, para 15' },
      { text: { en: 'Eight set out; the march walked ~700 km in 38 days and grew to about 100 people, aged 17–65, led by Mohammad Iqbal Khyber (TOLOnews).', fa: 'هشت راه افتادند؛ راه‌پیمایی نزدیک ۷۰۰ کیلومتر را در ۳۸ روز پیمود و به نزدیک ۱۰۰ تن رشد کرد، ۱۷–۶۵ ساله، به رهبری محمد اقبال خیبر (تولونیوز).', ps: 'اته روان شول؛ لاریون نږدې ۷۰۰ کیلومتره په ۳۸ ورځو کې ووهل او نږدې ۱۰۰ کسانو ته وده وکړه، ۱۷–۶۵ کلن، د محمد اقبال خیبر په مشرۍ (ټولو نیوز).' }, source: 'TOLOnews, 8 July 2018' },
      { text: { en: 'In Kabul the marchers sat in at five embassies and a UNAMA compound, then marched on to Balkh (UN SG report).', fa: 'در کابل راه‌پیمایان در پنج سفارت و محوطهٔ یوناما تحصن کردند، سپس به بلخ راه رفتند (گزارش دبیرکل ملل متحد).', ps: 'په کابل کې لاریون کوونکي په پنځو سفارتونو او د یوناما په انګړ کې کېناستل، بیا بلخ ته لاړل (د ملګرو ملتونو د سرمنشي راپور).' }, source: 'UN Secretary-General report A/73/374–S/2018/824, para 15' },
    ],
    sources: [
      { label: 'UN Secretary-General — Report A/73/374–S/2018/824 (10 Sept 2018), para 15', url: 'https://digitallibrary.un.org/record/1640689/files/A_73_374%26S_2018_824-EN.pdf' },
      { label: 'TOLOnews — Peace activists visit Taliban-controlled areas (8 July 2018)', url: 'http://www.tolonews.com/afghanistan/peace-activists-visit-taliban-controlled-areas' },
    ],
    credits: [
      'Hero photograph: Abdul Wali — public domain — via Wikimedia Commons (Lashkar Gah, the march’s starting city; no freely licensed photograph of the march exists).',
    ],
    related: ['kajaki-third-turbine', 'haetumant-river', 'kuchi-route-zabul'],
  },
  {
    slug: 'charkh-avesta',
    sections: [
      {
        heading: { en: 'Sixteen good lands', fa: 'شانزده سرزمین نیک', ps: 'شپاړس ښې ځمکې' },
        body: [
          {
            en: 'The Videvdād’s first chapter lists sixteen good lands created by Ahura Mazda, each with its counter-creation of affliction. The Helmand’s Haetumant is number eleven — its story stands in this library’s Helmand shelf. Number thirteen is Čaxra.',
            fa: 'فصل نخست ویدوداد شانزده سرزمین نیک آفریدهٔ اهورامزدا را فهرست می‌کند، هر یک با ضدآفرینش آفت‌اش. هئتومنت هلمند شمارهٔ یازدهم است — داستانش در قفسهٔ هلمند این کتابخانه ایستاده است. شمارهٔ سیزدهم چخره است.',
            ps: 'د ویدېوداد لومړی څپرکی د اهورا مزدا شپاړس جوړې شوې ښې ځمکې لېست کوي، هره یوه د خپلې بلاوو په ضد جوړونې سره. د هلمند هئتومنت یوولسمه ده — کیسه یې د دې کتابتون د هلمند په المارۍ کې ولاړه ده. دیارلسمه چخره ده.',
          },
          {
            en: 'The Encyclopaedia Iranica’s Avestan Geography, by Gherardo Gnoli, identifies Čaxra with Čarx — Charkh, in the valley of Logar, between Ghazni and Kabul. A small valley town, named in one of the oldest sacred geographies of the Iranian world.',
            fa: '«جغرافیای اوستایی» دایرةالمعارف ایرانیکا، از گراردو گنولی، چخره را با چرخ یکی می‌داند — چرخ، در درهٔ لوگر، میان غزنی و کابل. شهری کوچک دره‌ای، نام‌برده در یکی از کهن‌ترین جغرافیاهای مقدس جهان ایرانی.',
            ps: 'د ایرانیکا «اوستایي جغرافیه»، د ګراردو ګنولي له خوا، چخره له چرخ سره یوه بولي — چرخ، د لوګر په دره کې، د غزني او کابل ترمنځ. یو کوچنی دره ښار، د ایراني نړۍ په یوه تر ټولو زړه سپېڅلې جغرافیه کې نومول شوی.',
          },
        ],
      },
      {
        heading: { en: 'Named, not founded', fa: 'نام‌برده، نه بنیادشده', ps: 'نومول شوی، نه بنسټ شوی' },
        body: [
          {
            en: 'The scholarly frame matters, and this page keeps it: Gnoli dates the list’s composition likely to the 9th–7th centuries BC, and scholars disagree about the dating. The honest claim is “named in an ancient list” — not a foundation date for Charkh, and this page claims no more.',
            fa: 'قاب دانشمندانه اهمیت دارد، و این صفحه نگهش می‌دارد: گنولی ترکیب فهرست را احتمالاً به قرن‌های نهم–هفتم پیش از میلاد تاریخ می‌دهد، و دانشمندان دربارهٔ تاریخ‌گذاری اختلاف دارند. ادعای صادقانه «نام‌برده در فهرستی کهن» است — نه تاریخ بنیادی برای چرخ، و این صفحه بیش ادعا نمی‌کند.',
            ps: 'علمي چوکاټ مهم دی، او دا پاڼه یې ساتي: ګنولي د لېست جوړونه کېدای شي نهمې–اوومې مخزېږد پېړیو ته نېټه ورکوي، او پوهان د نېټې په اړه اختلاف لري. رښتینې ادعا «په یوه زاړه لېست کې نومول شوی» ده — د چرخ لپاره د بنسټ نېټه نه، او دا پاڼه ډېره ادعا نه کوي.',
          },
          {
            en: 'Even so, the naming is a fact of a rare kind: a written list, older than most empires, in which a Logar valley town already has its name. Charkh was a place worth listing before it was anything else we know of.',
            fa: 'با این همه، نام‌بردن واقعیتی از گونه‌ای کمیاب است: فهرستی مکتوب، کهن‌تر از بیشتر امپراتوری‌ها، که در آن شهری از درهٔ لوگر پیش‌تر نامش را دارد. چرخ جایی بود شایستهٔ فهرست‌شدن پیش از هر دیگر که از آن می‌دانیم.',
            ps: 'سره له دې، نومول د نادر ډول حقیقت دی: یو لیکل شوی لېست، له ډېرو امپراتوریو زوړ، چې پکې د لوګر درې ښار دمخه خپل نوم لري. چرخ هغه ځای و چې د لېست کېدو وړ و مخکې له هر بل څه چې ترې پوهېږو.',
          },
        ],
      },
      {
        heading: { en: 'Logar’s second antiquity', fa: 'دومین کهنگی لوگر', ps: 'د لوګر دوهم لرغونوالی' },
        body: [
          {
            en: 'Logar’s fame in this library is Buddhist — Mes Aynak’s monasteries above their copper mountain. Charkh gives the province a second, older antiquity: the valley was written into the Avestan world as well, a thousand years and more before the monks.',
            fa: 'شهرت لوگر در این کتابخانه بودایی است — صومعه‌های مس عینک بر کوه مس‌شان. چرخ به ولایت کهنگی دومی کهن‌تر می‌دهد: دره در جهان اوستایی نیز نوشته شد، هزار سال و بیش پیش از راهبان.',
            ps: 'د لوګر شهرت په دې کتابتون کې بودایي دی — د مس عینک خانقاهونه د مس غر پر سر. چرخ ولایت ته دوهم، زوړ لرغونوالی ورکوي: دره په اوستایي نړۍ کې هم ولیکل شوه، زر کاله او ډېر د راهبانو دمخه.',
          },
          {
            en: 'The painting on this page is the valley in May 1880 — an officer’s watercolour of the road to Kabul, the pass, the camp at Hisarak. Charkh lies in that same valley: land number thirteen, still farmed, still named.',
            fa: 'نقاشی این صفحه دره در می ۱۸۸۰ است — آبرنگ افسری از راه کابل، گذرگاه، اردوگاه حصارک. چرخ در همان دره خفته است: سرزمین شمارهٔ سیزده، هنوز کشت‌شده، هنوز نام‌دار.',
            ps: 'د دې پاڼې انځور په ۱۸۸۰ مې کې دره ده — د یوه افسر د اوبو رنګ انځور د کابل لار، کوتل، په حصارک کې کمپ. چرخ په هماغه دره کې پروت دی: دیارلسمه ځمکه، لا کرل شوې، لا نومول شوې.',
          },
        ],
      },
    ],
    facts: [
      { text: { en: 'Čaxra, land #13 of the Videvdād’s sixteen, is identified by Gnoli with Čarx — Charkh, in the Logar valley between Ghazni and Kabul.', fa: 'چخره، سرزمین شمارهٔ ۱۳ از شانزده ویدوداد، از سوی گنولی با چرخ یکی دانسته می‌شود — چرخ، در درهٔ لوگر میان غزنی و کابل.', ps: 'چخره، د ویدېوداد له شپاړسو ۱۳ ځمکه، د ګنولي له خوا له چرخ سره یوه بلل کېږي — چرخ، د غزني او کابل ترمنځ د لوګر په دره کې.' }, source: 'Encyclopaedia Iranica, “Avestan Geography” (Gnoli)' },
      { text: { en: 'Gnoli dates the list’s composition likely to the 9th–7th c. BC, with scholarly disagreement noted — printed here as a debate, not a date.', fa: 'گنولی ترکیب فهرست را احتمالاً به قرن‌های نهم–هفتم پیش از میلاد تاریخ می‌دهد، با اختلاف دانشمندان یادشده — اینجا چون بحث چاپ‌شده، نه تاریخ.', ps: 'ګنولي د لېست جوړونه کېدای شي نهمې–اوومې مخزېږد پېړیو ته نېټه ورکوي، د پوهانو په یاد شوي اختلاف سره — دلته د بحث په توګه چاپ شوی، نه نېټه.' }, source: 'Encyclopaedia Iranica, “Avestan Geography” (Gnoli)' },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — Avestan Geography (Gnoli)', url: 'https://www.iranicaonline.org/articles/avestan-geography/' },
    ],
    credits: [
      'Hero image: John Frederick Irwin — public domain — via Wikimedia Commons (watercolour of the Logar valley, May 1880).',
    ],
    related: ['haetumant-river', 'kafir-kot', 'logar-river'],
  },

  {
    slug: 'guzgan-farighunids',
    sections: [
      {
        heading: { en: 'The region behind three provinces', fa: 'ناحیهٔ پشت سه ولایت', ps: 'د درېیو ولایتونو تر شا سیمه' },
        body: [
          {
            en: 'Before there were provinces of Faryab, Jowzjan and Sar-e Pol, there was Guzgan — Guzganan — the region of the northern plain and foothills whose towns were Maymana, Andkhoy, Sheberghan and Sar-e Pol. For about a century it had its own dynasty: the Farighunids, a minor Iranian house, as Iranica calls them, that flourished from before the start of the 10th century until the Ghaznavids absorbed it in the early 11th.',
            fa: 'پیش از آن‌که ولایت‌های فاریاب، جوزجان و سرپل باشند، گوزگان بود — گوزگانان — ناحیهٔ دشت و دامنهٔ شمالی که شهرهایش میمنه، اندخوی، شبرغان و سرپل بودند. حدود یک قرن دودمان خودش را داشت: فریغونیان، خاندانی کوچک ایرانی، چنان‌که ایرانیکا می‌خواندشان، که از پیش از آغاز قرن دهم شکوفا بود تا غزنویان در آغاز قرن یازدهم در خود حلش کردند.',
            ps: 'مخکې له دې چې د فاریاب، جوزجان او سرپل ولایتونه وي، ګوزګان و — ګوزګانان — د شمالي ډاګ او لمنو سیمه چې ښارونه یې میمنه، اندخوی، شبرغان او سرپل وو. شاوخوا یوه پېړۍ یې خپله کورنۍ درلوده: فریغونیان، یوه کوچنۍ ایرانۍ کورنۍ، لکه ایرانیکا یې چې بولي، چې د لسمې پېړۍ له پیل څخه مخکې غوړېدلې وه تر څو غزنویانو د یوولسمې په پیل کې ځان کې حل کړه.',
          },
          {
            en: 'Their name may reach back to legend: Farighun, Iranica notes, possibly connects with Faridun — Afridun — the mythical king. The Hudud al-alam, the geography written in Guzgan itself, says its ruler was a descendant of Afridun, and Maqdisi mentions a Rebat-e Afrighun near Andkhoy: the dynasty wore the legend on its land.',
            fa: 'نامشان شاید به افسانه برسد: فریغون، ایرانیکا یاد می‌کند، شاید با فریدون — افریدون — شاه افسانه‌ای پیوند دارد. حدود العالم، جغرافیای نوشته‌شده در خود گوزگان، می‌گوید فرمانروایش از نسل افریدون بود، و مقدسی از رباط افریدون نزدیک اندخوی یاد می‌کند: دودمان افسانه را بر سرزمینش می‌پوشید.',
            ps: 'نوم یې ښايي افسانې ته ورسېږي: فریغون، ایرانیکا یادوي، ښايي له فریدون — افریدون — افسانوي پاچا سره اړیکه ولري. حدود العالم، هغه جغرافیه چې په خپله ګوزګان کې لیکل شوې، وايي واکمن یې د افریدون له نسله و، او مقدسي اندخوی ته نږدې د رباط افریدون یادونه کوي: کورنۍ افسانه پر خپله خاوره اغوستې وه.',
          },
        ],
      },
      {
        heading: { en: 'The apogee: Abu\'l-Hareth', fa: 'اوج: ابوالحارث', ps: 'اوج: ابوالحارث' },
        body: [
          {
            en: 'The dynasty\'s height came under Abu\'l-Hareth Mohammad, whose reign Iranica calls unusually long. The chiefs of Garchestan and Ghur acknowledged his overlordship and paid tribute; Farighunid governors were sent out over the region; the Arab nomads of the Guzgan steppes were kept under control. A daughter of the house married the Samanid amir Nuh b. Mansur shortly after 975–76.',
            fa: 'اوج دودمان زیر ابوالحارث محمد آمد، که ایرانیکا فرمانروایی‌اش را به‌گونه‌ای نامعمول دراز می‌خواند. سران غرجستان و غور برتری‌اش را پذیرفتند و خراج دادند؛ فرمانداران فریغونی بر ناحیه گسیل شدند؛ کوچیان عرب استپ‌های گوزگان زیر کنترل نگه داشته شدند. دختری از خاندان کمی پس از ۹۷۵–۷۶ با امیر سامانی نوح بن منصور ازدواج کرد.',
            ps: 'د کورنۍ اوج د ابوالحارث محمد لاندې راغی، چې ایرانیکا یې واکمني په نامعمول ډول اوږده بولي. د غرجستان او غور مشرانو یې برلاسی ومانه او باج یې ورکړ؛ فریغوني واليان پر سیمه ولېږل شول؛ د ګوزګان دښتو عرب کوچیان تر کنټرول لاندې وساتل شول. د کورنۍ یوې لور له ۹۷۵–۷۶ څخه لږ وروسته له ساماني امیر نوح بن منصور سره واده وکړ.',
          },
          {
            en: 'And the age\'s great geography was his: the Hudud al-alam — one of the earliest monuments of New Persian prose — was begun in 982–83 and dedicated to Abu\'l-Hareth, its author living and working in Guzgan and giving the region special attention. The poets Badi al-zaman Hamadani and Abu\'l-Fath Bosti addressed poems to the Farighunid court; Utbi praised it in prose.',
            fa: 'و جغرافیای بزرگ روزگار از آن او بود: حدود العالم — یکی از نخستین یادمان‌های نثر فارسی نو — در ۹۸۲–۸۳ آغاز شد و به ابوالحارث تقدیم شد، نویسنده‌اش در گوزگان می‌زیست و کار می‌کرد و به ناحیه توجهی ویژه داشت. شاعران بدیع‌الزمان همدانی و ابوالفتح بستی به دربار فریغونی شعر گفتند؛ عتبی در نثر ستودش.',
            ps: 'او د دورې لویه جغرافیه د هغه وه: حدود العالم — د نوي فارسي نثر له لومړیو یادګارونو څخه — په ۹۸۲–۸۳ کې پیل شو او ابوالحارث ته ډالۍ شو، لیکوال یې په ګوزګان کې اوسېده او کار یې کاوه او سیمې ته یې ځانګړی پام درلود. شاعرانو بدیع الزمان همداني او ابوالفتح بستي فریغوني دربار ته شعرونه وویل؛ عتبي په نثر وستایه.',
          },
        ],
      },
      {
        heading: { en: 'Married into Ghazna, then gone', fa: 'با غزنه خویشاوند، سپس رفته', ps: 'له غزني سره خپلوان، بیا تللي' },
        body: [
          {
            en: 'The end came by marriage before it came by absorption. Mahmud of Ghazna married a daughter of Abu\'l-Hareth; Mahmud\'s sister married the Farighunid Abu Nasr Mohammad; a Farighunid daughter later married Mahmud\'s son. When Abu Nasr — the last ruler — died in 1010–11, Guzgan was totally absorbed into the Ghaznavid empire, and Mahmud gave its governorship to his son Mohammad.',
            fa: 'پایان با ازدواج آمد پیش از آن‌که با حل‌شدن بیاید. محمود غزنه با دختری از ابوالحارث ازدواج کرد؛ خواهر محمود با ابونصر محمد فریغونی ازدواج کرد؛ دختری فریغونی بعدتر با پسر محمود ازدواج کرد. وقتی ابونصر — آخرین فرمانروا — در ۱۰۱۰–۱۱ درگذشت، گوزگان یکسره در امپراتوری غزنوی حل شد، و محمود فرمانداری‌اش را به پسرش محمد داد.',
            ps: 'پای په واده سره راغی مخکې له دې چې په حل کېدو راشي. د غزني محمود د ابوالحارث له یوې لور سره واده وکړ؛ د محمود خور له فریغوني ابو نصر محمد سره واده وکړ؛ یوې فریغوني لور وروسته د محمود له زوی سره واده وکړ. کله چې ابو نصر — وروستی واکمن — په ۱۰۱۰–۱۱ کې مړ شو، ګوزګان په بشپړ ډول د غزنوي سترواکۍ کې حل شو، او محمود یې والیتوب خپل زوی محمد ته ورکړ.',
          },
          {
            en: 'No Farighunid coins are known — the dynasty left a geography, some poems addressed to it, and a region\'s name, but no money. Guzgan survives as the word behind three modern provinces: every story from Faryab, Jowzjan and Sar-e Pol on this site stands, knowingly or not, in Farighunid country.',
            fa: 'هیچ سکهٔ فریغونی شناخته نیست — دودمان جغرافیایی، چند شعر گفته‌شده به آن، و نام ناحیه‌ای بر جا گذاشت، اما پول نه. گوزگان همان واژهٔ پشت سه ولایت امروزی برجاست: هر داستان از فاریاب، جوزجان و سرپل در این سایت، دانسته یا ندانسته، در سرزمین فریغونی می‌ایستد.',
            ps: 'هېڅ فریغوني سکه نه ده پېژندل شوې — کورنۍ یوه جغرافیه، څو ورته ویل شوي شعرونه، او د یوې سیمې نوم پرېښودل، خو پیسې نه. ګوزګان د درېیو نننیو ولایتونو تر شا هماغه ټکی پاتې دی: په دې سایټ کې له فاریاب، جوزجان او سرپل څخه هره کیسه، په پوهه یا ناپوهه، په فریغوني خاوره کې ولاړه ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Farighunids ruled Guzgan from before the 10th century until its absorption into the Ghaznavid empire in the early 11th.',
          fa: 'فریغونیان از پیش از قرن دهم بر گوزگان فرمان راندند تا حل‌شدنش در امپراتوری غزنوی در آغاز قرن یازدهم.',
          ps: 'فریغونیانو له لسمې پېړۍ څخه مخکې پر ګوزګان واک چلاوه تر یوولسمې په پیل کې د غزنوي سترواکۍ کې تر حل کېدو پورې.',
        },
        source: 'Encyclopaedia Iranica — “ĀL-E FARĪḠŪN” (Bosworth)',
      },
      {
        text: {
          en: 'The Hudud al-alam was begun in 982–83 in Guzgan and dedicated to Abu\'l-Hareth Mohammad.',
          fa: 'حدود العالم در ۹۸۲–۸۳ در گوزگان آغاز شد و به ابوالحارث محمد تقدیم شد.',
          ps: 'حدود العالم په ۹۸۲–۸۳ کې په ګوزګان کې پیل شو او ابوالحارث محمد ته ډالۍ شو.',
        },
        source: 'Encyclopaedia Iranica — “ĀL-E FARĪḠŪN” (Bosworth)',
      },
      {
        text: {
          en: 'With Abu Nasr\'s death in 1010–11, Guzgan was totally absorbed; no Farighunid coins are known.',
          fa: 'با مرگ ابونصر در ۱۰۱۰–۱۱، گوزگان یکسره حل شد؛ هیچ سکهٔ فریغونی شناخته نیست.',
          ps: 'په ۱۰۱۰–۱۱ کې د ابو نصر په مړینه، ګوزګان په بشپړ ډول حل شو؛ هېڅ فریغوني سکه نه ده پېژندل شوې.',
        },
        source: 'Encyclopaedia Iranica — “ĀL-E FARĪḠŪN” (Bosworth)',
      },
    ],
    sources: [
      { label: 'Encyclopaedia Iranica — “ĀL-E FARĪḠŪN” (Bosworth)', url: 'https://www.iranicaonline.org/articles/al-e-farigun-a-minor-iranian-dynasty-of-guzgan/' },
    ],
    credits: [
      'Hero photograph: Noorullah21 — CC BY 4.0 — via Wikimedia Commons. A drawn map of Afghan Turkestan in 1751.',
    ],
    related: ['sheberghan-gas', 'sar-e-pol-oil-1938', 'maymana-khanate'],
  },
  {
    slug: 'the-day-eight-million-voted',
    sections: [
      {
        heading: { en: 'A first in the country’s history', fa: 'نخستینی در تاریخ کشور', ps: 'د هېواد په تاریخ کې لومړی' },
        body: [
          {
            en: 'On 9 October 2004, Afghanistan held its first direct presidential election. UN News records the balloting for what it was: the country’s first-ever presidential elections — the first time the head of the state would be chosen by counting votes.',
            fa: 'در ۹ اکتبر ۲۰۰۴، افغانستان نخستین انتخابات مستقیم ریاست‌جمهوری‌اش را برگزار کرد. اخبار سازمان ملل آن رأی‌گیری را چنان ثبت می‌کند که بود: نخستین انتخابات ریاست‌جمهوری در تاریخ کشور — نخستین بار که رئیس دولت با شمردن رأی‌ها برگزیده می‌شد.',
            ps: 'د ۲۰۰۴ د اکتوبر په ۹مه، افغانستان خپل لومړی مستقیم ولسمشریز ټاکنې وکړې. د ملګرو ملتونو خبرونه هغه رأیه اچونه هغسې ثبتوي چې وه: د هېواد په تاریخ کې لومړۍ ولسمشریزې ټاکنې — لومړی ځل چې د دولت مشر د رأیو په شمېرلو ټاکل کېده.',
          },
          {
            en: 'For most voters it was the first ballot of their lives. Across the country, election workers explained the paper voter by voter — as in the village of Raban that day, where a worker shows a voter the ballot, its rows of candidates’ photographs, before she marks it.',
            fa: 'برای بیشتر رأی‌دهندگان نخستین برگهٔ رأی زندگی‌شان بود. در سراسر کشور، کارمندان انتخابات برگه را رأی‌دهنده به رأی‌دهنده توضیح می‌دادند — چنان‌که آن روز در روستای ربان، که کارمندی برگهٔ رأی را، با ردیف‌های عکس نامزدان، به رأی‌دهنده‌ای نشان می‌دهد پیش از آن‌که نشانی‌اش کند.',
            ps: 'د ډېرو رأیه ورکوونکو لپاره دا د ژوند لومړۍ رأیه پاڼه وه. په ټول هېواد کې، د ټاکنو کارکوونکو پاڼه رأیه ورکوونکي په رأیه ورکوونکي تشریح کوله — لکه په هغه ورځ د ربان په کلي کې، چې یو کارکوونکی یوې رأیه ورکوونکې ته رأیه پاڼه، د نوماندانو د عکسونو په کتارونو سره، ښيي مخکې له دې چې نښه یې کړي.',
          },
        ],
        image: {
          src: worldMedia('the-day-eight-million-voted/s1.webp'),
          credit: P('Pfc. Mary Simms, U.S. Army', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Afghanistan_elections_2004.jpg'),
          caption: {
            en: 'In the village of Raban, an election worker explains how to fill out the ballot to a voter, 9 October 2004.',
            fa: 'در روستای ربان، کارمند انتخابات به رأی‌دهنده‌ای توضیح می‌دهد چگونه برگهٔ رأی را پر کند، ۹ اکتبر ۲۰۰۴.',
            ps: 'د ربان په کلي کې، د ټاکنو کارکوونکی یوې رأیه ورکوونکې ته تشریح کوي چې رأیه پاڼه څنګه ډکه کړي، د ۲۰۰۴ د اکتوبر ۹مه.',
          },
        },
      },
      {
        heading: { en: 'Eight million ballots', fa: 'هشت میلیون رأی', ps: 'اته میلیونه رأیې' },
        body: [
          {
            en: 'The count, as the UN Secretary-General’s report records it: 8,128,940 ballots were cast — 70% of registered voters. Eighteen candidates stood on the ballot, among them one woman. A country that had chosen its rulers by every other means had, for one day, chosen by number.',
            fa: 'شمارش، چنان‌که گزارش دبیرکل سازمان ملل ثبت کرده است: ۸٬۱۲۸٬۹۴۰ رأی ریخته شد — ۷۰٪ رأی‌دهندگان ثبت‌شده. هجده نامزد بر برگهٔ رأی بودند، در میانشان یک زن. کشوری که فرمانروایانش را با هر وسیلهٔ دیگری برگزیده بود، یک روز با عدد برگزید.',
            ps: 'شمېر، لکه چې د ملګرو ملتونو د عمومي منشي راپور یې ثبت کړی دی: ۸٬۱۲۸٬۹۴۰ رأیې واچول شوې — د ثبت شویو رأیه ورکوونکو ۷۰٪. په رأیه پاڼه کې اتلس نوماندان وو، په منځ کې یې یوه ښځه. هغه هېواد چې خپل واکمنان یې په هره بله وسیله ټاکلي وو، یوه ورځ په شمېر وټاکل.',
          },
          {
            en: 'And of those who voted, 40% were women — the report’s figure, and the day’s quiet headline. Women who had been barred from public life within living memory stood in the same queues, marked the same paper, and were counted in the same total.',
            fa: 'و از آنان که رأی دادند، ۴۰٪ زن بودند — رقم گزارش، و تیتر خاموش آن روز. زنانی که در حافظهٔ زنده از زندگی عمومی منع شده بودند در همان صف‌ها ایستادند، همان برگه را نشانی کردند، و در همان مجموع شمرده شدند.',
            ps: 'او له هغو چې رأیه یې ورکړه، ۴۰٪ ښځې وې — د راپور شمېر، او د هغې ورځې چپ سرلیک. هغه ښځې چې په ژوندۍ حافظه کې له عامه ژونده منع شوې وې په هماغو کتارونو کې ودرېدې، هماغه پاڼه یې نښه کړه، او په هماغه ټول کې وشمېرل شوې.',
          },
        ],
      },
      {
        heading: { en: 'The vote crossed borders', fa: 'رأی از مرزها گذشت', ps: 'رأیه له پولو واوښته' },
        body: [
          {
            en: 'The election did not stop at the border. Refugees voted too: over 580,000 in Pakistan and over 240,000 in Iran, the Secretary-General’s report records — the diaspora of the war years taking part in the country’s first count.',
            fa: 'انتخابات در مرز نایستاد. مهاجران هم رأی دادند: بیش از ۵۸۰٬۰۰۰ در پاکستان و بیش از ۲۴۰٬۰۰۰ در ایران، چنان‌که گزارش دبیرکل ثبت کرده است — مهاجران سال‌های جنگ در نخستین شمارش کشور شریک شدند.',
            ps: 'ټاکنې په پوله ونه درېدې. مهاجرو هم رأیه ورکړه: په پاکستان کې تر ۵۸۰٬۰۰۰ زیات او په ایران کې تر ۲۴۰٬۰۰۰ زیات، لکه چې د عمومي منشي راپور یې ثبت کړی دی — د جګړې کلونو مهاجر د هېواد په لومړي شمېر کې شریک شول.',
          },
          {
            en: 'When the count was certified, Hamid Karzai had won with 55.4% of the vote, and the Security Council welcomed the certification. The day itself remained the larger fact: eight million people had been asked, and eight million had answered.',
            fa: 'وقتی شمارش تصدیق شد، حامد کرزی با ۵۵٫۴٪ رأی برده بود، و شورای امنیت از تصدیق استقبال کرد. خود آن روز حقیقت بزرگ‌تر ماند: از هشت میلیون نفر پرسیده شده بود، و هشت میلیون پاسخ داده بودند.',
            ps: 'کله چې شمېر تصدیق شو، حامد کرزی په ۵۵٫۴٪ رأیو ګټلې وه، او امنیت شورا له تصدیق څخه هرکلی وکړ. پخپله هغه ورځ لویه حقیقت پاتې شوه: له اتو میلیونو خلکو پوښتل شوي وو، او اتو میلیونو ځواب ورکړی و.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'UN News records the 9 October 2004 balloting as Afghanistan’s first-ever presidential elections.',
          fa: 'اخبار سازمان ملل رأی‌گیری ۹ اکتبر ۲۰۰۴ را نخستین انتخابات ریاست‌جمهوری در تاریخ افغانستان ثبت می‌کند.',
          ps: 'د ملګرو ملتونو خبرونه د ۲۰۰۴ د اکتوبر ۹مې رأیه اچونه د افغانستان په تاریخ کې لومړۍ ولسمشریزې ټاکنې ثبتوي.',
        },
        source: 'UN News — Afghanistan’s first presidential elections (9 November 2004)',
      },
      {
        text: {
          en: '8,128,940 ballots were cast — 70% of registered voters — and 40% of those who voted were women.',
          fa: '۸٬۱۲۸٬۹۴۰ رأی ریخته شد — ۷۰٪ رأی‌دهندگان ثبت‌شده — و ۴۰٪ از آنان که رأی دادند زن بودند.',
          ps: '۸٬۱۲۸٬۹۴۰ رأیې واچول شوې — د ثبت شویو رأیه ورکوونکو ۷۰٪ — او ۴۰٪ له هغو چې رأیه یې ورکړه ښځې وې.',
        },
        source: 'UN Secretary-General report A/59/581–S/2004/925 (via ReliefWeb)',
      },
      {
        text: {
          en: 'Over 580,000 refugees voted in Pakistan and over 240,000 in Iran; Hamid Karzai won with 55.4%.',
          fa: 'بیش از ۵۸۰٬۰۰۰ مهاجر در پاکستان و بیش از ۲۴۰٬۰۰۰ در ایران رأی دادند؛ حامد کرزی با ۵۵٫۴٪ برد.',
          ps: 'په پاکستان کې تر ۵۸۰٬۰۰۰ زیاتو مهاجرو او په ایران کې تر ۲۴۰٬۰۰۰ زیاتو رأیه ورکړه؛ حامد کرزی په ۵۵٫۴٪ وګټله.',
        },
        source: 'UN Secretary-General report A/59/581–S/2004/925 (via ReliefWeb)',
      },
    ],
    sources: [
      { label: 'UN News — Afghanistan’s first presidential elections (9 November 2004)', url: 'https://news.un.org/en/story/2004/11/120532' },
      { label: 'UN Secretary-General report A/59/581–S/2004/925 (via ReliefWeb)', url: 'https://reliefweb.int/report/afghanistan/un-sg-report-situation-afghanistan-and-its-implications-international-peace-and-3' },
    ],
    credits: [
      'Hero photograph (election workers count ballots at a counting centre in Kabul, 14 October 2004): Jane Marriott / Defense.gov — public domain — via Wikimedia Commons.',
      'Section photograph (a voter is shown the ballot in Raban village, 9 October 2004): Pfc. Mary Simms, U.S. Army — public domain — via Wikimedia Commons.',
    ],
    related: ['hamid-karzai', 'ashraf-ghani', 'the-chaadaree'],
  },
  {
    slug: 'one-in-six',
    sections: [
      {
        heading: { en: 'The largest refugee nation', fa: 'بزرگ‌ترین ملت مهاجر', ps: 'تر ټولو لوی کډوال ولس' },
        body: [
          {
            en: 'In 2023 the United Nations refugee agency, UNHCR, counted 6.4 million Afghan refugees around the world — more than from any other country. One in every six refugees under the agency’s mandate was Afghan. The number had grown by about 741,400 in that single year.',
            fa: 'در ۲۰۲۳ نهاد مهاجران سازمان ملل، UNHCR، ۶٫۴ میلیون مهاجر افغان را در سراسر جهان شمرد — بیشتر از هر کشور دیگر. از هر شش مهاجری که زیر پوشش این نهاد است، یک نفر افغان بود. این رقم در همان یک سال حدود ۷۴۱۴۰۰ نفر بیشتر شده بود.',
            ps: 'په ۲۰۲۳ کې د ملګرو ملتونو د کډوالو ادارې، UNHCR، په ټوله نړۍ کې ۶٫۴ میلیونه افغان کډوال وشمېرل — تر هر بل هېواده ډېر. د دې ادارې تر پوښښ لاندې له هرو شپږو کډوالو یو افغان و. دا شمېر په هماغه یوه کال کې شاوخوا ۷۴۱۴۰۰ زیات شوی و.',
          },
          {
            en: 'Almost all of them live close to home. About nine in ten are in just two neighbouring countries — Iran, with about 3.8 million, and Pakistan, with about 2 million, counting registered refugees and people in refugee-like situations together (UNHCR figures for the end of 2023).',
            fa: 'تقریباً همهٔ آنان نزدیک خانه زندگی می‌کنند. حدود نه از هر ده نفر تنها در دو کشور همسایه‌اند — ایران با حدود ۳٫۸ میلیون و پاکستان با حدود ۲ میلیون، با شمردن مهاجران ثبت‌شده و مردمان در وضعیت مهاجرمانند با هم (ارقام UNHCR برای پایان ۲۰۲۳).',
            ps: 'نږدې ټول یې کور ته نږدې ژوند کوي. له هرو لسو شاوخوا نهه یې یوازې په دوو ګاونډیو هېوادونو کې دي — ایران له شاوخوا ۳٫۸ میلیونو او پاکستان له شاوخوا ۲ میلیونو سره، ثبت شوي کډوال او په کډوالو غوندې حالت کې خلک یو ځای شمېرل شوي (د ۲۰۲۳ د پای لپاره د UNHCR شمېرې).',
          },
        ],
      },
      {
        heading: { en: 'Forty years of welcome and return', fa: 'چهل سال مهمان‌نوازی و بازگشت', ps: 'څلوېښت کاله مېلمستیا او راستنېدنه' },
        body: [
          {
            en: 'UNHCR has worked in Iran since 1984 — forty years by 2024 — and over those decades Iran and Pakistan gave Afghan refugees access to public health care and primary education on a scale few host countries have matched.',
            fa: 'UNHCR از ۱۹۸۴ در ایران کار می‌کند — تا ۲۰۲۴ چهل سال — و در این دهه‌ها ایران و پاکستان به مهاجران افغان دسترسی به بهداشت عمومی و آموزش ابتدایی را در مقیاسی دادند که کمتر کشور میزبانی همتایش را دارد.',
            ps: 'UNHCR له ۱۹۸۴ راهیسې په ایران کې کار کوي — تر ۲۰۲۴ پورې څلوېښت کاله — او په دې لسیزو کې ایران او پاکستان افغان کډوالو ته عامه روغتیا او لومړنیو زده‌کړو ته لاسرسی په داسې کچه ورکړ چې لږ کوربه هېوادونه یې سیالي لري.',
          },
          {
            en: 'The road also runs home. In 2002, as a new government took shape in Kabul, Afghans returned from Pakistan and Iran in such numbers that the return became the largest repatriation operation UNHCR had ever run up to that time.',
            fa: 'راه به سوی خانه هم می‌رود. در ۲۰۰۲، وقتی حکومتی تازه در کابل شکل می‌گرفت، افغان‌ها از پاکستان و ایران چنان انبوه بازگشتند که این بازگشت بزرگ‌ترین عملیات بازگردانی شد که UNHCR تا آن زمان انجام داده بود.',
            ps: 'لاره کور ته هم ځي. په ۲۰۰۲ کې، کله چې په کابل کې نوی حکومت جوړېده، افغانان له پاکستان او ایرانه دومره ډېر راستانه شول چې دا راستنېدنه د UNHCR تر هغه وخته تر ټولو لویه د راستنولو عملیات شوه.',
          },
        ],
      },
      {
        heading: { en: 'Returns under pressure', fa: 'بازگشت زیر فشار', ps: 'تر فشار لاندې راستنېدنه' },
        body: [
          {
            en: 'In September 2023 Pakistan announced its Illegal Foreigners’ Repatriation Plan. By the end of 2024 about 806,000 Afghans had returned from Pakistan; UNHCR directly assisted more than 117,700 of them.',
            fa: 'در سپتامبر ۲۰۲۳ پاکستان برنامهٔ بازگردانی اتباع خارجی غیرقانونی را اعلام کرد. تا پایان ۲۰۲۴ حدود ۸۰۶۰۰۰ افغان از پاکستان بازگشته بودند؛ UNHCR مستقیماً به بیش از ۱۱۷۷۰۰ تن از آنان کمک کرد.',
            ps: 'په ۲۰۲۳ د سپټمبر کې پاکستان د ناقانونه بهرنیانو د راستنولو پلان اعلان کړ. د ۲۰۲۴ تر پایه شاوخوا ۸۰۶۰۰۰ افغانان له پاکستانه راستانه شوي وو؛ UNHCR له ۱۱۷۷۰۰ څخه ډېرو ته مستقیمه مرسته ورکړه.',
          },
          {
            en: 'Counting everyone uprooted — refugees abroad and the displaced inside the country — UNHCR put the total at nearly 10.9 million Afghans, almost all of them within Afghanistan or in its neighbouring countries. The exile is vast, and it is near.',
            fa: 'با شمردن همهٔ آوارگان — مهاجران بیرون و بی‌جاشدگان داخل کشور — UNHCR مجموع را نزدیک ۱۰٫۹ میلیون افغان گذاشت، تقریباً همه در داخل افغانستان یا در کشورهای همسایه‌اش. تبعید بزرگ است، و نزدیک است.',
            ps: 'د ټولو بې ځایه شویو په شمېرلو سره — بهر کډوال او د هېواد دننه بې ځایه شوي — UNHCR ټولټال نږدې ۱۰٫۹ میلیونه افغانان وښودل، نږدې ټول د افغانستان دننه یا په ګاونډیو هېوادونو کې. جلاوطني لویه ده، او نږدې ده.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'UNHCR’s Global Trends 2023 counted 6.4 million Afghan refugees — the largest refugee population under its mandate, one in six worldwide.',
          fa: 'بررسی روندهای جهانی UNHCR در ۲۰۲۳، ۶٫۴ میلیون مهاجر افغان شمرد — بزرگ‌ترین جمعیت مهاجر زیر پوشش آن، یک نفر از هر شش نفر در جهان.',
          ps: 'د UNHCR د ۲۰۲۳ نړیوالو روندونو ۶٫۴ میلیونه افغان کډوال وشمېرل — تر پوښښ لاندې یې تر ټولو لوی کډوال نفوس، په نړۍ کې له هرو شپږو یو.',
        },
        source: 'UNHCR, Global Trends 2023 (via UNHCR Iran)',
      },
      {
        text: {
          en: 'At the end of 2023 about 90% of Afghan refugees were in Iran (about 3.8 million) and Pakistan (about 2 million).',
          fa: 'در پایان ۲۰۲۳ حدود ۹۰٪ مهاجران افغان در ایران (حدود ۳٫۸ میلیون) و پاکستان (حدود ۲ میلیون) بودند.',
          ps: 'د ۲۰۲۳ په پای کې شاوخوا ۹۰٪ افغان کډوال په ایران (شاوخوا ۳٫۸ میلیونه) او پاکستان (شاوخوا ۲ میلیونه) کې وو.',
        },
        source: 'UNHCR, Global Trends 2023',
      },
      {
        text: {
          en: 'About 806,000 Afghans returned from Pakistan between 15 September 2023 and 31 December 2024; UNHCR assisted over 117,700 of them.',
          fa: 'از ۱۵ سپتامبر ۲۰۲۳ تا ۳۱ دسامبر ۲۰۲۴ حدود ۸۰۶۰۰۰ افغان از پاکستان بازگشتند؛ UNHCR به بیش از ۱۱۷۷۰۰ تن کمک کرد.',
          ps: 'د ۲۰۲۳ د سپټمبر له ۱۵مې د ۲۰۲۴ د ډسمبر تر ۳۱مې شاوخوا ۸۰۶۰۰۰ افغانان له پاکستانه راستانه شول؛ UNHCR له ۱۱۷۷۰۰ څخه ډېرو سره مرسته وکړه.',
        },
        source: 'UNHCR, Afghanistan Situation Update #42',
      },
    ],
    sources: [
      { label: 'UNHCR — Refugees from Afghanistan (Global Trends 2023 figures)', url: 'https://www.unhcr.org/ir/refugees-afghanistan' },
      { label: 'UNHCR — Afghanistan Situation Update #42 (returns from Pakistan)', url: 'https://www.ecoi.net/en/file/local/2122437/Afghanistan+Situation+Update+%2342.pdf' },
      { label: 'Seattle Journal for Social Justice — the 2002 repatriation' },
    ],
    credits: ['Photo: UNHCR tents in Nangarhar province, Afghanistan, 2008 — Todd Huffman, CC BY 2.0, via Wikimedia Commons.'],
    related: ['peshawar-second-kabul', 'hamburg-kabul-of-europe', 'fremont-little-kabul'],
  },
  {
    slug: 'the-kite-runner',
    sections: [
      {
        heading: { en: 'A Kabul childhood, a California desk', fa: 'کودکی کابل، میز کالیفرنیا', ps: 'د کابل ماشومتوب، د کالیفورنیا مېز' },
        body: [
          {
            en: 'Khaled Hosseini was born in Kabul and moved to the United States in 1980. He wrote his first novel while working as a practising doctor in California — the city of his childhood rebuilt from memory, at a desk an ocean away.',
            fa: 'خالد حسینی در کابل زاده شد و در ۱۹۸۰ به ایالات متحده رفت. نخستین رمانش را وقتی نوشت که در کالیفرنیا پزشک بود — شهر کودکی‌اش از حافظه بازساخته شد، پشت میزی در آن سوی اقیانوس.',
            ps: 'خالد حسیني په کابل کې زېږېد او په ۱۹۸۰ کې متحده ایالاتو ته لاړ. خپل لومړی ناول یې هغه مهال ولیکه چې په کالیفورنیا کې ډاکټر و — د ماشومتوب ښار یې له حافظې بیا جوړ کړ، د سمندر ها غاړې پر یوه مېز.',
          },
          {
            en: 'Riverhead Books published The Kite Runner on 2 June 2003. The novel runs between two homes: the Kabul of a boyhood — its kite fights and winter streets — and Fremont, California, where its later chapters unfold.',
            fa: 'ریورهد بوکس «بادبادک‌باز» را در ۲ ژوئن ۲۰۰۳ منتشر کرد. رمان میان دو خانه می‌دود: کابل یک کودکی — با جنگ بادبادک‌ها و خیابان‌های زمستانی‌اش — و فریمانت کالیفرنیا، که فصل‌های پسینش آن‌جا می‌گذرد.',
            ps: 'ریورهد بوکس «بادبادک‌باز» د ۲۰۰۳ د جون په ۲مه خپور کړ. ناول د دوو کورونو ترمنځ منډې وهي: د یوه ماشومتوب کابل — د ګوډیو له جګړو او ژمنیو کوڅو سره — او د کالیفورنیا فریمانټ، چې وروستي څپرکي یې هلته تېرېږي.',
          },
        ],
      },
      {
        heading: { en: 'The book clubs make it a phenomenon', fa: 'باشگاه‌های کتاب آن را پدیده می‌کنند', ps: 'د کتاب کلبونه یې پدیده کوي' },
        body: [
          {
            en: 'The publisher’s own words for it are “beloved by millions”: Penguin Random House calls it “the #1 New York Times bestselling novel beloved by millions of readers the world over… touching millions of readers.” By the time the graphic novel appeared in 2011, the publisher’s book resume recorded that nearly seven million readers had discovered the novel.',
            fa: 'واژه‌های خود ناشر برایش «محبوب میلیون‌ها»ست: پنگوئن رندوم هاوس آن را «رمان پرفروش شمارهٔ یک نیویارک تایمز، محبوب میلیون‌ها خواننده در سراسر جهان… که میلیون‌ها خواننده را تکان داده» می‌خواند. وقتی رمان گرافیکی در ۲۰۱۱ درآمد، کارنامهٔ کتاب ناشر ثبت کرده بود که نزدیک هفت میلیون خواننده این رمان را کشف کرده بودند.',
            ps: 'د خپرونکي خپلې خبرې ورته «د میلیونونو محبوب» دي: پینګوین رنډوم هاوس هغه «د نیویارک ټایمز لومړی نمبر ډېر پلورل شوی ناول، په ټوله نړۍ کې د میلیونونو لوستونکو محبوب… چې میلیونونه لوستونکي یې لمس کړي» بولي. کله چې ګرافیک ناول په ۲۰۱۱ کې راووت، د خپرونکي د کتاب کارنامې ثبت کړې وه چې نږدې اووه میلیونو لوستونکو دا ناول موندلی و.',
          },
          {
            en: 'For readers abroad, the novel’s Kabul was the first whole Afghan city many had ever walked through. And in the Fremont chapters the diaspora found something rarer still: itself, in print — its flea markets, its weddings, its fathers.',
            fa: 'برای خوانندگان بیرون، کابل این رمان نخستین شهر کامل افغان بود که بسیاری هرگز در آن گام نهاده بودند. و در فصل‌های فریمانت، مهاجران چیزی کمیاب‌تر یافتند: خودشان را، در چاپ — بازارهای کهنه‌فروشی‌شان، عروسی‌هاشان، پدران‌شان.',
            ps: 'بهرنیو لوستونکو ته د دې ناول کابل لومړی بشپړ افغان ښار و چې ډېرو پکې هېڅکله ګام نه و ایښی. او د فریمانټ په څپرکو کې کډوالو لا کمیابه څه وموندل: خپل ځان، په چاپ کې — خپل زاړه بازارونه، ودونه، پلرونه.',
          },
        ],
      },
      {
        heading: { en: 'The story keeps changing shape', fa: 'داستان همچنان شکل عوض می‌کند', ps: 'کیسه لا هم بڼه بدلوي' },
        body: [
          {
            en: 'Film, stage and graphic-novel versions carried the story into new shapes, and in 2023 Riverhead marked twenty years of it with a 20th Anniversary Edition.',
            fa: 'نسخه‌های فیلم، تئاتر و رمان گرافیکی داستان را به شکل‌های تازه بردند، و در ۲۰۲۳ ریورهد بیست سالش را با یک چاپ بیستمین سالگرد نشانه گذاشت.',
            ps: 'د فلم، تئاتر او ګرافیک ناول بڼو کیسه نوو شکلونو ته یووړه، او په ۲۰۲۳ کې ریورهد د هغې شل کاله په یوه شلم کلیز چاپ ولمانځل.',
          },
          {
            en: 'Hosseini himself became a U.S. Goodwill Envoy to UNHCR, the UN refugee agency, and founded The Khaled Hosseini Foundation, which aids Afghanistan — the novelist turned envoy for the refugees his fiction had made visible.',
            fa: 'خود حسینی سفیر حسن نیت امریکا نزد UNHCR، نهاد مهاجران سازمان ملل، شد و بنیاد خالد حسینی را بنیان گذاشت که به افغانستان کمک می‌کند — رمان‌نویس، سفیر شد برای مهاجرانی که داستانش آشکارشان کرده بود.',
            ps: 'خپله حسیني د UNHCR، د ملګرو ملتونو د کډوالو ادارې، لپاره د امریکا د ښه نیت سفیر شو او د خالد حسیني بنسټ یې جوړ کړ چې له افغانستان سره مرسته کوي — ناول لیکوال د هغو کډوالو سفیر شو چې د هغه کیسې ښکاره کړي وو.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'The Kite Runner was published by Riverhead Books on 2 June 2003; its author was born in Kabul and moved to the United States in 1980.',
          fa: '«بادبادک‌باز» در ۲ ژوئن ۲۰۰۳ از سوی ریورهد بوکس منتشر شد؛ نویسنده‌اش در کابل زاده شده و در ۱۹۸۰ به ایالات متحده رفته بود.',
          ps: '«بادبادک‌باز» د ۲۰۰۳ د جون په ۲مه د ریورهد بوکس له خوا خپور شو؛ لیکوال یې په کابل کې زېږېدلی و او په ۱۹۸۰ کې متحده ایالاتو ته تللی و.',
        },
        source: 'Penguin Random House (publisher)',
      },
      {
        text: {
          en: 'Penguin’s graphic-novel resume records that by 2011 nearly seven million readers had discovered the novel.',
          fa: 'کارنامهٔ رمان گرافیکی پنگوئن ثبت می‌کند که تا ۲۰۱۱ نزدیک هفت میلیون خواننده این رمان را کشف کرده بودند.',
          ps: 'د پینګوین د ګرافیک ناول کارنامه ثبتوي چې تر ۲۰۱۱ پورې نږدې اووه میلیونو لوستونکو دا ناول موندلی و.',
        },
        source: 'Penguin Random House — book resume (updated 2024)',
      },
      {
        text: {
          en: 'Hosseini is a U.S. Goodwill Envoy to UNHCR and the founder of The Khaled Hosseini Foundation.',
          fa: 'حسینی سفیر حسن نیت امریکا نزد UNHCR و بنیان‌گذار بنیاد خالد حسینی است.',
          ps: 'حسیني د UNHCR لپاره د امریکا د ښه نیت سفیر او د خالد حسیني بنسټ بنسټګر دی.',
        },
        source: 'Penguin Random House (publisher)',
      },
    ],
    sources: [
      { label: 'Penguin Random House — The Kite Runner (publisher’s page)', url: 'https://www.penguinrandomhouse.com/books/83013/the-kite-runner-by-khaled-hosseini/' },
      { label: 'Penguin Random House — Kite Runner graphic-novel book resume (PDF)', url: 'https://assets.penguinrandomhouse.com/book-resumes/HosseiniKhaled_KiteRunnerGraphicNovel_20241031.pdf' },
      { label: 'Penguin Random House — The Kite Runner, 20th Anniversary Edition', url: 'https://www.penguinrandomhouse.com/books/743094/the-kite-runner-20th-anniversary-edition-by-khaled-hosseini/' },
    ],
    credits: ['Photo: an Afghan boy holding his fighter kite — stepnout, CC BY 2.0, via Wikimedia Commons.'],
    related: ['fremont-little-kabul', 'rahimi-and-hashimi', 'the-breadwinner'],
  },
  {
    slug: 'the-breadwinner',
    sections: [
      {
        heading: { en: 'A Canadian listens in the camps', fa: 'یک کانادایی در اردوگاه‌ها گوش می‌دهد', ps: 'یوه کاناډایي په کمپونو کې غوږ نیسي' },
        body: [
          {
            en: 'Deborah Ellis built her novel on listening: for her research she spent several months interviewing women and girls in Afghan refugee camps in Pakistan, and made those interviews the basis of her picture of life in Afghanistan.',
            fa: 'دبورا الیس رمانش را بر گوش‌دادن ساخت: برای پژوهش، چند ماه را به گفتگو با زنان و دختران در اردوگاه‌های مهاجران افغان در پاکستان گذراند و همان گفتگوها را پایهٔ تصویرش از زندگی در افغانستان کرد.',
            ps: 'ډېبورا اېلیس خپل ناول پر اورېدو جوړ کړ: د څېړنې لپاره یې څو میاشتې په پاکستان کې د افغان کډوالو په کمپونو کې له ښځو او نجونو سره په مرکو تېرې کړې او هماغه مرکې یې په افغانستان کې د ژوند د انځور بنسټ کړې.',
          },
          {
            en: 'Groundwood Books published The Breadwinner in 2001. Its heroine is Parvana, eleven years old, living with her family in one room of a bombed-out apartment building in Kabul.',
            fa: 'گراندوود بوکس «نان‌آور» را در ۲۰۰۱ منتشر کرد. قهرمانش پروانه است، یازده‌ساله، که با خانواده‌اش در یک اتاق از یک ساختمان بمب‌خورده در کابل زندگی می‌کند.',
            ps: 'ګراونډووډ بوکس «ډوډۍ راوړونکی» په ۲۰۰۱ کې خپور کړ. اتله یې پروانه ده، یوولس کلنه، چې له خپلې کورنۍ سره په کابل کې د یوې بم خوړلې ودانۍ په یوه خونه کې ژوند کوي.',
          },
        ],
      },
      {
        heading: { en: 'Parvana becomes the breadwinner', fa: 'پروانه نان‌آور می‌شود', ps: 'پروانه ډوډۍ راوړونکې کېږي' },
        body: [
          {
            en: 'Forbidden to earn money as a girl, Parvana must transform herself into a boy, and become the breadwinner — the Afghan custom of bacha posh, carried on the shoulders of an eleven-year-old (the publisher’s own description).',
            fa: 'پروانه، که به‌عنوان دختر از پول‌درآوردن ممنوع است، باید خود را پسر کند و نان‌آور شود — رسم افغان بچه‌پوش، بر شانه‌های یک یازده‌ساله (به توصیف خود ناشر).',
            ps: 'پروانه، چې د نجلۍ په توګه د پیسو ګټلو منع ده، باید ځان هلک کړي او ډوډۍ راوړونکې شي — د بچه پوش افغان دود، د یوې یوولس کلنې پر اوږو (د خپرونکي په خپله تشریح).',
          },
          {
            en: 'The book gives back: all royalties from its sale go to Right to Learn Afghanistan, and Parvana’s Fund supports education projects for Afghan women and children. Four sequels followed Parvana’s story, and the novel took the Peter Pan Prize and the Middle East Book Award in 2002.',
            fa: 'کتاب بازمی‌گرداند: همهٔ حق‌التألیف فروشش به «حق آموختن افغانستان» می‌رود و صندوق پروانه از پروژه‌های آموزشی زنان و کودکان افغان پشتیبانی می‌کند. چهار دنباله داستان پروانه را پی گرفت و رمان در ۲۰۰۲ جایزهٔ پیتر پن و جایزهٔ کتاب خاورمیانه را گرفت.',
            ps: 'کتاب بېرته ورکوي: د پلور ټول حق‌التألیف یې «د افغانستان د زده‌کړې حق» ته ځي او د پروانې صندوق د افغان ښځو او ماشومانو له تعلیمي پروژو ملاتړ کوي. څلورو پسلرونو د پروانې کیسه تعقیب کړه او ناول په ۲۰۰۲ کې د پیټر پن جایزه او د منځني ختیځ کتاب جایزه وګټله.',
          },
        ],
      },
      {
        heading: { en: 'Parvana goes to the Oscars', fa: 'پروانه به اسکار می‌رود', ps: 'پروانه اسکار ته ځي' },
        body: [
          {
            en: 'In 2017 Ireland’s Cartoon Saloon animated Parvana. The film — directed by Nora Twomey, executive-produced by Angelina Jolie, with a cast including many performers of Afghan descent — premiered at the Toronto festival that September (Screen Ireland).',
            fa: 'در ۲۰۱۷ کارتون سالون ایرلند پروانه را انیمیشن کرد. فیلم — به کارگردانی نورا توومی، با تهیه‌کنندگی اجرایی آنجلینا جولی و بازیگرانی که بسیاری‌شان از تبار افغان‌اند — در سپتامبر همان سال در جشنوارهٔ تورنتو نخست نمایش یافت (اسکرین آیرلند).',
            ps: 'په ۲۰۱۷ کې د ایرلنډ کارټون سالون پروانه انیمېشن کړه. فلم — د نورا ټوومي په لارښوونه، د انجلینا جولي په اجرایي پروډیوسرۍ او له داسې لوبغاړو سره چې ډېری یې افغان ټبر لري — د هماغه کال په سپټمبر کې د ټورنټو په جشنواره کې لومړی وښودل شو (سکرین ایرلنډ).',
          },
          {
            en: 'On 23 January 2018 the nominations were announced: The Breadwinner was nominated for Best Animated Feature at the 90th Academy Awards. A nomination is not a win, and this library records it as exactly that — a Kabul schoolgirl’s story, named among the year’s five.',
            fa: 'در ۲۳ ژانویهٔ ۲۰۱۸ نامزدها اعلام شدند: «نان‌آور» نامزد بهترین انیمیشن بلند در نودمین جوایز اسکار شد. نامزدی برد نیست، و این کتابخانه آن را دقیقاً همان ثبت می‌کند — داستان یک دختر مکتبی کابل، نام‌برده در میان پنج‌تای آن سال.',
            ps: 'د ۲۰۱۸ د جنورۍ په ۲۳مه نوماندان اعلان شول: «ډوډۍ راوړونکی» د اسکار په نوي یمو جوایزو کې د غوره انیمېشن فیچر نوماند شو. نوماندي ګټل نه دي، او دا کتابتون هغه دقیقاً هماغه ثبتوي — د کابل د یوې ښوونځي نجلۍ کیسه، د هغه کال په پنځو کې نومول شوې.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Deborah Ellis based The Breadwinner on several months of interviews with women and girls in Afghan refugee camps in Pakistan.',
          fa: 'دبورا الیس «نان‌آور» را بر چند ماه گفتگو با زنان و دختران در اردوگاه‌های مهاجران افغان در پاکستان بنا کرد.',
          ps: 'ډېبورا اېلیس «ډوډۍ راوړونکی» په پاکستان کې د افغان کډوالو په کمپونو کې له ښځو او نجونو سره د څو میاشتو مرکو پر بنسټ جوړ کړ.',
        },
        source: 'The Breadwinner — research record',
      },
      {
        text: {
          en: 'All royalties from the book go to Right to Learn Afghanistan, supporting education for Afghan women and children.',
          fa: 'همهٔ حق‌التألیف کتاب به «حق آموختن افغانستان» می‌رود، پشتیبان آموزش زنان و کودکان افغان.',
          ps: 'د کتاب ټول حق‌التألیف «د افغانستان د زده‌کړې حق» ته ځي، د افغان ښځو او ماشومانو د زده‌کړې ملاتړی.',
        },
        source: 'Groundwood Books (publisher)',
      },
      {
        text: {
          en: 'Cartoon Saloon’s film was nominated for Best Animated Feature at the 90th Academy Awards; the nominations were announced on 23 January 2018.',
          fa: 'فیلم کارتون سالون نامزد بهترین انیمیشن بلند در نودمین جوایز اسکار شد؛ نامزدها در ۲۳ ژانویهٔ ۲۰۱۸ اعلام شدند.',
          ps: 'د کارټون سالون فلم د اسکار په نوي یمو جوایزو کې د غوره انیمېشن فیچر نوماند شو؛ نوماندان د ۲۰۱۸ د جنورۍ په ۲۳مه اعلان شول.',
        },
        source: 'Screen Ireland (Irish Film Board)',
      },
    ],
    sources: [
      { label: 'Groundwood Books — The Breadwinner, publisher’s description (movie tie-in edition, 2017)', url: 'https://www.betterworldbooks.com/product/detail/9781773060712' },
      { label: 'Screen Ireland — “The Breadwinner” lands an Academy Award nomination', url: 'https://www.screenireland.ie/news/the-ifb-congratulates-nora-twomeys-the-breadwinner-as-cartoon-saloon-land-t' },
    ],
    credits: ['Photo: a baker among the naan stacks in his Kabul shop window — Steve Evans, CC BY 2.0, via Wikimedia Commons.'],
    related: ['the-kite-runner', 'the-chaadaree', 'rahimi-and-hashimi'],
  },
  {
    slug: 'kiplings-kafiristan',
    sections: [
      {
        heading: { en: 'A 22-year-old journalist’s tale', fa: 'داستان یک روزنامه‌نگار ۲۲ساله', ps: 'د یوه ۲۲ کلن خبریال کیسه' },
        body: [
          {
            en: '“The Man Who Would Be King” first appeared in The Phantom Rickshaw and other Eerie Tales, published by Wheelers of Allahabad in 1888 as the fifth volume of the Indian Railway Library; Kipling collected it in Wee Willie Winkie in 1895 (the Kipling Society’s Readers’ Guide).',
            fa: '«مردی که پادشاه می‌شد» نخست در «ریکشای شبح و داستان‌های وهم‌انگیز دیگر» درآمد، منتشرشده از سوی ویلرز الله‌آباد در ۱۸۸۸ به‌عنوان پنجمین جلد کتابخانهٔ راه‌آهن هند؛ کیپلینگ آن را در ۱۸۹۵ در «وی ویلی وینکی» گرد آورد (راهنمای خوانندگان انجمن کیپلینگ).',
            ps: '«هغه سړی چې پاچا کېده» لومړی په «شبح ریکشا او نورو وېروونکو کیسو» کې راووت، چې د ویلرز الله‌آباد له خوا په ۱۸۸۸ کې د هند رېل‌پټلۍ کتابتون د پنځم ټوک په توګه خپور شو؛ کیپلینګ هغه په ۱۸۹۵ کې په «وي ویلي وینکي» کې راټول کړ (د کیپلینګ ټولنې د لوستونکو لارښود).',
          },
          {
            en: 'Its heroes announce the plan plainly: Daniel Dravot and Peachey Carnehan are off to Kafiristan, in the mountains of Afghanistan, to make themselves kings. For a while, astonishingly, they do.',
            fa: 'قهرمانانش نقشه را آشکارا اعلام می‌کنند: دانیل دراووت و پیچی کارنهان راهی کافرستان‌اند، در کوه‌های افغانستان، تا خود را پادشاه کنند. و مدتی، شگفتا، می‌کنند.',
            ps: 'اتلان یې پلان ښکاره اعلانوي: ډانیل ډراووټ او پیچي کارنهان کافرستان ته روان دي، د افغانستان په غرونو کې، چې ځانونه پاچاهان کړي. او یو مهال، په حیرانۍ سره، کوي یې.',
          },
        ],
      },
      {
        heading: { en: 'The real country, the real adventurer', fa: 'کشور واقعی، ماجراجوی واقعی', ps: 'رښتینی هېواد، رښتینی ماجراجو' },
        body: [
          {
            en: 'Kafiristan was real — never a clearly drawn country, but a region sprawled across the Hindu Kush. The part under Afghan rule was invaded, forcibly converted to Islam and renamed Nuristan in 1895 (the Society, quoting Omer Tarin).',
            fa: 'کافرستان واقعی بود — هرگز کشوری با مرز روشن نبود، اما منطقه‌ای بود پهن‌شده بر هندوکش. بخشی که زیر فرمان افغانستان بود در ۱۸۹۵ مورد هجوم قرار گرفت، به زور به اسلام گروانده شد و نورستان نام گرفت (انجمن، به نقل از عمر ترین).',
            ps: 'کافرستان رښتینی و — هېڅکله په روښانه پوله هېواد نه و، خو پر هندوکش خپره سیمه وه. هغه برخه چې د افغانستان تر واک لاندې وه په ۱۸۹۵ کې ونیول شوه، په زور اسلام ته واړول شوه او نورستان ونومول شوه (ټولنه، د عمر ترین په حواله).',
          },
          {
            en: 'Behind the tale stands a real man: Josiah Harlan (1799–1871), “Prince of Ghor,” an American adventurer who went to Afghanistan and the Punjab and won his princely title there (the Society). Kipling never saw Kafiristan; Harlan had lived the life his kings only dream of.',
            fa: 'پشت داستان مردی واقعی ایستاده است: جوزایا هارلان (۱۷۹۹–۱۸۷۱)، «شاهزادهٔ غور»، ماجراجوی امریکایی که به افغانستان و پنجاب رفت و لقب شاهزادگی‌اش را آن‌جا برد (انجمن). کیپلینگ هرگز کافرستان را ندید؛ هارلان همان زندگی را زیسته بود که پادشاهانش تنها خوابش را می‌دیدند.',
            ps: 'د کیسې شاته رښتینی سړی ولاړ دی: جوزایا هارلان (۱۷۹۹–۱۸۷۱)، «د غور شاهزاده»، امریکایي ماجراجو چې افغانستان او پنجاب ته لاړ او خپل شاهزاده لقب یې هلته وګاټه (ټولنه). کیپلینګ هېڅکله کافرستان ونه لیده؛ هارلان هماغه ژوند کړی و چې د هغه پاچاهانو یوازې خوب لیده.',
          },
        ],
      },
      {
        heading: { en: 'Gods who bleed', fa: 'خدایانی که خون می‌ریزند', ps: 'هغه خدایان چې وینه تویوي' },
        body: [
          {
            en: 'The fall turns on a bite. Dravot tries to take a wife; terrified, she bites him until he bleeds — and the priests see that he is “not a God nor a Devil, but only a man.” The kingdom built on godhood ends in a day.',
            fa: 'سقوط بر یک گاز می‌چرخد. دراووت می‌کوشد زنی بگیرد؛ زن وحشت‌زده او را چنان گاز می‌گیرد که خون می‌ریزد — و کاهنان می‌بینند که او «نه خدا و نه شیطان، تنها یک انسان» است. پادشاهی ساخته بر خدایی در یک روز پایان می‌یابد.',
            ps: 'لوېدنه پر یوه چیچلو څرخېږي. ډراووټ هڅه کوي ښځه واخلي؛ وېرېدلې هغه دومره چیچي چې وینه تویوي — او کاهنان ویني چې هغه «نه خدای دی او نه شیطان، یوازې یو انسان» دی. پر خدایۍ جوړه پاچاهي په یوه ورځ پای ته رسېږي.',
          },
          {
            en: 'In 1975 John Huston filmed the tale with Sean Connery, Michael Caine and Christopher Plummer as Kipling himself (the Society’s filmography) — and Kafiristan, by then eighty years renamed, entered the world’s imagination for good.',
            fa: 'در ۱۹۷۵ جان هیوستن داستان را با شان کانری، مایکل کین و کریستوفر پلامر در نقش خود کیپلینگ فیلم کرد (فیلم‌شناسی انجمن) — و کافرستان، که تا آن زمان هشتاد سال بود نام عوض کرده بود، برای همیشه وارد خیال جهان شد.',
            ps: 'په ۱۹۷۵ کې جان هیوسټن کیسه له شان کانري، مایکل کین او کریسټوفر پلامر سره د خپله کیپلینګ په رول کې فلم کړه (د ټولنې فلم‌پېژندنه) — او کافرستان، چې تر هغه مهاله یې اتیا کاله نوم بدل شوی و، د تل لپاره د نړۍ خیال ته ننوت.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: '“The Man Who Would Be King” first appeared in The Phantom Rickshaw (Allahabad, 1888) and was collected in Wee Willie Winkie (1895).',
          fa: '«مردی که پادشاه می‌شد» نخست در «ریکشای شبح» (الله‌آباد، ۱۸۸۸) درآمد و در «وی ویلی وینکی» (۱۸۹۵) گرد آمد.',
          ps: '«هغه سړی چې پاچا کېده» لومړی په «شبح ریکشا» (الله‌آباد، ۱۸۸۸) کې راووت او په «وي ویلی وینکي» (۱۸۹۵) کې راټول شو.',
        },
        source: 'The Kipling Society — Readers’ Guide',
      },
      {
        text: {
          en: 'Kafiristan’s Afghan part was renamed Nuristan after its conquest and forced conversion in 1895.',
          fa: 'بخش افغان کافرستان پس از فتح و گرویدن اجباری‌اش در ۱۸۹۵ نورستان نام گرفت.',
          ps: 'د کافرستان افغان برخه له فتح او جبري بدلېدو وروسته په ۱۸۹۵ کې نورستان ونومول شوه.',
        },
        source: 'The Kipling Society — Readers’ Guide',
      },
      {
        text: {
          en: 'The tale’s living model, Josiah Harlan (1799–1871), was an American adventurer who held the title Prince of Ghor.',
          fa: 'الگوی زندهٔ داستان، جوزایا هارلان (۱۷۹۹–۱۸۷۱)، ماجراجوی امریکایی بود که لقب شاهزادهٔ غور را داشت.',
          ps: 'د کیسې ژوندی نمونه، جوزایا هارلان (۱۷۹۹–۱۸۷۱)، امریکایي ماجراجو و چې د غور شاهزاده لقب یې درلود.',
        },
        source: 'The Kipling Society — Readers’ Guide',
      },
    ],
    sources: [
      { label: 'The Kipling Society — Readers’ Guide: “The Man Who Would Be King”', url: 'https://www.kiplingsociety.co.uk/readers-guide/rg_wouldbeking1.htm' },
    ],
    credits: ['Photo: the Parun valley in Nuristan — the country Kipling called Kafiristan — Nuristani.com (Nuristaniofficial), CC BY 4.0, via Wikimedia Commons.'],
    related: ['nuristan-conversion', 'newby-and-thesiger', 'nuristan-carved-houses'],
  },
  {
    slug: 'micheners-caravans',
    sections: [
      {
        heading: { en: 'Just after the war', fa: 'درست پس از جنگ', ps: 'له جګړې سمدستي وروسته' },
        body: [
          {
            en: 'The novel opens in the years after World War II. A young American woman living in Afghanistan suddenly and mysteriously disappears, leaving a distraught family an ocean away (the publisher’s description).',
            fa: 'رمان در سال‌های پس از جنگ جهانی دوم آغاز می‌شود. زن جوان امریکایی که در افغانستان زندگی می‌کند ناگهان و رازآلود ناپدید می‌شود، و خانواده‌ای پریشان را در آن سوی اقیانوس می‌گذارد (توصیف ناشر).',
            ps: 'ناول د دویمې نړیوالې جګړې په وروسته کلونو کې پیلېږي. یوه ځوانه امریکایۍ چې په افغانستان کې ژوند کوي ناڅاپه او پټه ورکېږي، او یوه اندېښمنه کورنۍ د سمندر ها غاړې پرېږدي (د خپرونکي تشریح).',
          },
          {
            en: 'A military man is given the dangerous assignment: find her, and return her to her family. The search becomes the reader’s road — a journey across the whole country in the last years before the modern wars.',
            fa: 'به مردی نظامی مأموریتی خطرناک داده می‌شود: او را بیاب و به خانواده‌اش بازگردان. جستجو راه خواننده می‌شود — سفری در سراسر کشور در واپسین سال‌های پیش از جنگ‌های نوین.',
            ps: 'یوه پوځي سړي ته خطرناک ماموریت ورکول کېږي: هغه ومومه او خپلې کورنۍ ته یې راستنه کړه. پلټنه د لوستونکي لاره کېږي — په ټول هېواد کې سفر، د نویو جګړو په وروستیو مخکې کلونو کې.',
          },
        ],
      },
      {
        heading: { en: '1963: a novel of Afghanistan', fa: '۱۹۶۳: رمانی از افغانستان', ps: '۱۹۶۳: د افغانستان یو ناول' },
        body: [
          {
            en: 'Random House published Caravans in 1963 — 341 pages, carrying the subtitle its author’s publishers put on the edition: “A Novel of Afghanistan.” James A. Michener was America’s chronicler of whole lands, and this land got a volume of its own.',
            fa: 'رندوم هاوس «کاروان‌ها» را در ۱۹۶۳ منتشر کرد — ۳۴۱ صفحه، با زیرعنوانی که ناشرانش بر چاپ گذاشتند: «رمانی از افغانستان». جیمز ا. میچنر وقایع‌نگار امریکا از سرزمین‌های کامل بود، و این سرزمین جلدی از آن خود گرفت.',
            ps: 'رنډوم هاوس «کاروانونه» په ۱۹۶۳ کې خپاره کړل — ۳۴۱ مخونه، له هغه فرعي سرلیک سره چې خپرونکو یې پر چاپ ایښی و: «د افغانستان یو ناول». جېمز ا. میچنر د امریکا د بشپړو خاورو وقایع‌لیکونکی و، او دې خاورې خپل ټوک واخیست.',
          },
          {
            en: 'The publisher’s pitch promises a book that “captures the tension of the postwar period, the sweep of Afghanistan’s remarkable history.” The pitch is itself a document: this is how Afghanistan was sold to American readers in 1963.',
            fa: 'تبلیغ ناشر کتابی را وعده می‌دهد که «تنش دورهٔ پساجنگ و گسترهٔ تاریخ شگفت افغانستان را می‌گیرد». خود تبلیغ سندی است: افغانستان در ۱۹۶۳ چنین به خوانندگان امریکایی فروخته می‌شد.',
            ps: 'د خپرونکي تبلیغ د داسې کتاب ژمنه کوي چې «د جګړې وروسته دورې کړکېچ او د افغانستان د حیرانونکي تاریخ پراخوالی نیسي». خپله تبلیغ یو سند دی: افغانستان په ۱۹۶۳ کې امریکایي لوستونکو ته داسې پلورل کېده.',
          },
        ],
      },
      {
        heading: { en: 'The Afghanistan America read', fa: 'افغانستانی که امریکا خواند', ps: 'هغه افغانستان چې امریکا ولوست' },
        body: [
          {
            en: 'For a generation of American readers, this novel was Afghanistan — its caravans and deserts, its tribes and towns, arriving between hard covers decades before the country filled their television screens.',
            fa: 'برای یک نسل از خوانندگان امریکایی، این رمان خود افغانستان بود — کاروان‌ها و بیابان‌هایش، قبیله‌ها و شهرهایش، که میان جلدهای سخت رسیدند، دهه‌ها پیش از آن‌که کشور پرده‌های تلویزیون‌شان را پر کند.',
            ps: 'د امریکایي لوستونکو یو نسل ته دا ناول خپله افغانستان و — کاروانونه او دښتې یې، قبیلې او ښارونه یې، چې په کلکو پوښونو کې راورسېدل، لسیزې مخکې تر دې چې هېواد یې د تلویزیون پردې ډکې کړي.',
          },
          {
            en: 'Random House still sells the book with the same words. Read today, Caravans is two things at once: a story of a search, and a photograph of the moment just before everything changed.',
            fa: 'رندوم هاوس هنوز کتاب را با همان واژه‌ها می‌فروشد. «کاروان‌ها» امروز دو چیز است در یک آن: داستان یک جستجو، و عکسی از لحظهٔ درست پیش از آن‌که همه چیز دگرگون شود.',
            ps: 'رنډوم هاوس لا هم کتاب په هماغو خبرو پلوري. «کاروانونه» نن په یو وخت دوه څېزونه دي: د یوې پلټنې کیسه، او د هغې شېبې انځور چې هر څه بدل شول.',
          },
        ],
      },
    ],
    facts: [
      {
        text: {
          en: 'Caravans — subtitled “A Novel of Afghanistan” — was first published by Random House in 1963, in 341 pages.',
          fa: '«کاروان‌ها» — با زیرعنوان «رمانی از افغانستان» — نخست در ۱۹۶۳ از سوی رندوم هاوس منتشر شد، در ۳۴۱ صفحه.',
          ps: '«کاروانونه» — په «د افغانستان یو ناول» فرعي سرلیک — لومړی په ۱۹۶۳ کې د رنډوم هاوس له خوا خپاره شول، په ۳۴۱ مخونو کې.',
        },
        source: 'Random House — via Google Books',
      },
      {
        text: {
          en: 'Its plot follows a military man sent to find a young American woman who has disappeared in postwar Afghanistan.',
          fa: 'داستانش مردی نظامی را دنبال می‌کند که فرستاده شده زن جوان امریکایی ناپدیدشده در افغانستان پساجنگ را بیابد.',
          ps: 'کیسه یې یو پوځي سړی تعقیبوي چې د جګړې وروسته افغانستان کې د ورکې شوې ځوانې امریکایۍ موندلو ته لېږل شوی.',
        },
        source: 'Random House — publisher’s description',
      },
      {
        text: {
          en: 'The publisher describes the novel as capturing “the sweep of Afghanistan’s remarkable history.”',
          fa: 'ناشر رمان را چنین توصیف می‌کند که «گسترهٔ تاریخ شگفت افغانستان را می‌گیرد».',
          ps: 'خپرونکی ناول داسې تشریح کوي چې «د افغانستان د حیرانونکي تاریخ پراخوالی نیسي».',
        },
        source: 'Random House — publisher’s description',
      },
    ],
    sources: [
      { label: 'Random House — Caravans (1963 edition record, via Google Books)', url: 'https://www.google.com.br/books/edition/_/ewpbAAAAMAAJ' },
      { label: 'Random House — Caravans catalogue record (“A Novel of Afghanistan”)', url: 'https://books.google.hn/books?id=-QFbAAAAMAAJ' },
    ],
    credits: ['Photo: a camel caravan crossing the Bamiyan valley, seen from the Buddha niches — Wendy Tanner, CC BY 2.0, via Wikimedia Commons.'],
    related: ['robert-byron', 'rory-stewart', 'kiplings-kafiristan'],
  },

];
