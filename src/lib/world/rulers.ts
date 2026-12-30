/** The Rulers strip (bank 49 §4.5; org file 03, ported verbatim).
 *  23 rows in accession order: TIMELINE × role:'ruler' plus the two
 *  completion rows (Kalakani, Nadir Shah) a pure derivation would drop.
 *  Names are the live cards' own title forms; reigns are the cards' era
 *  spans. Neutral record only. */

export interface RulerRow { storySlug: string; person: string; timelineIdx: number;
  accession: string; name: { en: string; fa: string; ps: string }; reign: string; completion?: boolean }
export const RULERS_STRIP: RulerRow[] = [
  { storySlug: 'ahmad-shah-baba', person: 'ahmad-shah-baba', timelineIdx: 37, accession: '1747', name: { en: 'Ahmad Shah Baba', fa: 'احمد شاه بابا', ps: 'احمد شاه بابا' }, reign: '1747–1772' },
  { storySlug: 'timur-shah', person: 'timur-shah', timelineIdx: 48, accession: '1772', name: { en: 'Timur Shah', fa: 'تیمور شاه', ps: 'تیمور شاه' }, reign: '1772–1793' },
  { storySlug: 'zaman-shah', person: 'zaman-shah', timelineIdx: 51, accession: '1793', name: { en: 'Zaman Shah', fa: 'زمان شاه', ps: 'زمان شاه' }, reign: '1793–1800' },
  { storySlug: 'dost-mohammad', person: 'dost-mohammad', timelineIdx: 52, accession: '1826', name: { en: 'Dost Mohammad', fa: 'دوست‌محمد', ps: 'دوست محمد' }, reign: '1826–1863' },
  { storySlug: 'shah-shujah', person: 'shah-shujah', timelineIdx: 53, accession: '1839', name: { en: 'Shah Shujah', fa: 'شاه شجاع', ps: 'شاه شجاع' }, reign: '1803–1809 · 1839–1842' },
  { storySlug: 'sher-ali-khan', person: 'sher-ali-khan', timelineIdx: 55, accession: '1863', name: { en: 'Sher Ali Khan', fa: 'شیرعلی خان', ps: 'شېر علي خان' }, reign: '1863–1879' },
  { storySlug: 'mohammad-yaqub-khan', person: 'mohammad-yaqub-khan', timelineIdx: 58, accession: 'February 1879', name: { en: 'Mohammad Yaqub Khan', fa: 'محمد یعقوب خان', ps: 'محمد یعقوب خان' }, reign: '1879' },
  { storySlug: 'abdur-rahman', person: 'abdur-rahman', timelineIdx: 62, accession: 'July 1880', name: { en: 'Abdur Rahman', fa: 'عبدالرحمن', ps: 'عبدالرحمن' }, reign: '1880–1901' },
  { storySlug: 'habibullah-khan', person: 'habibullah-khan', timelineIdx: 67, accession: 'October 1901', name: { en: 'Habibullah Khan', fa: 'حبیب‌الله خان', ps: 'حبیب الله خان' }, reign: '1901–1919' },
  { storySlug: 'amanullah', person: 'amanullah', timelineIdx: 69, accession: '20 February 1919', name: { en: 'Amanullah', fa: 'امان‌الله', ps: 'امان‌الله' }, reign: '1919–1929' },
  { storySlug: 'kalakani-and-nadir-shah', person: 'kalakani', timelineIdx: 78, accession: 'January 1929', name: { en: 'Kalakani', fa: 'کلکانی', ps: 'کلکاني' }, reign: '1929', completion: true },
  { storySlug: 'kalakani-and-nadir-shah', person: 'nadir-shah', timelineIdx: 79, accession: '10 October 1929', name: { en: 'Nadir Shah', fa: 'نادر شاه', ps: 'نادر شاه' }, reign: '1929–1933', completion: true },
  { storySlug: 'zahir-shah', person: 'zahir-shah', timelineIdx: 82, accession: '8 November 1933', name: { en: 'Zahir Shah', fa: 'ظاهر شاه', ps: 'ظاهر شاه' }, reign: '1933–1973' },
  { storySlug: 'daoud-khan', person: 'daoud-khan', timelineIdx: 98, accession: '17 July 1973', name: { en: 'Daoud Khan', fa: 'داوود خان', ps: 'داوود خان' }, reign: '1973–1978' },
  { storySlug: 'nur-mohammad-taraki', person: 'nur-mohammad-taraki', timelineIdx: 101, accession: 'April 1978', name: { en: 'Nur Mohammad Taraki', fa: 'نور محمد ترکی', ps: 'نور محمد تره کی' }, reign: '1978–1979' },
  { storySlug: 'hafizullah-amin', person: 'hafizullah-amin', timelineIdx: 103, accession: 'September 1979', name: { en: 'Hafizullah Amin', fa: 'حفیظ‌الله امین', ps: 'حفیظ الله امین' }, reign: '1979' },
  { storySlug: 'babrak-karmal', person: 'babrak-karmal', timelineIdx: 104, accession: '27 December 1979', name: { en: 'Babrak Karmal', fa: 'ببرک کارمل', ps: 'ببرک کارمل' }, reign: '1979–1986' },
  { storySlug: 'mohammad-najibullah', person: 'mohammad-najibullah', timelineIdx: 107, accession: '1987', name: { en: 'Mohammad Najibullah', fa: 'محمد نجیب‌الله', ps: 'محمد نجیب‌الله' }, reign: '1987–1992' },
  { storySlug: 'sibghatullah-mujaddedi', person: 'sibghatullah-mujaddedi', timelineIdx: 109, accession: '28 April 1992', name: { en: 'Sibghatullah Mujaddedi', fa: 'صبغت‌الله مجددی', ps: 'صبغت الله مجددي' }, reign: '1992' },
  { storySlug: 'burhanuddin-rabbani', person: 'burhanuddin-rabbani', timelineIdx: 110, accession: '28 June 1992', name: { en: 'Burhanuddin Rabbani', fa: 'برهان‌الدین ربانی', ps: 'برهان الدین رباني' }, reign: '1992–1996' },
  { storySlug: 'mullah-omar', person: 'mullah-omar', timelineIdx: 113, accession: '1996', name: { en: 'Mullah Omar', fa: 'ملا عمر', ps: 'ملا عمر' }, reign: '1996–2001' },
  { storySlug: 'hamid-karzai', person: 'hamid-karzai', timelineIdx: 120, accession: '22 December 2001', name: { en: 'Hamid Karzai', fa: 'حامد کرزی', ps: 'حامد کرزی' }, reign: '2001–2014' },
  { storySlug: 'ashraf-ghani', person: 'ashraf-ghani', timelineIdx: 134, accession: '29 September 2014', name: { en: 'Ashraf Ghani', fa: 'اشرف غنی', ps: 'اشرف غني' }, reign: '2014–2021' },
];
