import type { City } from './types';
import type { Language } from './i18n';

/**
 * Built-in city list — the same 42 cities as supabase/seed_cities.sql.
 * Pages render from this list IMMEDIATELY (first paint never waits on
 * the database on slow connections) and swap in the live database rows
 * when the fetch lands (stale-while-revalidate). Fallback ids are
 * namespaced so a selection made against this list can be remapped to
 * the real row by name once the database list arrives.
 */
export const FALLBACK_CITIES: City[] = [
  { id: 'fallback-kabul', name: 'Kabul', province: 'Kabul', name_fa: 'کابل', name_ps: 'کابل' },
  { id: 'fallback-herat', name: 'Herat', province: 'Herat', name_fa: 'هرات', name_ps: 'هرات' },
  { id: 'fallback-kandahar', name: 'Kandahar', province: 'Kandahar', name_fa: 'قندهار', name_ps: 'کندهار' },
  { id: 'fallback-mazar-i-sharif', name: 'Mazar-i-Sharif', province: 'Balkh', name_fa: 'مزار شریف', name_ps: 'مزار شریف' },
  { id: 'fallback-jalalabad', name: 'Jalalabad', province: 'Nangarhar', name_fa: 'جلال‌آباد', name_ps: 'جلال‌آباد' },
  { id: 'fallback-kunduz', name: 'Kunduz', province: 'Kunduz', name_fa: 'کندز', name_ps: 'کندز' },
  { id: 'fallback-bamyan', name: 'Bamyan', province: 'Bamyan', name_fa: 'بامیان', name_ps: 'بامیان' },
  { id: 'fallback-ghazni', name: 'Ghazni', province: 'Ghazni', name_fa: 'غزنی', name_ps: 'غزنی' },
  { id: 'fallback-maimana', name: 'Maimana', province: 'Faryab', name_fa: 'میمنه', name_ps: 'میمنه' },
  { id: 'fallback-pul-e-khumri', name: 'Pul-e-Khumri', province: 'Baghlan', name_fa: 'پلخمری', name_ps: 'پلخمری' },
  { id: 'fallback-lashkar-gah', name: 'Lashkar Gah', province: 'Helmand', name_fa: 'لشکرگاه', name_ps: 'لښکرګاه' },
  { id: 'fallback-taloqan', name: 'Taloqan', province: 'Takhar', name_fa: 'تالقان', name_ps: 'تالقان' },
  { id: 'fallback-faizabad', name: 'Faizabad', province: 'Badakhshan', name_fa: 'فیض‌آباد', name_ps: 'فیض‌آباد' },
  { id: 'fallback-aybak', name: 'Aybak', province: 'Samangan', name_fa: 'ایبک', name_ps: 'ایبک' },
  { id: 'fallback-sar-e-pol', name: 'Sar-e Pol', province: 'Sar-e Pol', name_fa: 'سرپل', name_ps: 'سرپل' },
  { id: 'fallback-qala-e-naw', name: 'Qala-e Naw', province: 'Badghis', name_fa: 'قلعه‌نو', name_ps: 'قلعه‌نو' },
  { id: 'fallback-firozkoh', name: 'Firozkoh', province: 'Ghor', name_fa: 'فیروزکوه', name_ps: 'فیروزکوه' },
  { id: 'fallback-tarin-kot', name: 'Tarin Kot', province: 'Uruzgan', name_fa: 'ترین‌کوت', name_ps: 'ترين کوټ' },
  { id: 'fallback-qalat', name: 'Qalat', province: 'Zabul', name_fa: 'قلات', name_ps: 'قلات' },
  { id: 'fallback-farah', name: 'Farah', province: 'Farah', name_fa: 'فراه', name_ps: 'فراه' },
  { id: 'fallback-zaranj', name: 'Zaranj', province: 'Nimruz', name_fa: 'زرنج', name_ps: 'زرنج' },
  { id: 'fallback-gardez', name: 'Gardez', province: 'Paktia', name_fa: 'گردیز', name_ps: 'ګردېز' },
  { id: 'fallback-khost', name: 'Khost', province: 'Khost', name_fa: 'خوست', name_ps: 'خوست' },
  { id: 'fallback-asadabad', name: 'Asadabad', province: 'Kunar', name_fa: 'اسدآباد', name_ps: 'اسدآباد' },
  { id: 'fallback-mehtar-lam', name: 'Mehtar Lam', province: 'Laghman', name_fa: 'مهترلام', name_ps: 'مهترلام' },
  { id: 'fallback-parun', name: 'Parun', province: 'Nuristan', name_fa: 'پارون', name_ps: 'پارون' },
  { id: 'fallback-bazarak', name: 'Bazarak', province: 'Panjshir', name_fa: 'بازارک', name_ps: 'بازارک' },
  { id: 'fallback-nili', name: 'Nili', province: 'Daykundi', name_fa: 'نیلی', name_ps: 'نیلی' },
  { id: 'fallback-maidan-shar', name: 'Maidan Shar', province: 'Wardak', name_fa: 'میدان‌شهر', name_ps: 'ميدان ښار' },
  { id: 'fallback-charikar', name: 'Charikar', province: 'Parwan', name_fa: 'چاریکار', name_ps: 'چاریکار' },
  { id: 'fallback-mahmud-e-raqi', name: 'Mahmud-e Raqi', province: 'Kapisa', name_fa: 'محمود راقی', name_ps: 'محمود راقی' },
  { id: 'fallback-pul-e-alam', name: 'Pul-e Alam', province: 'Logar', name_fa: 'پل‌علم', name_ps: 'پل‌علم' },
  { id: 'fallback-sharan', name: 'Sharan', province: 'Paktika', name_fa: 'شرن', name_ps: 'ښرنه' },
  { id: 'fallback-sheberghan', name: 'Sheberghan', province: 'Jowzjan', name_fa: 'شبرغان', name_ps: 'شبرغان' },
  { id: 'fallback-hairatan', name: 'Hairatan', province: 'Balkh', name_fa: 'حیرتان', name_ps: 'حیرتان' },
  { id: 'fallback-islam-qala', name: 'Islam Qala', province: 'Herat', name_fa: 'اسلام‌قلعه', name_ps: 'اسلام‌قلعه' },
  { id: 'fallback-torghundi', name: 'Torghundi', province: 'Herat', name_fa: 'تورغندی', name_ps: 'تورغونډۍ' },
  { id: 'fallback-spin-boldak', name: 'Spin Boldak', province: 'Kandahar', name_fa: 'سپین‌بولدک', name_ps: 'سپین بولدک' },
  { id: 'fallback-torkham', name: 'Torkham', province: 'Nangarhar', name_fa: 'تورخم', name_ps: 'تورخم' },
  { id: 'fallback-shindand', name: 'Shindand', province: 'Herat', name_fa: 'شیندند', name_ps: 'شينډنډ' },
  { id: 'fallback-delaram', name: 'Delaram', province: 'Nimruz', name_fa: 'دلارام', name_ps: 'دلارام' },
  { id: 'fallback-gereshk', name: 'Gereshk', province: 'Helmand', name_fa: 'گرشک', name_ps: 'ګرشک' },
];

