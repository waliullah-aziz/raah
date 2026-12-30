import type { LocalizedText } from './cityFacts';

/**
 * Researched road facts for Afghanistan's main intercity bus routes.
 *
 * Distances are ROAD distances cross-checked across public sources
 * (highway references, distance calculators on routing-engine data, and
 * travel guides); durations are the range real buses typically need —
 * always slower than a private car, and always shown in the UI with an
 * "approx." label. Stops are real towns on each road, in order. Pairs
 * that have not been researched are simply absent here, and the UI
 * never invents numbers for them.
 */

export interface RouteFact {
  fromName: string;
  toName: string;
  /** Approximate road distance in kilometres. */
  distanceKm: number;
  /** Typical bus duration range, e.g. "8–10" (hours). */
  durationHours: string;
  highway: LocalizedText;
  /** Real intermediate towns, in travel order. */
  stops: string[];
  note: LocalizedText;
}

const RING_ROAD: LocalizedText = {
  en: 'Ring Road (Highway 1)',
  fa: 'شاهراه کمربندی (شاهراه ۱)',
  ps: 'کمربندي لویه لار (۱ نمبر لویه لار)',
};

export const ROUTE_FACTS: RouteFact[] = [
  {
    fromName: 'Kabul',
    toName: 'Herat',
    distanceKm: 1060,
    durationHours: '16–20',
    highway: RING_ROAD,
    stops: ['Maidan Shar', 'Ghazni', 'Qalat', 'Kandahar', 'Gereshk', 'Delaram', 'Shindand'],
    note: {
      en: 'The great crossing of the country: south from Kabul to Kandahar on the Ring Road, then west through Delaram and Shindand to Herat. Most buses run much of it overnight.',
      fa: 'بزرگ‌ترین گذر کشور: از کابل به سوی جنوب تا قندهار در شاهراه کمربندی، سپس به سوی غرب از دلارام و شیندند تا هرات. بیشتر بس‌ها بخش بزرگی از آن را شبانه می‌پیمایند.',
      ps: 'د هېواد تر ټولو ستر تګ: له کابله سویل ته تر کندهاره پر کمربندي لار، بیا لوېدیځ ته له دلارام او شينډنډ څخه تر هراته. ډېری بسونه یې لویه برخه د شپې وهي.',
    },
  },
  {
    fromName: 'Kabul',
    toName: 'Kandahar',
    distanceKm: 490,
    durationHours: '10–12',
    highway: {
      en: 'Kabul–Kandahar Highway (part of the Ring Road)',
      fa: 'شاهراه کابل – قندهار (بخشی از شاهراه کمربندی)',
      ps: 'د کابل – کندهار لویه لار (د کمربندي لارې یوه برخه)',
    },
    stops: ['Maidan Shar', 'Saydabad', 'Ghazni', 'Qalat'],
    note: {
      en: "Afghanistan's busiest road: south from Kabul across the Wardak and Ghazni plateaus, then down through Qalat to Kandahar. The rebuilt highway is paved the whole way.",
      fa: 'شلوغ‌ترین راه افغانستان: از کابل به سوی جنوب از فلات‌های وردک و غزنی، سپس از قلات تا قندهار. این شاهراه بازسازی‌شده در تمام مسیر اسفالت است.',
      ps: 'د افغانستان تر ټولو بوخته لار: له کابله سویل ته د وردګو او غزني له لوړو ډګرونو، بیا له قلاته تر کندهاره. دا بیا جوړه شوې لویه لار په ټول اوږدوالي پخه ده.',
    },
  },
  {
    fromName: 'Kabul',
    toName: 'Mazar-i-Sharif',
    distanceKm: 425,
    durationHours: '8–10',
    highway: {
      en: 'Salang Highway',
      fa: 'شاهراه سالنگ',
      ps: 'د سالنګ لویه لار',
    },
    stops: ['Charikar', 'Jabal Saraj', 'Salang', 'Doshi', 'Kholm'],
    note: {
      en: 'The road north climbs from Charikar to the Salang Tunnel — about 2.7 km under a 3,878 m pass, built in the 1960s — then drops through Baghlan and rolls across the northern plain to the city of the Blue Mosque. In heavy winter snow, the pass can close.',
      fa: 'راه شمال از چاریکار بالا می‌رود تا تونل سالنگ — حدود ۲٫۷ کیلومتر در زیر گذرگاهی به ارتفاع ۳٬۸۷۸ متر که در دههٔ ۱۹۶۰ ساخته شد — سپس از بغلان پایین می‌آید و در دشت شمال تا شهر مسجد آبی ادامه می‌یابد. در برف سنگین زمستان، گذرگاه ممکن است بسته شود.',
      ps: 'د شمال لار له چاریکاره د سالنګ تر تونله خېژي — نږدې ۲٫۷ کیلومتره د ۳٬۸۷۸ مترو په لوړوالي تر یوه تېرېدونکي ځای لاندې، چې په ۱۹۶۰یمو کلونو کې جوړ شو — بیا د بغلان له لارې ښکته کیږي او د شمال په ډګر کې د آبي جومات تر ښاره رسېږي. په ژمي کې په درنې واورې سره تېرېدونکی ځای بندېدای شي.',
    },
  },
  {
    fromName: 'Kabul',
    toName: 'Jalalabad',
    distanceKm: 150,
    durationHours: '3–4',
    highway: {
      en: 'Kabul–Jalalabad Highway (Asian Highway 1)',
      fa: 'شاهراه کابل – جلال‌آباد (شاهراه آسیایی ۱)',
      ps: 'د کابل – جلال‌آباد لویه لار (د آسیا ۱ نمبر لویه لار)',
    },
    stops: ['Sarobi', 'Darunta'],
    note: {
      en: 'East from Kabul the road dives through the Tang-e Gharu gorge, passes the Sarobi dams and drops more than 1,100 m into the warm Jalalabad plain.',
      fa: 'از کابل به سوی شرق، راه از تنگهٔ تنگ غارو می‌گذرد، از بندهای سروبی عبور می‌کند و بیش از ۱٬۱۰۰ متر پایین می‌آید تا دشت گرم جلال‌آباد.',
      ps: 'له کابله ختیځ ته لار د تنګ غارو له تنګي څخه تېریږي، د سروبي له بندونو څخه اوړي او تر ۱٬۱۰۰ مترو ډېر ښکته کیږي د جلال‌آباد تر ګرم ډګره.',
    },
  },
  {
    fromName: 'Kabul',
    toName: 'Kunduz',
    distanceKm: 335,
    durationHours: '7–9',
    highway: {
      en: 'Salang Highway, then the Baghlan–Kunduz road',
      fa: 'شاهراه سالنگ، سپس راه بغلان – کندز',
      ps: 'د سالنګ لویه لار، بیا د بغلان – کندز لار',
    },
    stops: ['Charikar', 'Jabal Saraj', 'Salang', 'Pul-e-Khumri', 'Aliabad'],
    note: {
      en: 'North over the Salang together with the Mazar road, then east from Baghlan through Pul-e-Khumri and Aliabad to the green Kunduz plain.',
      fa: 'از سالنگ به سوی شمال همراه با راه مزار، سپس از بغلان به سوی شرق از پلخمری و علی‌آباد تا دشت سبز کندز.',
      ps: 'د سالنګ له لارې شمال ته د مزار له لارې سره یوځای، بیا له بغلانه ختیځ ته له پلخمري او علي‌آباد څخه د کندز تر شنه ډګره.',
    },
  },
  {
    fromName: 'Kabul',
    toName: 'Bamyan',
    distanceKm: 180,
    durationHours: '4–6',
    highway: {
      en: 'Kabul–Bamyan road via Maidan Shar and the Unai Pass',
      fa: 'راه کابل – بامیان از مسیر میدان‌شهر و گذرگاه اونی',
      ps: 'د میدان ښار او اوني تېرېدونکي له لارې د کابل – بامیان لار',
    },
    stops: ['Maidan Shar', 'Jalrez'],
    note: {
      en: 'Most buses take the southern road: west through Maidan Shar and over the high Unai Pass into the Bamyan valley, home of Band-e Amir and the Buddha niches. A mountain road — allow extra time in winter.',
      fa: 'بیشتر بس‌ها راه جنوبی را می‌گیرند: به سوی غرب از میدان‌شهر و از گذرگاه بلند اونی تا درهٔ بامیان، خانهٔ بند امیر و طاق‌های بودا. راهی کوهستانی است — در زمستان وقت بیشتری در نظر بگیرید.',
      ps: 'ډېری بسونه سویلي لار نیسي: لوېدیځ ته له میدان ښاره او د اوني له لوړ تېرېدونکي څخه د بامیان تر درې، د بند امیر او بودا طاقونو کور. غرنۍ لار ده — په ژمي کې ډېر وخت په پام کې ونیسئ.',
    },
  },
  {
    fromName: 'Kabul',
    toName: 'Ghazni',
    distanceKm: 150,
    durationHours: '3–4',
    highway: {
      en: 'Kabul–Kandahar Highway',
      fa: 'شاهراه کابل – قندهار',
      ps: 'د کابل – کندهار لویه لار',
    },
    stops: ['Maidan Shar', 'Saydabad'],
    note: {
      en: 'A short run south on the Kabul–Kandahar highway to the old Ghaznavid capital, beneath its two famous minarets.',
      fa: 'سفری کوتاه به سوی جنوب در شاهراه کابل – قندهار تا پایتخت کهن غزنویان، در زیر دو منارهٔ مشهورش.',
      ps: 'د کابل – کندهار پر لویه لار سویل ته لنډ سفر د غزنویانو تر زاړه پلازمېنې، د هغې د دوو مشهورو منارونو تر سیوري لاندې.',
    },
  },
  {
    fromName: 'Herat',
    toName: 'Kandahar',
    distanceKm: 557,
    durationHours: '9–12',
    highway: RING_ROAD,
    stops: ['Shindand', 'Delaram', 'Gereshk'],
    note: {
      en: 'The western arm of the Ring Road: south from Herat through Shindand, across the junction at Delaram, then east along the Helmand River through Gereshk to Kandahar.',
      fa: 'بازوی غربی شاهراه کمربندی: از هرات به سوی جنوب از شیندند، از تقاطع دلارام، سپس به سوی شرق در امتداد دریای هلمند از گرشک تا قندهار.',
      ps: 'د کمربندي لارې لوېدیځه څانګه: له هراته سویل ته له شينډنډ، د دلارام له څلورلارې، بیا ختیځ ته د هلمند سیند په غاړه له ګرشکه تر کندهاره.',
    },
  },
  {
    fromName: 'Herat',
    toName: 'Mazar-i-Sharif',
    distanceKm: 720,
    durationHours: '18–24',
    highway: {
      en: 'Northern Ring Road via Maimana',
      fa: 'شاهراه کمربندی شمالی از مسیر میمنه',
      ps: 'د میمنې له لارې شمالي کمربندي لار',
    },
    stops: ['Qala-e Naw', 'Maimana', 'Sheberghan'],
    note: {
      en: 'The direct northern road — through the Badghis hills and Faryab to Maimana, then east to Mazar. Long stretches are rough and unpaved, which makes this the slowest of the great routes; vehicles sometimes change in Maimana.',
      fa: 'راه مستقیم شمالی — از تپه‌های بادغیس و فاریاب تا میمنه، سپس به سوی شرق تا مزار. بخش‌های طولانی آن ناهموار و خاکی است و همین آن را کندترینِ راه‌های بزرگ می‌کند؛ موترها گاهی در میمنه عوض می‌شوند.',
      ps: 'مستقیمه شمالي لار — د بادغیس له غونډیو او فاریابه تر میمنې، بیا ختیځ ته تر مزاره. اوږدې برخې یې ناهموارې او خاورینې دي، نو دا د سترو لارو تر ټولو سوکه ده؛ موټرونه کله کله په میمنه کې بدلیږي.',
    },
  },
  {
    fromName: 'Herat',
    toName: 'Islam Qala',
    distanceKm: 120,
    durationHours: '2–3',
    highway: {
      en: 'Herat–Islam Qala Highway',
      fa: 'شاهراه هرات – اسلام‌قلعه',
      ps: 'د هرات – اسلام‌قلعې لویه لار',
    },
    stops: [],
    note: {
      en: 'West across the plain to the Islam Qala–Dogharoun crossing into Iran, on the road toward Mashhad. Have the documents you need for the border ready.',
      fa: 'به سوی غرب در دل دشت تا گذرگاه اسلام‌قلعه – دوغارون به ایران، در راه مشهد. اسنادی را که برای مرز نیاز دارید آماده داشته باشید.',
      ps: 'لوېدیځ ته په ډګر کې د اسلام‌قلعې – دوغارون تر ګذرګاه ایران ته، د مشهد په لار کې. هغه اسناد چمتو ولرئ چې پولې ته یې اړتیا لرئ.',
    },
  },
  {
    fromName: 'Kandahar',
    toName: 'Spin Boldak',
    distanceKm: 100,
    durationHours: '2–3',
    highway: {
      en: 'Kandahar–Spin Boldak Highway',
      fa: 'شاهراه قندهار – سپین‌بولدک',
      ps: 'د کندهار – سپین بولدک لویه لار',
    },
    stops: ['Takht-e-Pul'],
    note: {
      en: 'South-east from Kandahar to the Wesh–Chaman crossing into Pakistan — the gateway to Quetta.',
      fa: 'از قندهار به سوی جنوب‌شرق تا گذرگاه ویش – چمن به پاکستان — دروازهٔ کوئته.',
      ps: 'له کندهاره سویل‌ختیځ ته د وېش – چمن تر ګذرګاه پاکستان ته — کوټې ته دروازه.',
    },
  },
  {
    fromName: 'Herat',
    toName: 'Torghundi',
    distanceKm: 115,
    durationHours: '2–3',
    highway: {
      en: 'Herat–Torghundi Road',
      fa: 'راه هرات – تورغندی',
      ps: 'د هرات – تورغونډۍ لار',
    },
    stops: ['Karukh'],
    note: {
      en: 'North from Herat to the Torghundi–Serhetabat crossing into Turkmenistan — also the starting point of the Lapis Lazuli trade corridor.',
      fa: 'از هرات به سوی شمال تا گذرگاه تورغندی – سرحدآباد به ترکمنستان — همچنین نقطهٔ آغاز دهلیز تجاری لاجورد.',
      ps: 'له هراته شمال ته د تورغونډۍ – سرحدآباد تر ګذرګاه ترکمنستان ته — همدارنګه د لاجوردو سوداګریز دهلیز د پیل ټکی.',
    },
  },
  {
    fromName: 'Mazar-i-Sharif',
    toName: 'Kunduz',
    distanceKm: 168,
    durationHours: '4–5',
    highway: {
      en: 'Mazar–Kunduz Highway',
      fa: 'شاهراه مزار – کندز',
      ps: 'د مزار – کندز لویه لار',
    },
    stops: ['Aliabad'],
    note: {
      en: 'East across the northern plain, through cotton and melon country, from the city of the Blue Mosque to Kunduz.',
      fa: 'به سوی شرق در دشت شمال، از سرزمین پنبه و خربوزه، از شهر مسجد آبی تا کندز.',
      ps: 'ختیځ ته د شمال په ډګر کې، د پنبې او خټکو له خاورې، د آبي جومات له ښاره تر کندزه.',
    },
  },
  {
    fromName: 'Kabul',
    toName: 'Charikar',
    distanceKm: 62,
    durationHours: '1–2',
    highway: {
      en: 'Salang Road',
      fa: 'راه سالنگ',
      ps: 'د سالنګ لار',
    },
    stops: ['Qarabagh'],
    note: {
      en: 'A short climb north from Kabul into the vineyards and gardens of the Shomali plain.',
      fa: 'صعودی کوتاه از کابل به سوی شمال تا تاکستان‌ها و باغ‌های دشت شمالی.',
      ps: 'له کابله شمال ته لنډ ختل د شمالي ډګر تر انګورو باغونو او بڼونو.',
    },
  },
  {
    fromName: 'Kabul',
    toName: 'Gardez',
    distanceKm: 126,
    durationHours: '3–4',
    highway: {
      en: 'Kabul–Gardez Highway via Logar',
      fa: 'شاهراه کابل – گردیز از مسیر لوگر',
      ps: 'د لوګر له لارې د کابل – ګردېز لویه لار',
    },
    stops: ['Pul-e Alam'],
    note: {
      en: 'South through Logar, then up into the mountains of Paktia to Gardez — a winding highland road.',
      fa: 'به سوی جنوب از لوگر، سپس بالا به کوه‌های پکتیا تا گردیز — راهی پرپیچ‌وخم و کوهستانی.',
      ps: 'سویل ته له لوګره، بیا د پکتیا غرونو ته تر ګردېزه — تاوه راتاوه غرنۍ لار.',
    },
  },
  {
    fromName: 'Jalalabad',
    toName: 'Torkham',
    distanceKm: 70,
    durationHours: '1.5–2',
    highway: {
      en: 'Jalalabad–Torkham Highway',
      fa: 'شاهراه جلال‌آباد – تورخم',
      ps: 'د جلال‌آباد – تورخم لویه لار',
    },
    stops: [],
    note: {
      en: "East from Jalalabad to the Torkham crossing — Afghanistan's main gate toward Peshawar and Pakistan.",
      fa: 'از جلال‌آباد به سوی شرق تا گذرگاه تورخم — دروازهٔ اصلی افغانستان به سوی پیشاور و پاکستان.',
      ps: 'له جلال‌آباده ختیځ ته تر تورخم ګذرګاه — پېښور او پاکستان ته د افغانستان اصلي دروازه.',
    },
  },
];

/** Find researched facts for a pair, in either direction. */
export function routeFactFor(fromName: string, toName: string): { fact: RouteFact; reversed: boolean } | undefined {
  const direct = ROUTE_FACTS.find((r) => r.fromName === fromName && r.toName === toName);
  if (direct) return { fact: direct, reversed: false };
  const reverse = ROUTE_FACTS.find((r) => r.fromName === toName && r.toName === fromName);
  if (reverse) return { fact: reverse, reversed: true };
  return undefined;
}

/** All researched pairs involving a city (either end). */
export function routeFactsForCity(name: string): RouteFact[] {
  return ROUTE_FACTS.filter((r) => r.fromName === name || r.toName === name);
}
