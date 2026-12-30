import type { Language } from '../lib/i18n';

/**
 * Real-world facts for the 42 cities RAAH serves.
 *
 * Every line here is a stable, checkable fact (geography, history, what a
 * place is known for). Elevations are included only where they are well
 * documented (capital and major-city reference data); everywhere else the
 * elevation is null and the UI simply doesn't show one. Nothing here is a
 * schedule, a price or a statistic about RAAH itself.
 */

export interface LocalizedText {
  en: string;
  fa: string;
  ps: string;
}

export function pickText(text: LocalizedText, lang: Language): string {
  return text[lang] ?? text.en;
}

export interface CityFact {
  /** English city name — matches FALLBACK_CITIES / the database rows. */
  name: string;
  elevationM: number | null;
  knownFor: LocalizedText;
  terminalNote: LocalizedText | null;
}

const HUB_NOTE: LocalizedText = {
  en: 'Buses leave from company offices and terminals in different parts of the city — your booking shows the exact departure point.',
  fa: 'بس‌ها از دفترها و ترمینال‌های شرکت‌ها در نقاط مختلف شهر حرکت می‌کنند — رزرو شما نقطهٔ دقیق حرکت را نشان می‌دهد.',
  ps: 'بسونه د شرکتونو له دفترونو او ترمینالونو څخه د ښار له بېلابېلو ځایونو روانیږي — ستاسو رزرو د روانېدو دقیق ځای ښيي.',
};

const BORDER_NOTE: LocalizedText = {
  en: 'The bus ends on the Afghan side of the border — crossing into the next country needs your own valid travel documents.',
  fa: 'بس در سمت افغانستانِ مرز توقف می‌کند — برای عبور به کشور دیگر، اسناد معتبر سفر خود را نیاز دارید.',
  ps: 'بس د پولې د افغانستان په اړخ کې درېږي — بل هېواد ته د تېرېدو لپاره خپل باوري سفري اسناد په کار دي.',
};