/**
 * The name to SHOW for a city in the given UI language.
 * Display-only: option values, selected ids, search matching and the
 * fallback->real remap all stay keyed on `id` / English `name`.
 * Null-safe: a missing city or a missing localized name falls back
 * to the English name (and to '' when there is no city at all).
 */
export function cityDisplayName(
  city: Pick<City, 'name' | 'name_fa' | 'name_ps'> | null | undefined,
  lang: Language,
): string {
  if (!city) return '';
  if (lang === 'fa') return city.name_fa ?? city.name;
  if (lang === 'ps') return city.name_ps ?? city.name;
  return city.name;
}

/**
 * Province names in Dari and Pashto — the standard gazetteer spellings
 * for all 34 provinces (the same class of geographic fact as the city
 * name_fa/name_ps above). The database carries province in English
 * only, so without this map a Dari/Pashto passenger read English
 * province names inside an otherwise fully localized UI (Cities page
 * headings, guide headers, city cards). Display-only, like
 * cityDisplayName: grouping, keys and matching stay on the English
 * province string.
 */
const PROVINCE_NAMES: Record<string, { fa: string; ps: string }> = {
  'Badakhshan': { fa: 'بدخشان', ps: 'بدخشان' },
  'Badghis': { fa: 'بادغیس', ps: 'بادغیس' },
  'Baghlan': { fa: 'بغلان', ps: 'بغلان' },
  'Balkh': { fa: 'بلخ', ps: 'بلخ' },
  'Bamyan': { fa: 'بامیان', ps: 'بامیان' },
  'Daykundi': { fa: 'دایکندی', ps: 'دایکندي' },
  'Farah': { fa: 'فراه', ps: 'فراه' },
  'Faryab': { fa: 'فاریاب', ps: 'فاریاب' },
  'Ghazni': { fa: 'غزنی', ps: 'غزني' },
  'Ghor': { fa: 'غور', ps: 'غور' },
  'Helmand': { fa: 'هلمند', ps: 'هلمند' },
  'Herat': { fa: 'هرات', ps: 'هرات' },
  'Jowzjan': { fa: 'جوزجان', ps: 'جوزجان' },
  'Kabul': { fa: 'کابل', ps: 'کابل' },
  'Kandahar': { fa: 'قندهار', ps: 'کندهار' },
  'Kapisa': { fa: 'کاپیسا', ps: 'کاپیسا' },
  'Khost': { fa: 'خوست', ps: 'خوست' },
  'Kunar': { fa: 'کنر', ps: 'کونړ' },
  'Kunduz': { fa: 'کندز', ps: 'کندز' },
  'Laghman': { fa: 'لغمان', ps: 'لغمان' },
  'Logar': { fa: 'لوگر', ps: 'لوګر' },
  'Nangarhar': { fa: 'ننگرهار', ps: 'ننګرهار' },
  'Nimruz': { fa: 'نیمروز', ps: 'نیمروز' },
  'Nuristan': { fa: 'نورستان', ps: 'نورستان' },
  'Paktia': { fa: 'پکتیا', ps: 'پکتیا' },
  'Paktika': { fa: 'پکتیکا', ps: 'پکتیکا' },
  'Panjshir': { fa: 'پنجشیر', ps: 'پنجشیر' },
  'Parwan': { fa: 'پروان', ps: 'پروان' },
  'Samangan': { fa: 'سمنگان', ps: 'سمنګان' },
  'Sar-e Pol': { fa: 'سرپل', ps: 'سرپل' },
  'Takhar': { fa: 'تخار', ps: 'تخار' },
  'Uruzgan': { fa: 'ارزگان', ps: 'اروزګان' },
  'Wardak': { fa: 'وردک', ps: 'وردګ' },
  'Zabul': { fa: 'زابل', ps: 'زابل' },
};

