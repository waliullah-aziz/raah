// «About Afghanistan» — the record books: honours the world has
// given this country and its people, verified one by one in
// library-research/16-world-records-awards.md, plus the wave-3
// additions verified in 20-wave3-verified-bank.md (the Osama
// Golden Globe at the head of the table, the Laureus award, the
// Mujeeb and extra Rashid Khan Guinness lines, and the national
// Geographical Indications row in that file's corrected framing —
// Afghanistan's own GI system, documented by FAO, never
// "FAO-designated"). ONLY those files' verified sets live here —
// file 16's could-not-verify list (carpet exhibition prizes of
// 1851/1873, a "Berlin 2007" prize, saffron as an official title,
// a buzkashi UNESCO listing, a Memory of the World inscription,
// pomegranate and pine-nut records) is excluded on purpose, and
// the saffron row carries the file's own nuance: a Herat company's
// product won the Taste Institute's Superior Taste Award ten years
// running; "world's best" is how Afghan and regional media report
// that streak — the row says exactly that.
import type { L3 } from './types';

export type RecordKind = 'world-record' | 'unesco' | 'olympic' | 'award' | 'discovery' | 'first';

export interface RecordRow {
  honour: L3;
  /** What kind of honour this is (owner corrections, 2026-11-28, audit
   *  A6) — assigned from the record's own giver and source, so the page
   *  can group the table under quiet kind heads. */
  kind: RecordKind;
  who: L3;
  /** Display year — language-neutral figures. */
  year: string;
  /** The body that gave it (name only; org names are not translated). */
  giver: string;
  source: { label: string; url?: string };
}

const UNESCO_ICH = 'UNESCO — Representative List of the Intangible Cultural Heritage of Humanity';

