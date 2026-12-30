/** Organization build (bank 49 §4.1–§4.5): the library's axes.
 *
 * THEMES — the closed list of 11 (org file 01 §5; the 11th, 'daily-life',
 * added by parent ruling 2). FA/PS theme names were supplied by the
 * Translation Fix build (2026-11-27, phase-3 audit D-4): composed forms,
 * listed in translation-fix-report.md for the owner's ear — until they
 * shipped, fa/ps were '' and the Themes page printed English.
 *
 * ROLES — the closed Lives list of 8 (org file 01 §4). FA/PS shelf
 * names supplied by the same build, on the same terms.
 *
 * PROVINCES — the 34 province ids with their region (bank 49 §4.2
 * grouping). Province NAMES are not duplicated here: they live in
 * `src/lib/cities.ts` (`provinceDisplayName`, all three languages).
 * Region names are English-only for now, same pending rule. */
import type { L3, RoleId, ThemeId } from './types';

export interface ThemeDef { id: ThemeId; name: L3 }
export const THEMES: ThemeDef[] = [
  { id: 'rulers-power', name: { en: 'Rulers & Power', fa: 'حاکمان و قدرت', ps: 'حاکمان او ځواک' } },
  { id: 'poets-word', name: { en: 'Poets & the Written Word', fa: 'شاعران و سخنِ مکتوب', ps: 'شاعران او ادبیات' } },
  { id: 'faith-shrines', name: { en: 'Faith & Shrines', fa: 'ایمان و زیارتگاه‌ها', ps: 'ایمان او زیارتونه' } },
  { id: 'war-empires', name: { en: 'War & Empires', fa: 'جنگ و امپراتوری‌ها', ps: 'جګړه او امپراتورۍ' } },
  { id: 'craft-trade', name: { en: 'Craft & Trade', fa: 'صنایع دستی و تجارت', ps: 'صنعت او تجارت' } },
  { id: 'music-celebration', name: { en: 'Music & Celebration', fa: 'موسیقی و جشن', ps: 'موسیقي او جشن' } },
  { id: 'mountains-water', name: { en: 'Mountains & Water', fa: 'کوه‌ها و آب', ps: 'غرونه او اوبه' } },
  { id: 'women', name: { en: 'Women of Afghanistan', fa: 'زنان افغانستان', ps: 'د افغانستان ښځې' } },
  { id: 'sport-games', name: { en: 'Sport & Games', fa: 'ورزش و بازی‌ها', ps: 'ورزش او لوبې' } },
  { id: 'land-itself', name: { en: 'The Land Itself', fa: 'خودِ سرزمین', ps: 'پخپله ځمکه' } },
  { id: 'daily-life', name: { en: 'Daily Life & Society', fa: 'زندگی روزمره و جامعه', ps: 'ورځنی ژوند او ټولنه' } },
];
export const themeName = (id: ThemeId, lang: 'en' | 'fa' | 'ps'): string => {
  const t = THEMES.find((x) => x.id === id);
  if (!t) return id;
  return t.name[lang] || t.name.en;
};

export interface RoleDef { id: RoleId; name: L3 }
export const ROLES: RoleDef[] = [
  { id: 'ruler', name: { en: 'Rulers & Statesmen', fa: 'حاکمان و دولتمردان', ps: 'حاکمان او دولتي مشران' } },
  { id: 'commander', name: { en: 'Commanders', fa: 'قومندانان', ps: 'قومندانان' } },
  { id: 'poet-writer', name: { en: 'Poets & Writers', fa: 'شاعران و نویسندگان', ps: 'شاعران او لیکوالان' } },
  { id: 'scholar-saint', name: { en: 'Scholars & Saints', fa: 'علما و اولیا', ps: 'علما او اولیا' } },
  { id: 'artist-musician', name: { en: 'Artists & Musicians', fa: 'هنرمندان و موسیقی‌دانان', ps: 'هنرمندان او سندرغاړي' } },
  { id: 'athlete', name: { en: 'Athletes', fa: 'ورزشکاران', ps: 'لوبغاړي' } },
  { id: 'reformer-builder', name: { en: 'Reformers & Builders', fa: 'اصلاح‌گران و سازندگان', ps: 'اصلاح غوښتونکي او جوړوونکي' } },
  { id: 'woman-pioneer', name: { en: 'Women Pioneers', fa: 'زنان پیشگام', ps: 'مخکښې ښځې' } },
];
export const roleName = (id: RoleId, lang: 'en' | 'fa' | 'ps'): string => {
  const r = ROLES.find((x) => x.id === id);
  if (!r) return id;
  return r.name[lang] || r.name.en;
};