export function provinceDisplayName(
  province: string | null | undefined,
  lang: Language,
): string {
  if (!province) return '';
  if (lang === 'fa' || lang === 'ps') {
    const names =
      PROVINCE_NAMES[province] ??
      PROVINCE_NAMES_BY_SLUG[province.toLowerCase().replace(/[\s-]+/g, '')];
    if (names) return lang === 'fa' ? names.fa : names.ps;
  }
  return province;
}

/**
 * The world taxonomy calls provinces by slug ('sar-e-pol') while this
 * table is keyed by display name ('Sar-ePol') — the mismatch printed raw
 * Latin slugs on fa/ps province surfaces (placement pass, W-26). The
 * normalized index makes the lookup slug-tolerant; booking callers pass
 * exact display names and hit the primary table as before.
 */
const PROVINCE_NAMES_BY_SLUG: Record<string, { fa: string; ps: string }> =
  Object.fromEntries(
    Object.entries(PROVINCE_NAMES).map(([name, names]) => [
      name.toLowerCase().replace(/[\s-]+/g, ''),
      names,
    ]),
  );

/**
 * Intermediate stop towns in Dari and Pashto — the towns on the researched
 * routes (routeFacts.ts) that are NOT among the 42 cities above, so
 * cityDisplayName has nothing to say about them and the journey surfaces
 * fell back to Latin names inside an otherwise fully localized UI.
 * Spellings follow this file's own conventions: Dari compounds join with
 * ZWNJ (قره‌باغ), Pashto uses a space for two-word names (قره باغ) and
 * keeps -آباد as one word (سیدآباد, like Asadabad/Faizabad), Pashto ې/ټ/ګ
 * follow the city list (جلرېز like ګردېز, درونټه like کوټ, سالنګ like
 * the Salang highway string in routeFacts.ts). Darunta's Pashto درونټه
 * and Jalrez's جلریز/جلرېز are Wikipedia-grounded; the rest are the
 * standard gazetteer forms. One codepoint rule: Pashto /g/ is ګ U+06AB,
 * Dari /g/ is گ U+06AF — never swap them (a global replace once did).
 * Display-only, like cityDisplayName/provinceDisplayName: keys, matching
 * and guide links stay on the English stop name, and a town with no
 * guide entry still renders as plain text, never an invented link.
 */