export const CITY_FACTS: CityFact[] = [
  {
    name: 'Kabul',
    elevationM: 1792,
    knownFor: {
      en: 'The capital — a high mountain city of bazaars, gardens and the old Bala Hissar fortress.',
      fa: 'پایتخت کشور — شهری بلند در میان کوه‌ها، با بازارها، باغ‌ها و قلعهٔ تاریخی بالاحصار.',
      ps: 'پلازمېنه — د غرونو په منځ کې لوړ ښار، له بازارونو، باغونو او تاریخي بالاحصار کلا سره.',
    },
    terminalNote: {
      en: 'Kabul has several bus terminals in different districts, and long-distance buses often leave early in the morning. Your booking shows the exact departure point.',
      fa: 'کابل چندین ترمینال بس در مناطق مختلف دارد و بس‌های راه دور اغلب صبح زود حرکت می‌کنند. رزرو شما نقطهٔ دقیق حرکت را نشان می‌دهد.',
      ps: 'کابل په بېلابېلو سیمو کې څو بس ترمینالونه لري او د اوږدې لارې بسونه ډېری وخت سهار وختي روانیږي. ستاسو رزرو د روانېدو دقیق ځای ښيي.',
    },
  },
  {
    name: 'Herat',
    elevationM: 920,
    knownFor: {
      en: 'The Great Musalla minarets, the Citadel, and centuries of art and trade on the Hari River.',
      fa: 'مناره‌های مصلی، ارگ هرات و قرن‌ها هنر و تجارت در کنار دریای هریرود.',
      ps: 'د مصلې منارونه، د هرات ارګ او د هریرود سیند پر غاړه د هنر او سوداګرۍ پېړۍ.',
    },
    terminalNote: HUB_NOTE,
  },
  {
    name: 'Kandahar',
    elevationM: 999,
    knownFor: {
      en: 'Famous for pomegranates and grapes, and the historic heart of the south.',
      fa: 'مشهور به انار و انگور، و قلب تاریخی جنوب کشور.',
      ps: 'په انارو او انګورو مشهور، او د سویل تاریخي زړه.',
    },
    terminalNote: HUB_NOTE,
  },
  {
    name: 'Mazar-i-Sharif',
    elevationM: 357,
    knownFor: {
      en: 'The Blue Mosque (the Rawza), its thousands of pure-white doves, and the red tulips of spring.',
      fa: 'مسجد آبی (روضهٔ مبارک)، هزاران کبوتر سفید خالص آن و لاله‌های سرخ بهاری.',
      ps: 'آبي جومات (روضه مبارکه)، د هغه زرګونه سپینې کوترې او د پسرلي سورې لالې.',
    },
    terminalNote: HUB_NOTE,
  },
  {
    name: 'Jalalabad',
    elevationM: 575,
    knownFor: {
      en: 'Oranges, sugarcane and the mildest winters in Afghanistan.',
      fa: 'نارنج، نیشکر و ملایم‌ترین زمستان‌های افغانستان.',
      ps: 'نارنج، ګني او د افغانستان تر ټولو نرم ژمي.',
    },
    terminalNote: HUB_NOTE,
  },
  {
    name: 'Kunduz',
    elevationM: 396,
    knownFor: {
      en: 'Melons, cotton and rice from the green plains of the northeast.',
      fa: 'خربوزه، پنبه و برنج از دشت‌های سبز شمال‌شرق.',
      ps: 'خټکي، پنبه او وریجې د شمال‌ختیځ له شنو ډګرونو څخه.',
    },
    terminalNote: HUB_NOTE,
  },
  {
    name: 'Bamyan',
    elevationM: 2550,
    knownFor: {
      en: 'The Band-e Amir lakes and the empty niches of the great Buddhas.',
      fa: 'بند امیر و طاق‌های خالی بوداهای کلان.',
      ps: 'بند امیر او د سترو بوداګانو تش طاقونه.',
    },
    terminalNote: null,
  },
  {
    name: 'Ghazni',
    elevationM: 2219,
    knownFor: {
      en: 'The Ghaznavid minarets and the old citadel of a medieval empire.',
      fa: 'مناره‌های غزنوی و ارگ کهن یک امپراتوری قرون وسطی.',
      ps: 'غزنوي منارونه او د منځنیو پېړیو د یوه امپراتورۍ زوړ ارګ.',
    },
    terminalNote: null,
  },
  {
    name: 'Maimana',
    elevationM: null,
    knownFor: {
      en: 'Carpets and orchards in the hills of Faryab.',
      fa: 'قالین و باغ‌ها در تپه‌های فاریاب.',
      ps: 'غالۍ او باغونه د فاریاب په غونډیو کې.',
    },
    terminalNote: null,
  },
  {
    name: 'Pul-e-Khumri',
    elevationM: null,
    knownFor: {
      en: 'A crossroads city in Baghlan, on the road over the Salang Pass.',
      fa: 'شهر تقاطع راه‌ها در بغلان، در مسیر گذرگاه سالنگ.',
      ps: 'په بغلان کې د لارو څلورلارې ښار، د سالنګ پر لار.',
    },
    terminalNote: null,
  },
  {
    name: 'Lashkar Gah',
    elevationM: 773,
    knownFor: {
      en: "Helmand's farming heart, beside the Helmand River.",
      fa: 'قلب کشاورزی هلمند، در کنار دریای هلمند.',
      ps: 'د هلمند کرنیز زړه، د هلمند سیند پر غاړه.',
    },
    terminalNote: null,
  },
  {
    name: 'Taloqan',
    elevationM: null,
    knownFor: {
      en: 'A green valley city and a gateway on the road toward Badakhshan.',
      fa: 'شهر درهٔ سبز و دروازه‌ای در راه بدخشان.',
      ps: 'شنه دره‌یی ښار او بدخشان ته په لار کې یوه دروازه.',
    },
    terminalNote: null,
  },
  {
    name: 'Faizabad',
    elevationM: null,
    knownFor: {
      en: 'Capital of Badakhshan and the gateway to the Wakhan Corridor.',
      fa: 'مرکز بدخشان و دروازهٔ دهلیز واخان.',
      ps: 'د بدخشان مرکز او د واخان دهلیز دروازه.',
    },
    terminalNote: null,
  },
  {
    name: 'Aybak',
    elevationM: null,
    knownFor: {
      en: 'An ancient stop on the road between Kabul and the north.',
      fa: 'توقف‌گاهی کهن در راه میان کابل و شمال.',
      ps: 'د کابل او شمال ترمنځ په لار کې یو لرغونی تمځای.',
    },
    terminalNote: null,
  },
  {
    name: 'Sar-e Pol',
    elevationM: 657,
    knownFor: {
      en: "Rolling hills, orchards and some of the country's oldest oil fields.",
      fa: 'تپه‌های سرسبز، باغ‌ها و برخی از کهن‌ترین چاه‌های نفت کشور.',
      ps: 'شنې غونډۍ، باغونه او د هېواد ځینې تر ټولو زاړه نفتي څاګان.',
    },
    terminalNote: null,
  },
  {
    name: 'Qala-e Naw',
    elevationM: null,
    knownFor: {
      en: 'Pistachio forests and the famous hills of Badghis.',
      fa: 'جنگل‌های پسته و تپه‌های مشهور بادغیس.',
      ps: 'د پستې ځنګلونه او د بادغیس مشهورې غونډۍ.',
    },
    terminalNote: null,
  },
  {
    name: 'Firozkoh',
    elevationM: null,
    knownFor: {
      en: 'The remote mountain capital of Ghor, in the land of the Minaret of Jam.',
      fa: 'مرکز کوهستانی و دورافتادهٔ غور، در سرزمین منار جام.',
      ps: 'د غور لرې پرته غرنی مرکز، د جام منار په خاوره کې.',
    },
    terminalNote: null,
  },
  {
    name: 'Tarin Kot',
    elevationM: null,
    knownFor: {
      en: 'The capital of Uruzgan, in a valley of orchards and rivers.',
      fa: 'مرکز ارزگان، در دره‌ای از باغ‌ها و دریاها.',
      ps: 'د ارزګان مرکز، د باغونو او سیندونو په دره کې.',
    },
    terminalNote: null,
  },
  {
    name: 'Qalat',
    elevationM: null,
    knownFor: {
      en: 'A fortress town on the Kabul–Kandahar highway.',
      fa: 'شهر قلعه‌ای در مسیر شاهراه کابل – قندهار.',
      ps: 'د کابل – کندهار پر لویه لار یو کلا ښار.',
    },
    terminalNote: null,
  },
  {
    name: 'Farah',
    elevationM: null,
    knownFor: {
      en: 'A desert-edge city on the road west toward Iran.',
      fa: 'شهری در لبهٔ صحرا، در راه غرب به سوی ایران.',
      ps: 'د دښتې پر څنډه ښار، لوېدیځ ته د ایران په لار کې.',
    },
    terminalNote: null,
  },
  {
    name: 'Zaranj',
    elevationM: null,
    knownFor: {
      en: "The Nimruz border city, on the road to Iran's Milak crossing.",
      fa: 'شهر مرزی نیمروز، در راه گذرگاه میلک ایران.',
      ps: 'د نیمروز سرحدي ښار، د ایران د میلک ګذرګاه په لار کې.',
    },
    terminalNote: BORDER_NOTE,
  },
  {
    name: 'Gardez',
    elevationM: 2308,
    knownFor: {
      en: 'A mountain city among pine forests, on the road to Khost.',
      fa: 'شهری کوهستانی در میان جنگل‌های کاج، در راه خوست.',
      ps: 'د جلغوزیو په ځنګلونو کې غرنی ښار، خوست ته په لار کې.',
    },
    terminalNote: null,
  },
  {
    name: 'Khost',
    elevationM: null,
    knownFor: {
      en: 'Famous for pine nuts and green mountain valleys.',
      fa: 'مشهور به جلغوزه و دره‌های سبز کوهستانی.',
      ps: 'په جلغوزیو او شنو غرنیو درو مشهور.',
    },
    terminalNote: null,
  },
  {
    name: 'Asadabad',
    elevationM: null,
    knownFor: {
      en: 'The Kunar River valley — terraced farms and forested slopes.',
      fa: 'درهٔ دریای کنر — مزارع پلکانی و دامنه‌های جنگلی.',
      ps: 'د کونړ سیند دره — پوړیزې ځمکې او ځنګلي لمنې.',
    },
    terminalNote: null,
  },
  {
    name: 'Mehtar Lam',
    elevationM: null,
    knownFor: {
      en: 'The green Laghman valley, fed by the Alingar and Alishang rivers.',
      fa: 'درهٔ سبز لغمان، سیراب از دریاهای علینگار و علشنگ.',
      ps: 'شنه لغمان دره، د علینګار او علشنګ سیندونو په اوبو خړوبه.',
    },
    terminalNote: null,
  },
  {
    name: 'Parun',
    elevationM: null,
    knownFor: {
      en: 'The mountain heart of Nuristan — forests and wooden villages.',
      fa: 'قلب کوهستانی نورستان — جنگل‌ها و دهکده‌های چوبی.',
      ps: 'د نورستان غرنی زړه — ځنګلونه او لرګین کلي.',
    },
    terminalNote: null,
  },
  {
    name: 'Bazarak',
    elevationM: null,
    knownFor: {
      en: 'The Panjshir Valley — emerald mines, the Panjshir River and mountain villages.',
      fa: 'درهٔ پنجشیر — معادن زمرد، دریای پنجشیر و دهکده‌های کوهستانی.',
      ps: 'د پنجشیر دره — د زمردو کانونه، د پنجشیر سیند او غرني کلي.',
    },
    terminalNote: null,
  },
  {
    name: 'Nili',
    elevationM: null,
    knownFor: {
      en: 'A high, quiet capital in the mountains of Daykundi.',
      fa: 'مرکزی بلند و آرام در کوه‌های دایکندی.',
      ps: 'د دایکندي په غرونو کې لوړ او ارام مرکز.',
    },
    terminalNote: null,
  },
  {
    name: 'Maidan Shar',
    elevationM: 2225,
    knownFor: {
      en: 'The crossroads west of Kabul, where the roads split toward Bamyan and Kandahar.',
      fa: 'تقاطع راه‌ها در غرب کابل، جایی که راه‌ها به سوی بامیان و قندهار جدا می‌شوند.',
      ps: 'د کابل لوېدیځ کې څلورلارې، چېرې چې لارې بامیان او کندهار ته جلا کیږي.',
    },
    terminalNote: null,
  },
  {
    name: 'Charikar',
    elevationM: null,
    knownFor: {
      en: 'Vineyards and gardens at the foot of the Salang road.',
      fa: 'تاکستان‌ها و باغ‌ها در دامنهٔ راه سالنگ.',
      ps: 'د انګورو باغونه او بڼونه د سالنګ لارې په لمنه کې.',
    },
    terminalNote: null,
  },
  {
    name: 'Mahmud-e Raqi',
    elevationM: null,
    knownFor: {
      en: 'A farming town in green Kapisa, northeast of Kabul.',
      fa: 'شهر کشاورزی در کاپیسای سبز، در شمال‌شرق کابل.',
      ps: 'په شنه کاپيسا کې کرنیز ښار، د کابل په شمال‌ختیځ کې.',
    },
    terminalNote: null,
  },
  {
    name: 'Pul-e Alam',
    elevationM: null,
    knownFor: {
      en: "Logar's capital, a short journey south of Kabul.",
      fa: 'مرکز لوگر، در فاصلهٔ کوتاه در جنوب کابل.',
      ps: 'د لوګر مرکز، د کابل په سویل کې په لنډ واټن کې.',
    },
    terminalNote: null,
  },
  {
    name: 'Sharan',
    elevationM: null,
    knownFor: {
      en: 'The capital of Paktika, in the southeast near the Pakistan border.',
      fa: 'مرکز پکتیکا، در جنوب‌شرق نزدیک مرز پاکستان.',
      ps: 'د پکتیکا مرکز، په سویل‌ختیځ کې پاکستان پولې ته نږدې.',
    },
    terminalNote: null,
  },
  {
    name: 'Sheberghan',
    elevationM: null,
    knownFor: {
      en: 'Gas fields and melon fields in Jowzjan.',
      fa: 'میدان‌های گاز و خربوزه در جوزجان.',
      ps: 'په جوزجان کې د ګاز ډګرونه او د خټکو پټي.',
    },
    terminalNote: null,
  },
  {
    name: 'Hairatan',
    elevationM: 300,
    knownFor: {
      en: 'The river port town and the rail bridge to Uzbekistan, on the Amu Darya.',
      fa: 'شهر بندری و پل راه‌آهن به ازبکستان، بر کرانهٔ آمودریا.',
      ps: 'د سیند بندري ښار او ازبکستان ته د اورګاډي پل، د امو سیند پر غاړه.',
    },
    terminalNote: BORDER_NOTE,
  },
  {
    name: 'Islam Qala',
    elevationM: null,
    knownFor: {
      en: 'The main border crossing to Iran, on the road to Mashhad.',
      fa: 'گذرگاه اصلی مرزی به ایران، در راه مشهد.',
      ps: 'ایران ته اصلي سرحدي ګذرګاه، د مشهد په لار کې.',
    },
    terminalNote: BORDER_NOTE,
  },
  {
    name: 'Torghundi',
    elevationM: 678,
    knownFor: {
      en: 'The border crossing and rail gateway to Turkmenistan.',
      fa: 'گذرگاه مرزی و دروازهٔ راه‌آهن به ترکمنستان.',
      ps: 'ترکمنستان ته سرحدي ګذرګاه او د اورګاډي دروازه.',
    },
    terminalNote: BORDER_NOTE,
  },
  {
    name: 'Spin Boldak',
    elevationM: null,
    knownFor: {
      en: 'The Wesh–Chaman crossing to Pakistan, on the road to Quetta.',
      fa: 'گذرگاه ویش – چمن به پاکستان، در راه کوئته.',
      ps: 'پاکستان ته د وېش – چمن ګذرګاه، د کوټې په لار کې.',
    },
    terminalNote: BORDER_NOTE,
  },
  {
    name: 'Torkham',
    elevationM: null,
    knownFor: {
      en: "Afghanistan's busiest border crossing, toward Peshawar in Pakistan.",
      fa: 'شلوغ‌ترین گذرگاه مرزی افغانستان، به سوی پیشاور پاکستان.',
      ps: 'د افغانستان تر ټولو بوخته سرحدي ګذرګاه، د پاکستان پېښور ته.',
    },
    terminalNote: BORDER_NOTE,
  },
  {
    name: 'Shindand',
    elevationM: null,
    knownFor: {
      en: 'A crossroads town in Herat province, on the Ring Road south to Delaram.',
      fa: 'شهر تقاطع راه‌ها در ولایت هرات، در مسیر کمربندی به سوی دلارام.',
      ps: 'د هرات ولایت یو څلورلارې ښار، دلارام ته پر کمربندي لار.',
    },
    terminalNote: null,
  },
  {
    name: 'Delaram',
    elevationM: null,
    knownFor: {
      en: 'The highway junction where the roads split to Herat, Kandahar and Zaranj.',
      fa: 'تقاطع شاهراهی که راه‌ها از آن به هرات، قندهار و زرنج جدا می‌شوند.',
      ps: 'د لویې لارې څلورلارې چې لارې ترې هرات، کندهار او زرنج ته جلا کیږي.',
    },
    terminalNote: null,
  },
  {
    name: 'Gereshk',
    elevationM: null,
    knownFor: {
      en: 'A Helmand River town where the Ring Road runs east toward Kandahar.',
      fa: 'شهری در کنار دریای هلمند که شاهراه کمربندی از آن به سوی قندهار می‌رود.',
      ps: 'د هلمند سیند پر غاړه ښار چې کمربندي لار ترې ختیځ ته کندهار ته ځي.',
    },
    terminalNote: null,
  },
];

export function cityFactByName(name: string): CityFact | undefined {
  return CITY_FACTS.find((f) => f.name === name);
}