export type RegionId = 'kabul' | 'central' | 'north' | 'north-east' | 'east' | 'south-east' | 'south' | 'west';
export const REGIONS: { id: RegionId; name: L3 }[] = [
  { id: 'kabul', name: { en: 'Kabul', fa: 'کابل', ps: 'کابل' } },
  { id: 'central', name: { en: 'Central', fa: 'مرکزی', ps: 'مرکزي' } },
  { id: 'north', name: { en: 'North', fa: 'شمال', ps: 'شمال' } },
  { id: 'north-east', name: { en: 'North-East', fa: 'شمال‌شرق', ps: 'شمال ختیځ' } },
  { id: 'east', name: { en: 'East', fa: 'شرق', ps: 'ختیځ' } },
  { id: 'south-east', name: { en: 'South-East', fa: 'جنوب‌شرق', ps: 'جنوب ختیځ' } },
  { id: 'south', name: { en: 'South', fa: 'جنوب', ps: 'جنوب' } },
  { id: 'west', name: { en: 'West', fa: 'غرب', ps: 'لوېدیځ' } },
];
export const regionName = (id: RegionId, lang: 'en' | 'fa' | 'ps'): string => {
  const r = REGIONS.find((x) => x.id === id);
  if (!r) return id;
  return r.name[lang] || r.name.en;
};

export const PROVINCES: { id: string; region: RegionId }[] = [
  { id: 'kabul', region: 'kabul' },
  { id: 'kapisa', region: 'central' },
  { id: 'parwan', region: 'central' },
  { id: 'wardak', region: 'central' },
  { id: 'logar', region: 'central' },
  { id: 'panjshir', region: 'central' },
  { id: 'bamyan', region: 'central' },
  { id: 'daykundi', region: 'central' },
  { id: 'balkh', region: 'north' },
  { id: 'jowzjan', region: 'north' },
  { id: 'faryab', region: 'north' },
  { id: 'sar-e-pol', region: 'north' },
  { id: 'samangan', region: 'north' },
  { id: 'badakhshan', region: 'north-east' },
  { id: 'takhar', region: 'north-east' },
  { id: 'kunduz', region: 'north-east' },
  { id: 'baghlan', region: 'north-east' },
  { id: 'nangarhar', region: 'east' },
  { id: 'laghman', region: 'east' },
  { id: 'kunar', region: 'east' },
  { id: 'nuristan', region: 'east' },
  { id: 'paktia', region: 'south-east' },
  { id: 'paktika', region: 'south-east' },
  { id: 'khost', region: 'south-east' },
  { id: 'ghazni', region: 'south-east' },
  { id: 'kandahar', region: 'south' },
  { id: 'helmand', region: 'south' },
  { id: 'zabul', region: 'south' },
  { id: 'uruzgan', region: 'south' },
  { id: 'nimruz', region: 'south' },
  { id: 'herat', region: 'west' },
  { id: 'badghis', region: 'west' },
  { id: 'farah', region: 'west' },
  { id: 'ghor', region: 'west' },
];
export const provinceRegion = (id: string): RegionId | undefined =>
  PROVINCES.find((p) => p.id === id)?.region;

/** English province names are the ids themselves in the city data
 *  ('sar-e-pol'); for display they title-case ('Sar-e-Pol'). FA/PS
 *  names come from provinceDisplayName in cities.ts as before. */
export function provinceDisplayEn(id: string): string {
  return id.split('-').map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w)).join('-');
}