const STOP_NAMES: Record<string, { fa: string; ps: string }> = {
  'Aliabad': { fa: 'علی‌آباد', ps: 'علی‌آباد' },
  'Darunta': { fa: 'درونته', ps: 'درونټه' },
  'Doshi': { fa: 'دوشی', ps: 'دوشي' },
  'Jabal Saraj': { fa: 'جبل‌سراج', ps: 'جبل سراج' },
  'Jalrez': { fa: 'جلریز', ps: 'جلرېز' },
  'Karukh': { fa: 'کرخ', ps: 'کرخ' },
  'Kholm': { fa: 'خلم', ps: 'خلم' },
  'Qarabagh': { fa: 'قره‌باغ', ps: 'قره باغ' },
  'Salang': { fa: 'سالنگ', ps: 'سالنګ' },
  'Sarobi': { fa: 'سروبی', ps: 'سروبي' },
  'Saydabad': { fa: 'سیدآباد', ps: 'سیدآباد' },
  'Takht-e-Pul': { fa: 'تخت‌پل', ps: 'تخت پل' },
};

/**
 * The name to SHOW for an intermediate stop in the given UI language.
 * A stop that is one of the 42 cities shows its city name; a town in
 * the gazetteer above shows its Dari/Pashto name; anything else stands
 * in English — never blank, never invented.
 * `liveCities` (when the caller has the fetched list) is checked before
 * the built-in list, so a live row's localized name wins.
 */
export function stopDisplayName(
  name: string,
  lang: Language,
  liveCities?: City[],
): string {
  const c =
    liveCities?.find((cc) => cc.name === name) ??
    FALLBACK_CITIES.find((cc) => cc.name === name);
  if (c) return cityDisplayName(c, lang);
  if (lang === 'fa' || lang === 'ps') {
    const names = STOP_NAMES[name];
    if (names) return lang === 'fa' ? names.fa : names.ps;
  }
  return name;
}

/**
 * URL slugs for cities (real-URL routing, 2026-11-15). The slug is the
 * English name lowercased with every non-alphanumeric run collapsed to
 * one hyphen: "Mazar-i-Sharif" -> "mazar-i-sharif". English names are
 * the stable key everywhere (cityByName, routeFacts, STOP_NAMES), so
 * the slug is stable too — and a slug always resolves back through
 * the built-in 42-city list, never through the live database, so a
 * deep link works before the first fetch lands. All 42 slugs are
 * unique (the router rig's static pre-flight proves it every run),
 * and no slug is a prefix of another, so a route pair
 * "mazar-i-sharif-herat" splits in exactly one place.
 */
export function citySlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function cityBySlug(slug: string): City | undefined {
  if (!slug) return undefined;
  return FALLBACK_CITIES.find((c) => citySlug(c.name) === slug);
}

/**
 * Resolve a city id against the live list. A deep link carries a
 * fallback id ("fallback-kabul"); the live rows carry database UUIDs.
 * fetchTrips queries routes by city id, so a fallback id would find
 * no trips — resolve it to the live row by English name (the same
 * fallback->real remap HomePage does at selection time). An id that
 * already lives in the list passes through untouched, so in-app
 * navigation and rig mocks (whose "live" rows keep fallback ids)
 * are unaffected. Unknown ids pass through unchanged — the caller
 * decides what an unresolvable id means.
 */
export function resolveCityId(id: string, liveCities: City[]): string {
  if (!id) return id;
  if (liveCities.some((c) => c.id === id)) return id;
  const fb = FALLBACK_CITIES.find((c) => c.id === id);
  if (fb) {
    const live = liveCities.find((c) => c.name === fb.name);
    if (live) return live.id;
  }
  return id;
}
