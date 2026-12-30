/** Biographical Register, tranche 1 (bank 49 §4.4/§4.7; org file 04,
 *  ported verbatim). 17 EN-complete rows. The fa/ps script forms were
 *  supplied by the Translation Fix build (2026-11-27, phase-3 audit
 *  D-5): glossary-binding forms (bank 51 §2.3 / bank 52 §3.3) where they
 *  exist, the sibling language's verified form mirrored under the other
 *  standard's codepoint rules, and standard Afghan-media forms for the
 *  rest — every supplied form is listed in translation-fix-report.md
 *  for verification. Until that build the page printed the English form
 *  with the pending marker. Every scope limit in file 04's ledger is
 *  binding on what these rows print. */
import type { RoleId } from './types';

export interface RegisterRow { slug: string; name: { en: string; fa: string; ps: string };
  years: string; role: RoleId; breath: string; storySlug?: string }
export const REGISTER_ROWS: RegisterRow[] = [
  { slug: 'sibghatullah-mujaddedi', name: { en: 'Sibghatullah Mujaddedi', fa: 'صبغت‌الله مجددی', ps: 'صبغت الله مجددي' }, years: 'd. 2019', role: 'ruler', breath: 'Interim president for two months in 1992 — the first president after the communist government fell; later chaired the 2003 constitutional Loya Jirga and the upper house of parliament.', storySlug: 'sibghatullah-mujaddedi' },
  { slug: 'gulbuddin-hekmatyar', name: { en: 'Gulbuddin Hekmatyar', fa: 'گلبدین حکمتیار', ps: 'ګلبدین حکمتیار' }, years: 'PM under the 1993 Islamabad Accord', role: 'ruler', breath: 'Leader of Hezb-e Islami; prime minister under the Islamabad Accord of 7 March 1993 (LOC). Britannica records his forces’ rocket attacks on Kabul in the years that followed.' },
  { slug: 'mohammad-hassan-akhund', name: { en: 'Mohammad Hassan Akhund', fa: 'محمد حسن آخوند', ps: 'محمد حسن اخوند' }, years: 'acting de facto PM (UN record, 2023)', role: 'ruler', breath: 'Named by the UN Monitoring Team in 2023 as acting de facto prime minister; the UN sanctions list of 2001 records him as a Taliban foreign minister and governor of Kandahar.' },
  { slug: 'mohammad-yaqoob', name: { en: 'Mohammad Yaqoob (Mullah Yaqoob)', fa: 'محمد یعقوب', ps: 'محمد یعقوب' }, years: 'acting defence minister (UN record, 2023)', role: 'ruler', breath: 'Acting defence minister in the post-2021 de facto administration (UN, 2023); the UN report names him as a son of Taliban founder Mullah Omar.' },
  { slug: 'karim-khalili', name: { en: 'Muhammad Karim Khalili', fa: 'محمد کریم خلیلی', ps: 'محمد کریم خلیلي' }, years: 'second vice-president 2004–2014', role: 'ruler', breath: 'Leader of Hezb-e Wahdat from Behsud, Wardak; second vice-president under President Karzai 2004–2014, then chairman of the High Peace Council 2017–2020.' },
  { slug: 'mohammad-qasim-fahim', name: { en: 'Mohammad Qasim Fahim', fa: 'محمد قاسم فهیم', ps: 'محمد قاسم فهیم' }, years: 'defence minister 2002–2004', role: 'commander', breath: 'Served under Ahmad Shah Massoud against the Soviets; succeeded him as the United Front’s military commander in 2001; defence minister 2002–2004.' },
  { slug: 'yunus-qanuni', name: { en: 'Yunus Qanuni', fa: 'یونس قانونی', ps: 'یونس قانوني' }, years: 'b. 1957', role: 'ruler', breath: 'Born in the Panjshir Valley in 1957; interior minister in the interim government, then elected speaker of the Wolesi Jirga in 2005.' },
  { slug: 'ahmad-zia-massoud', name: { en: 'Ahmad Zia Massoud', fa: 'احمد ضیاء مسعود', ps: 'احمد ضیا مسعود' }, years: 'first vice-president 2004–2009', role: 'ruler', breath: 'Younger brother of Ahmad Shah Massoud; first vice-president 2004–2009; later Ghani’s special representative for reforms, dismissed in April 2017.' },
  { slug: 'mohammad-sarwar-danish', name: { en: 'Mohammad Sarwar Danish', fa: 'محمد سرور دانش', ps: 'محمد سرور دانش' }, years: 'second vice-president 2014–2021', role: 'ruler', breath: 'From Daikundi; justice and higher-education minister under Karzai, then second vice-president under Ghani from 2014 to August 2021.' },
  { slug: 'amrullah-saleh', name: { en: 'Amrullah Saleh', fa: 'امرالله صالح', ps: 'امرالله صالح' }, years: 'NDS head 2004–2010', role: 'ruler', breath: 'Head of the National Directorate of Security 2004–2010; later interior minister (2018–19) and first vice-president.' },
  { slug: 'rangin-dadfar-spanta', name: { en: 'Rangin Dadfar Spanta', fa: 'رنگین دادفر سپنتا', ps: 'رنګین دادفر سپنتا' }, years: 'foreign minister 2006–2010', role: 'ruler', breath: 'Herat-born political scientist from Aachen University; foreign minister 2006–2010, then national security adviser to President Karzai.' },
  { slug: 'zalmai-rassoul', name: { en: 'Zalmai Rassoul', fa: 'زلمی رسول', ps: 'زلمی رسول' }, years: 'foreign minister 2010–2013', role: 'ruler', breath: 'Kabul-born physician trained in Paris; foreign minister 2010–2013, who launched the Heart of Asia–Istanbul Process in 2011.' },
  { slug: 'nadr-muhammad-khan', name: { en: 'Nadr Muhammad Khan', fa: 'نادر محمد خان', ps: 'نادر محمد خان' }, years: 'd. 1650', role: 'ruler', breath: 'Janid dynast who held Balkh and Badakhshan while his brother ruled Bukhara; restored after the Mughal occupation of 1646–47, he abdicated to his son and died in 1650.' },
  { slug: 'subhan-quli-khan', name: { en: 'Subhan Quli Khan', fa: 'سبحان قلی خان', ps: 'سبحان قلي خان' }, years: 'khan at Bukhara from 1680', role: 'ruler', breath: 'Son of Nadr Muhammad Khan; succeeded him in Balkh and Badakhshan, then became khan at Bukhara in 1680.' },
  { slug: 'hibatullah-akhundzada', name: { en: 'Hibatullah Akhundzada', fa: 'هیبت‌الله آخوندزاده', ps: 'هیبت الله اخوندزاده' }, years: 'leader of the Taliban (accession year not admitted)', role: 'ruler', breath: 'Leader of the Taliban as Amir al-Mu’minin; the UN Monitoring Team (2023) records his decrees as final, neither amendable nor reversible, and his base in Kandahar.' },
  { slug: 'abdul-ghani-baradar', name: { en: 'Abdul Ghani Baradar', fa: 'عبدالغنی برادر', ps: 'عبدالغني برادر' }, years: 'acting first deputy PM (UN record, 2023)', role: 'ruler', breath: 'Acting first deputy prime minister in the post-2021 de facto administration, as recorded by the UN Monitoring Team in 2023.' },
  { slug: 'sirajuddin-haqqani', name: { en: 'Sirajuddin Haqqani', fa: 'سراج‌الدین حقانی', ps: 'سراج الدین حقاني' }, years: 'acting interior minister (UN record, 2023)', role: 'ruler', breath: 'Acting minister of interior in the post-2021 de facto administration, as recorded by the UN Monitoring Team in 2023.' },
];