export const RECORDS: RecordRow[] = [
  {
    honour: {
      en: 'Won the Golden Globe for Best Motion Picture – Non-English Language — Afghanistan’s first Golden Globe',
      fa: 'جایزهٔ گلدن گلوب بهترین فیلم غیرانگلیسی‌زبان را برد — نخستین گلدن گلوب افغانستان',
      ps: 'د ګولډن ګلوب د غوره غیر انګلیسي ژبې فلم جایزه یې وګټله — د افغانستان لومړی ګولډن ګلوب',
    },
    who: {
      en: '“Osama” (2003), a film by Siddiq Barmak',
      fa: '«اسامه» (۲۰۰۳)، فیلمی از صدیق برمک',
      ps: '«اسامه» (۲۰۰۳)، د صدیق برمک فلم',
    },
    kind: 'award',
    year: '2004',
    giver: 'Golden Globes',
    source: { label: 'Golden Globes — Siddiq Barmak (the Globes’ own database)', url: 'https://goldenglobes.com/person/siddiq-barmak/' },
  },
  {
    honour: {
      en: 'Inscribed on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity — filed by Afghanistan alone',
      fa: 'در فهرست نمایندهٔ میراث فرهنگی ناملموس بشریت یونسکو ثبت شد — با پرونده‌ای تنها از افغانستان',
      ps: 'د یونسکو د بشریت د ناملموس کلتوري میراث په استازي نوملړ کې ثبت شو — یوازې د افغانستان په دوسیه',
    },
    who: {
      en: 'Behzad’s style of miniature painting',
      fa: 'سبک بهزاد در هنر مینیاتور',
      ps: 'د مینیاتور په هنر کې د بهزاد سبک',
    },
    kind: 'unesco',
    year: '2025',
    giver: 'UNESCO',
    source: { label: `${UNESCO_ICH} — entry 02135`, url: 'https://ich.unesco.org/en/RL/art-of-behzad-miniature-02135' },
  },
  {
    honour: {
      en: 'Inscribed on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity (joint file: Afghanistan, Iran, Tajikistan, Uzbekistan)',
      fa: 'در فهرست نمایندهٔ میراث فرهنگی ناملموس بشریت یونسکو ثبت شد (پروندهٔ مشترک: افغانستان، ایران، تاجیکستان، ازبکستان)',
      ps: 'د یونسکو د بشریت د ناملموس کلتوري میراث په استازي نوملړ کې ثبت شو (ګډه دوسیه: افغانستان، ایران، تاجیکستان، اوزبکستان)',
    },
    who: {
      en: 'The art of crafting and playing the rubab',
      fa: 'هنر ساختن و نواختن رباب',
      ps: 'د رباب د جوړولو او غږولو هنر',
    },
    kind: 'unesco',
    year: '2024',
    giver: 'UNESCO',
    source: { label: `${UNESCO_ICH} — entry 02143`, url: 'https://ich.unesco.org/en/RL/02143' },
  },
  {
    honour: {
      en: 'Inscribed on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity (multinational file, extended in 2024)',
      fa: 'در فهرست نمایندهٔ میراث فرهنگی ناملموس بشریت یونسکو ثبت شد (پروندهٔ چندملیتی، در ۲۰۲۴ گسترش یافت)',
      ps: 'د یونسکو د بشریت د ناملموس کلتوري میراث په استازي نوملړ کې ثبت شو (څو مليتي دوسیه، په ۲۰۲۴ کې وغځېده)',
    },
    who: {
      en: 'Nowruz, the New Year festival',
      fa: 'نوروز، جشن سال نو',
      ps: 'نوروز، د نوي کال جشن',
    },
    kind: 'unesco',
    year: '2016',
    giver: 'UNESCO',
    source: { label: 'UNESCO Silk Roads — Nowruz' },
  },
  {
    honour: {
      en: 'Inscribed on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity (with Iran)',
      fa: 'در فهرست نمایندهٔ میراث فرهنگی ناملموس بشریت یونسکو ثبت شد (با ایران)',
      ps: 'د یونسکو د بشریت د ناملموس کلتوري میراث په استازي نوملړ کې ثبت شو (له ایران سره)',
    },
    who: {
      en: 'Yaldā/Chella, the longest night of the year',
      fa: 'یلدا/چله، طولانی‌ترین شب سال',
      ps: 'یلدا/چله، د کال تر ټولو اوږده شپه',
    },
    kind: 'unesco',
    year: '2022',
    giver: 'UNESCO',
    source: { label: `${UNESCO_ICH} — entry 01877`, url: 'https://ich.unesco.org/en/RL/01877' },
  },
  {
    honour: {
      en: 'Inscribed on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity (seven-country file)',
      fa: 'در فهرست نمایندهٔ میراث فرهنگی ناملموس بشریت یونسکو ثبت شد (پروندهٔ هفت کشور)',
      ps: 'د یونسکو د بشریت د ناملموس کلتوري میراث په استازي نوملړ کې ثبت شو (د اوو هېوادونو دوسیه)',
    },
    who: {
      en: 'Sericulture and the traditional production of silk for weaving',
      fa: 'پرورش کرم ابریشم و تولید سنتی ابریشم برای بافندگی',
      ps: 'د ورېښمو چینجي روزنه او د اوبدلو لپاره د ورېښمو دودیز تولید',
    },
    kind: 'unesco',
    year: '2022',
    giver: 'UNESCO',
    source: { label: `${UNESCO_ICH} — entry 01890`, url: 'https://ich.unesco.org/en/RL/sericulture-and-traditional-production-of-silk-for-weaving-01890?RL=01890' },
  },
  {
    honour: {
      en: 'Inscribed on the UNESCO World Heritage List — Afghanistan’s first',
      fa: 'در فهرست میراث جهانی یونسکو ثبت شد — نخستین در افغانستان',
      ps: 'د یونسکو په نړیوال میراث نوملړ کې ثبت شو — په افغانستان کې لومړی',
    },
    who: {
      en: 'The Minaret and archaeological remains of Jam',
      fa: 'منار و بقایای باستانی جام',
      ps: 'د جام څلی او لرغوني پاتې شوني',
    },
    kind: 'unesco',
    year: '2002',
    giver: 'UNESCO',
    source: { label: 'UNESCO World Heritage Centre — site 211', url: 'https://whc.unesco.org/en/list/211' },
  },
  {
    honour: {
      en: 'Inscribed on the UNESCO World Heritage List',
      fa: 'در فهرست میراث جهانی یونسکو ثبت شد',
      ps: 'د یونسکو په نړیوال میراث نوملړ کې ثبت شو',
    },
    who: {
      en: 'The cultural landscape and archaeological remains of the Bamiyan Valley',
      fa: 'چشم‌انداز فرهنگی و بقایای باستانی درهٔ بامیان',
      ps: 'د بامیانو درې کلتوري منظره او لرغوني پاتې شوني',
    },
    kind: 'unesco',
    year: '2003',
    giver: 'UNESCO',
    source: { label: 'UNESCO World Heritage Centre — site 208', url: 'https://whc.unesco.org/en/list/208' },
  },
  {
    honour: {
      en: 'Named a UNESCO Creative City of Crafts and Folk Art',
      fa: 'شهر خلاق صنایع دستی و هنرهای مردمی یونسکو نام گرفت',
      ps: 'د یونسکو د لاسي صنایعو او ولسي هنرونو خلاق ښار ونومول شو',
    },
    who: { en: 'Bamiyan', fa: 'بامیان', ps: 'بامیان' },
    kind: 'unesco',
    year: '2017',
    giver: 'UNESCO Creative Cities Network',
    source: { label: 'UNESCO — Creative Cities: Bamyan', url: 'https://www.unesco.org/en/creative-cities/bamyan' },
  },
  {
    honour: {
      en: 'Joined the UNESCO Global Network of Learning Cities',
      fa: 'به شبکهٔ جهانی شهرهای یادگیرندهٔ یونسکو پیوست',
      ps: 'د یونسکو د زده کړې ښارونو په نړیواله شبکه کې شامل شو',
    },
    who: { en: 'Bamiyan', fa: 'بامیان', ps: 'بامیان' },
    kind: 'unesco',
    year: '2018',
    giver: 'UNESCO Institute for Lifelong Learning',
    source: { label: 'UNESCO Institute for Lifelong Learning — Learning Cities', url: 'https://uil.unesco.org/' },
  },
  {
    honour: {
      en: 'Olympic bronze medal, Beijing — Afghanistan’s first Olympic medal',
      fa: 'مدال برنز المپیک، پکن — نخستین مدال المپیک افغانستان',
      ps: 'د المپیک برونز مډال، بیجینګ — د افغانستان لومړی المپیک مډال',
    },
    who: {
      en: 'Rohullah Nikpai, taekwondo',
      fa: 'روح‌الله نیکپای، تکواندو',
      ps: 'روح الله نیکپای، تکواندو',
    },
    kind: 'olympic',
    year: '2008',
    giver: 'International Olympic Committee',
    source: { label: 'Olympics.com — Rohullah Nikpai', url: 'https://www.olympics.com/en/athletes/rohullah-nikpai' },
  },
  {
    honour: {
      en: 'Olympic bronze medal, London — still Afghanistan’s only Olympic medals',
      fa: 'مدال برنز المپیک، لندن — هنوز تنها مدال‌های المپیک افغانستان',
      ps: 'د المپیک برونز مډال، لندن — اوس هم د افغانستان یوازېني المپیک مډالونه',
    },
    who: {
      en: 'Rohullah Nikpai, taekwondo',
      fa: 'روح‌الله نیکپای، تکواندو',
      ps: 'روح الله نیکپای، تکواندو',
    },
    kind: 'olympic',
    year: '2012',
    giver: 'International Olympic Committee',
    source: { label: 'Olympics.com — Rohullah Nikpai', url: 'https://www.olympics.com/en/athletes/rohullah-nikpai' },
  },
  {
    honour: {
      en: 'World record: fastest bowler to 100 wickets in One-Day Internationals — 44 matches',
      fa: 'رکورد جهانی: سریع‌ترین توپ‌انداز تا ۱۰۰ ویکت در مسابقات یک‌روزهٔ بین‌المللی — ۴۴ بازی',
      ps: 'نړیوال رېکارډ: په یو ورځنیو نړیوالو لوبو کې ۱۰۰ ویکټو ته تر ټولو ګړندی توپ اچوونکی — ۴۴ لوبې',
    },
    who: { en: 'Rashid Khan, cricket', fa: 'رشید خان، کریکت', ps: 'رشید خان، کرکټ' },
    kind: 'world-record',
    year: '2018',
    giver: 'Guinness World Records',
    source: {
      label: 'Guinness World Records — Fastest bowler to take 100 wickets in One-Day Internationals',
      url: 'https://www.guinnessworldrecords.com/world-records/448555-fastest-bowler-to-take-100-wickets-in-one-day-internationals',
    },
  },
  {
    honour: {
      en: 'Named ICC Men’s T20I Cricketer of the Decade',
      fa: 'بهترین کریکت‌باز مردان T20I دهه از سوی ICC نام گرفت',
      ps: 'د ICC لخوا د لسیزې د نارینه T20I غوره کرکټر ونومول شو',
    },
    who: { en: 'Rashid Khan, cricket', fa: 'رشید خان، کریکت', ps: 'رشید خان، کرکټ' },
    kind: 'award',
    year: '2020',
    giver: 'ICC — International Cricket Council',
    source: { label: 'ICC — The ICC Awards of the Decade winners announced', url: 'https://www.icc-cricket.com/media-releases/the-icc-awards-of-the-decade-winners-announced' },
  },
  {
    honour: {
      en: 'Granted Full Membership of the ICC — cricket’s top table',
      fa: 'عضویت کامل ICC را گرفت — میز بزرگ کریکت جهان',
      ps: 'د ICC بشپړ غړیتوب یې ترلاسه کړ — د کرکټ تر ټولو لوړه کچه',
    },
    who: {
      en: 'Afghanistan’s national cricket team',
      fa: 'تیم ملی کریکت افغانستان',
      ps: 'د افغانستان د کرکټ ملي لوبډله',
    },
    kind: 'first',
    year: '2017',
    giver: 'ICC — International Cricket Council',
    source: { label: 'ICC — International Cricket Council', url: 'https://www.icc-cricket.com/' },
  },
  {
    honour: {
      en: 'Received the Laureus Spirit of Sport Award, after qualifying for the Cricket World Cup for the first time',
      fa: 'جایزهٔ «روح ورزش» لوریوس را گرفت، پس از نخستین راه‌یابی‌اش به جام جهانی کریکت',
      ps: 'د لوریوس «د لوبې روح» جایزه یې ترلاسه کړه، کرکټ نړیوال جام ته له لومړي ځل لار موندلو وروسته',
    },
    who: {
      en: 'Afghanistan’s national cricket team',
      fa: 'تیم ملی کریکت افغانستان',
      ps: 'د افغانستان د کرکټ ملي لوبډله',
    },
    kind: 'award',
    year: '2014',
    giver: 'Laureus World Sports Awards',
    source: { label: 'Laureus — Afghanistan Cricket Team wins Spirit of Sport Award', url: 'https://www.laureus.com/news/afghanistan-cricket-team-wins-spirit-of-sport-award' },
  },
  {
    honour: {
      en: 'World record: youngest player to take five wickets in a One-Day International — 16 years 325 days, five wickets for 50 runs against Zimbabwe in Sharjah',
      fa: 'رکورد جهانی: جوان‌ترین بازیکنی که در یک مسابقهٔ یک‌روزهٔ بین‌المللی پنج ویکت گرفت — ۱۶ سال و ۳۲۵ روز، پنج ویکت در برابر زیمبابوه در شارجه',
      ps: 'نړیوال رېکارډ: تر ټولو ځوان لوبغاړی چې په یوه ورځنۍ نړیواله لوبه کې یې پنځه ویکټې واخیستې — ۱۶ کاله ۳۲۵ ورځې، په شارجه کې د زمبابوې پر وړاندې پنځه ویکټې د ۵۰ منډو په بدل کې.',
    },
    who: { en: 'Mujeeb Ur Rahman, cricket', fa: 'مجیب‌الرحمن، کریکت', ps: 'مجیب الرحمن، کرکټ' },
    kind: 'world-record',
    year: '2018',
    giver: 'Guinness World Records',
    source: {
      label: 'Guinness World Records — Youngest player to take five wickets in a One-Day International',
      url: 'https://www.guinnessworldrecords.com/world-records/542056-youngest-player-to-take-five-wickets-in-a-one-day-international',
    },
  },
  {
    honour: {
      en: 'World record: youngest international captain — 19 years 165 days, against Scotland at Bulawayo. Guinness also credits him with the most international wickets taken by a teenager: 176',
      fa: 'رکورد جهانی: جوان‌ترین کاپیتان بین‌المللی — ۱۹ سال و ۱۶۵ روز، در برابر اسکاتلند در بولاوایو. گینس همچنین بیشترین ویکت‌های بین‌المللیِ یک نوجوان را از آنِ او می‌داند: ۱۷۶',
      ps: 'نړیوال رېکارډ: تر ټولو ځوان نړیوال کپتان — ۱۹ کاله ۱۶۵ ورځې، په بولاوایو کې د سکاټلنډ پر وړاندې. ګینس همدارنګه د یوه ځوان لخوا تر ټولو ډېرې نړیوالې ویکټې د هغه بولي: ۱۷۶',
    },
    who: { en: 'Rashid Khan, cricket', fa: 'رشید خان، کریکت', ps: 'رشید خان، کرکټ' },
    kind: 'world-record',
    year: '2018',
    giver: 'Guinness World Records',
    source: {
      label: 'Guinness World Records — Youngest international cricket captain',
      url: 'https://www.guinnessworldrecords.com/world-records/548654-youngest-international-cricket-captain',
    },
  },
  {
    honour: {
      en: 'World record: youngest Test match captain — 20 years 350 days, against Bangladesh at Chattogram; he took 11 wickets in the match, and Afghanistan won it',
      fa: 'رکورد جهانی: جوان‌ترین کاپیتان مسابقهٔ تست — ۲۰ سال و ۳۵۰ روز، در برابر بنگلادش در چیتاگونگ؛ در همان مسابقه ۱۱ ویکت گرفت و افغانستان آن را برد',
      ps: 'نړیوال رېکارډ: تر ټولو ځوان د ټېسټ لوبې کپتان — ۲۰ کاله ۳۵۰ ورځې، په چټوګرام کې د بنګله دېش پر وړاندې؛ په هماغه لوبه کې یې ۱۱ ویکټې واخیستې او افغانستان هغه وګټله',
    },
    who: { en: 'Rashid Khan, cricket', fa: 'رشید خان، کریکت', ps: 'رشید خان، کرکټ' },
    kind: 'world-record',
    year: '2019',
    giver: 'Guinness World Records',
    source: {
      label: 'Guinness World Records — Youngest Test match captain',
      url: 'https://www.guinnessworldrecords.com/world-records/youngest-test-captain-crk-',
    },
  },
  {
    honour: {
      en: 'World record: most wickets in a T20 International career — 197 wickets in 118 matches, as of 16 October 2026 (Guinness’s count)',
      fa: 'رکورد جهانی: بیشترین ویکت در دوران بازی بین‌المللی T20 — ۱۹۷ ویکت در ۱۱۸ مسابقه، تا ۱۶ اکتبر ۲۰۲۶ (به شمارش گینس)',
      ps: 'نړیوال رېکارډ: په T20 نړیوال مسلک کې تر ټولو ډېرې ویکټې — ۱۹۷ ویکټې په ۱۱۸ لوبو کې، د ۲۰۲۶ د اکتوبر تر ۱۶مې (د ګینس په شمېر)',
    },
    who: { en: 'Rashid Khan, cricket', fa: 'رشید خان، کریکت', ps: 'رشید خان، کرکټ' },
    kind: 'world-record',
    year: '2026',
    giver: 'Guinness World Records',
    source: {
      label: 'Guinness World Records — Most wickets taken in a Twenty20 International career',
      url: 'https://www.guinnessworldrecords.com/world-records/87359-most-wickets-taken-in-a-twenty20-international-career-male',
    },
  },
  {
    honour: {
      en: 'Listed by Guinness World Records as the largest lapis lazuli mine in the world',
      fa: 'از سوی گینس بزرگ‌ترین معدن لاجورد جهان ثبت شده است',
      ps: 'د ګینس لخوا د نړۍ تر ټولو لوی د لاجوردو کان ثبت شوی',
    },
    who: {
      en: 'The Sar-e Sang mine, Badakhshan',
      fa: 'معدن سر سنگ، بدخشان',
      ps: 'د سر سنګ کان، بدخشان',
    },
    kind: 'world-record',
    year: '2015',
    giver: 'Guinness World Records',
    source: { label: 'Guinness World Records — Largest lapis lazuli mine', url: 'https://www.guinnessworldrecords.com/world-records/383472-largest-lapis-lazuli-mine' },
  },
  {
    honour: {
      en: 'Silver medal for courage at the FIRST Global robotics challenge, Washington DC',
      fa: 'مدال نقرهٔ شجاعت در چالش جهانی روباتیک FIRST در واشنگتن',
      ps: 'په واشنګټن کې د FIRST Global روبوټیک ننګونې کې د زړورتیا سپینو زرو مډال',
    },
    who: {
      en: 'The Afghan Dreamers, an all-girls robotics team',
      fa: '«رویاگران افغان»، تیم روباتیک دختران',
      ps: '«افغان ډریمرز»، د نجونو روبوټیک لوبډله',
    },
    kind: 'award',
    year: '2017',
    giver: 'FIRST Global',
    source: { label: 'FIRST Global', url: 'https://first.global/' },
  },
  {
    honour: {
      en: 'Won the Freemuse Award for freedom of musical expression, and closed the World Economic Forum at Davos with a concert',
      fa: 'جایزهٔ فری‌میوز برای آزادی بیان موسیقایی را برد و مجمع جهانی اقتصاد در داووس را با کنسرت به پایان رساند',
      ps: 'د موسیقۍ د بیان د آزادۍ فری میوز جایزه یې وګټله او په داووس کې یې د نړیوال اقتصادي فورم پای په کنسرټ وکړ',
    },
    who: {
      en: 'The Zohra Orchestra, Afghanistan’s first all-female orchestra',
      fa: 'ارکستر زهره، نخستین ارکستر تمام‌زن افغانستان',
      ps: 'زهره ارکسټرا، د افغانستان لومړۍ ټول ښځینه ارکسټرا',
    },
    kind: 'award',
    year: '2017',
    giver: 'Freemuse · World Economic Forum',
    source: { label: 'Freemuse', url: 'https://freemuse.org/' },
  },
  {
    honour: {
      en: 'Won the International Children’s Peace Prize, chosen from 165 nominees',
      fa: 'جایزهٔ بین‌المللی صلح کودکان را برد، از میان ۱۶۵ نامزد برگزیده شد',
      ps: 'د ماشومانو د سولې نړیواله جایزه یې وګټله، له ۱۶۵ نوماندانو څخه وټاکل شوه',
    },
    who: {
      en: 'Nila Ibrahimi, 17, for the rights of Afghan girls',
      fa: 'نیلا ابراهیمی، ۱۷ ساله، برای حقوق دختران افغان',
      ps: 'نیلا ابراهیمي، ۱۷ کلنه، د افغان نجونو د حقونو لپاره',
    },
    kind: 'award',
    year: '2024',
    giver: 'KidsRights',
    source: {
      label: 'KidsRights — International Children’s Peace Prize, meet the winners',
      url: 'https://www.kidsrights.org/what-we-do/young-changemakers/the-international-childrens-peace-prize/meet-the-winners/',
    },
  },
  {
    honour: {
      en: 'The “Hidden Treasures” exhibition toured the world’s great museums for fourteen years',
      fa: 'نمایشگاه «گنجینه‌های پنهان» چهارده سال در موزه‌های بزرگ جهان گشت',
      ps: 'د «پټو خزانو» نندارتون څوارلس کاله د نړۍ په لویو موزیمونو کې وګرځېد',
    },
    who: {
      en: 'The Bactrian gold of Tillya Tepe, from the National Museum of Afghanistan',
      fa: 'طلای باختری تپه‌طلا، از موزیم ملی افغانستان',
      ps: 'د طلا تپې باختري سره زر، د افغانستان له ملي موزیم څخه',
    },
    kind: 'first',
    year: '2006–2020',
    giver: 'National Geographic Society · the British Museum and partners',
    source: { label: 'The British Museum', url: 'https://www.britishmuseum.org/' },
  },
  {
    honour: {
      en: 'One Herat company’s saffron won the Superior Taste Award ten years in a row — a streak Afghan and regional media report as the world’s best saffron',
      fa: 'زعفران یک شرکت هراتی ده سال پیاپی جایزهٔ «طعم برتر» را برد — رشته‌ای که رسانه‌های افغانستان و منطقه آن را بهترین زعفران جهان گزارش می‌کنند',
      ps: 'د یوه هراتي شرکت زعفرانو لس کاله پرله پسې د «غوره خوند» جایزه وګټله — هغه لړۍ چې د افغانستان او سیمې رسنۍ یې د نړۍ غوره زعفران بولي',
    },
    who: {
      en: 'Herat saffron (International Taste Institute award streak, through the 2026 evaluations)',
      fa: 'زعفران هرات (رشتهٔ جایزهٔ انستیتوت بین‌المللی طعم، تا ارزیابی‌های ۲۰۲۶)',
      ps: 'د هرات زعفران (د نړیوال خوند انستیتوت د جایزو لړۍ، تر ۲۰۲۶ ارزونو پورې)',
    },
    kind: 'award',
    year: '2017–2026',
    giver: 'International Taste Institute, Brussels',
    source: { label: 'International Taste Institute', url: 'https://www.taste-institute.com/' },
  },
  {
    honour: {
      en: 'Protected names under Afghanistan’s own Geographical Indications system, set up in 2015 with FAO and EU support — three pilot products',
      fa: 'نام‌های حفاظت‌شده در نظام نشانه‌های جغرافیایی خود افغانستان، که در ۲۰۱۵ با پشتیبانی فائو و اتحادیهٔ اروپا ساخته شد — سه محصول آزمایشی',
      ps: 'د افغانستان په خپل جغرافیایي نښو نظام کې خوندي نومونه، چې په ۲۰۱۵ کې د FAO او اروپایي ټولنې په ملاتړ جوړ شو — درې ازمېښتي محصولات',
    },
    who: {
      en: 'Herat-Bastan saffron · Khost Spera Mosakhil pine nuts · Kandahar Arghandab pomegranates',
      fa: 'زعفران هرات‌باستان · چلغوزهٔ سپره مساخیل خست · انار ارغنداب قندهار',
      ps: 'د هرات-باستان زعفران · د خوست سپره مساخیل چلغوزه · د کندهار ارغنداب انار',
    },
    kind: 'first',
    year: '2015',
    giver: 'Afghanistan’s Geographical Indications system (ACBRIP) — documented by FAO',
    source: { label: 'FAO — One Country One Priority Product: Afghanistan', url: 'https://www.fao.org/one-country-one-priority-product/asia-pacific/afghanistan/en' },
  },
  {
    honour: {
      en: 'World record: 412 full-extension punches in one minute, wearing boxing gloves',
      fa: 'رکورد جهانی: ۴۱۲ مشت کامل در یک دقیقه، با دستکش بوکس',
      ps: 'نړیوال رېکارډ: په یوه دقیقه کې ۴۱۲ بشپړ سوکونه، د بوکس په دستکښو',
    },
    who: {
      en: 'Sulaiman Noor Ahmad, set in Aarhus, Denmark',
      fa: 'سلیمان نور احمد، در آرهوس دانمارک ثبت شد',
      ps: 'سلیمان نور احمد، په ډنمارک، آرهوس کې ثبت شو',
    },
    kind: 'world-record',
    year: '2024',
    giver: 'Guinness World Records',
    source: {
      label: 'Guinness World Records — Most full extension punches wearing boxing gloves in one minute',
      url: 'https://www.guinnessworldrecords.com/world-records/761928-most-full-extension-punches-wearing-boxing-gloves-in-one-minute',
    },
  },
  {
    honour: {
      en: 'First place for design at Domotex, the carpet trade’s great fair, in Istanbul',
      fa: 'مقام اول طراحی در دوموتکس، نمایشگاه بزرگ صنعت فرش، در استانبول',
      ps: 'په استانبول کې د غالیو د صنعت په لوی نندارتون، ډوموټکس، کې د ډیزاین لومړی مقام',
    },
    who: {
      en: 'An Afghan carpet by the Sediq Qureshi Company',
      fa: 'فرشی افغان از شرکت صدیق قریشی',
      ps: 'د صدیق قریشي شرکت یوه افغان غالۍ',
    },
    kind: 'award',
    year: '2026',
    giver: 'Domotex Istanbul',
    source: { label: 'Xinhua — english.news.cn', url: 'https://english.news.cn/' },
  },
  {
    honour: {
      en: 'Scientists analysing mid-7th-century murals in the Bamiyan caves identified drying oils in 12 of 50 caves studied — described by the research team’s leader as the earliest clear example of oil painting in the world',
      fa: 'دانشمندان در تحلیل نقاشی‌های دیواری اواسط سدهٔ هفتم در غارهای بامیان، در ۱۲ غار از ۵۰ غار بررسی‌شده روغن‌های خشک‌شونده یافتند — که رهبر گروه پژوهش آن را نخستین نمونهٔ روشن نقاشی روغنی در جهان خواند',
      ps: 'ساینسپوهانو د بامیان غارونو د اوومې پېړۍ د منځ دیوالي انځورونو په تحلیل کې، له ۵۰ څېړل شویو غارونو په ۱۲ کې وچېدونکي تېل وموندل — چې د څېړنې ډلې مشر یې په نړۍ کې د روغني انځورګرۍ لومړی څرګند مثال وباله',
    },
    who: {
      en: 'The cave painters of Bamiyan, identified by the European Synchrotron Radiation Facility team (2008)',
      fa: 'نقاشان غارهای بامیان، شناسایی‌شده از سوی گروه تأسیسات تابش سینکروترون اروپا (۲۰۰۸)',
      ps: 'د بامیان غار انځورګران، د اروپا سینکروټرون وړانګو مرکز ډلې له خوا پېژندل شوي (۲۰۰۸)',
    },
    kind: 'discovery',
    year: '2008',
    giver: 'European Synchrotron Radiation Facility (ESRF)',
    source: { label: 'ESRF — “Oldest Oil Paintings in the World Discovered in Afghanistan”', url: 'https://www.esrf.fr/home/news/spotlight/content-news/spotlight/oldest-oil-paintings-in-the-world-discovered-in-afghanistan.html' },
  },
  {
    honour: {
      en: 'More than 130,000 troops from 50 NATO and partner countries served under it at its peak — NATO’s own figure for the mission’s peak strength',
      fa: 'در اوجش بیش از ۱۳۰٬۰۰۰ سرباز از ۵۰ کشور ناتو و شریک زیر پرچمش خدمت کردند — رقم خود ناتو برای اوج نیروی مأموریت',
      ps: 'په اوج کې یې تر ۱۳۰٬۰۰۰ زیاتو سرتېرو له ۵۰ ناټو او شریکو هېوادونو څخه تر خپل بیرغ لاندې خدمت وکړ — د ماموریت د اوج ځواک لپاره د ناټو خپل شمېر',
    },
    who: {
      en: 'The International Security Assistance Force (ISAF) in Afghanistan',
      fa: 'نیروی بین‌المللی کمک به امنیت (آیساف) در افغانستان',
      ps: 'په افغانستان کې د امنیت نړیوال مرستندوی ځواک (آیساف)',
    },
    kind: 'world-record',
    year: '2001–2014',
    giver: 'NATO',
    source: { label: 'NATO — “NATO and Afghanistan”', url: 'https://www.nato.int/en/what-we-do/operations-and-missions/nato-and-afghanistan' },
  },
  {
    honour: {
      en: 'Won the Prix Goncourt, France’s highest literary honour, for the novel “Syngué Sabour, Pierre de patience”',
      fa: 'جایزهٔ گنکور، بزرگ‌ترین افتخار ادبی فرانسه، را برای رمان «سنگ صبور» برد',
      ps: 'د «سنګ صبور» ناول لپاره یې د ګونکور جایزه، د فرانسې تر ټولو لوی ادبي ویاړ، وګاټه',
    },
    kind: 'award',
    who: {
      en: 'Atiq Rahimi — Kabul-born novelist, a refugee in France',
      fa: 'عتیق رحیمی — رمان‌نویس زادهٔ کابل، مهاجر در فرانسه',
      ps: 'عتیق رحیمي — په کابل کې زېږېدلی ناول لیکوال، په فرانسه کې کډوال',
    },
    year: '2008',
    giver: 'Académie Goncourt',
    source: { label: 'Festival de Cannes — Atiq Rahimi', url: 'https://www.festival-cannes.com/en/p/atiq-rahimi-3/' },
  },
  {
    honour: {
      en: 'Nominated for Best Animated Feature at the 90th Academy Awards — Cartoon Saloon’s film of Deborah Ellis’s Kabul novel',
      fa: 'نامزد بهترین انیمیشن بلند در نودمین جوایز اسکار — فیلم کارتون سالون از رمان کابلی دبورا الیس',
      ps: 'د اسکار په نوي یمه دوره کې د غوره اوږده انیمېشن لپاره نومول شوی — د ډېبورا اېلیس د کابل ناول د کارټون سالون فلم',
    },
    kind: 'award',
    who: {
      en: '“The Breadwinner” (2017), directed by Nora Twomey',
      fa: '«نان‌آور» (۲۰۱۷)، به کارگردانی نورا تومی',
      ps: '«ډوډۍ راوړونکی» (۲۰۱۷)، د نورا ټومي په لارښوونه',
    },
    year: '2018',
    giver: 'Academy of Motion Picture Arts and Sciences',
    source: { label: 'Screen Ireland — “The Breadwinner” Oscar nomination', url: 'https://www.screenireland.ie/news/the-ifb-congratulates-nora-twomeys-the-breadwinner-as-cartoon-saloon-land-t' },
  },
];
