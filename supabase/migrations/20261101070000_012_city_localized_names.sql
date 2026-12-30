-- RAAH step 12: localized city names (Dari + Pashto) so the UI can show
-- کابل / هرات etc. when the language is set to Dari or Pashto.
-- The English `name` stays the canonical key for matching and remapping.

ALTER TABLE cities ADD COLUMN IF NOT EXISTS name_fa text;
ALTER TABLE cities ADD COLUMN IF NOT EXISTS name_ps text;

UPDATE cities SET name_fa = 'کابل', name_ps = 'کابل' WHERE name = 'Kabul';
UPDATE cities SET name_fa = 'هرات', name_ps = 'هرات' WHERE name = 'Herat';
UPDATE cities SET name_fa = 'قندهار', name_ps = 'کندهار' WHERE name = 'Kandahar';
UPDATE cities SET name_fa = 'مزار شریف', name_ps = 'مزار شریف' WHERE name = 'Mazar-i-Sharif';
UPDATE cities SET name_fa = 'جلال‌آباد', name_ps = 'جلال‌آباد' WHERE name = 'Jalalabad';
UPDATE cities SET name_fa = 'کندز', name_ps = 'کندز' WHERE name = 'Kunduz';
UPDATE cities SET name_fa = 'بامیان', name_ps = 'بامیان' WHERE name = 'Bamyan';
UPDATE cities SET name_fa = 'غزنی', name_ps = 'غزنی' WHERE name = 'Ghazni';
UPDATE cities SET name_fa = 'میمنه', name_ps = 'میمنه' WHERE name = 'Maimana';
UPDATE cities SET name_fa = 'پلخمری', name_ps = 'پلخمری' WHERE name = 'Pul-e-Khumri';
UPDATE cities SET name_fa = 'لشکرگاه', name_ps = 'لښکرګاه' WHERE name = 'Lashkar Gah';
UPDATE cities SET name_fa = 'تالقان', name_ps = 'تالقان' WHERE name = 'Taloqan';
UPDATE cities SET name_fa = 'فیض‌آباد', name_ps = 'فیض‌آباد' WHERE name = 'Faizabad';
UPDATE cities SET name_fa = 'ایبک', name_ps = 'ایبک' WHERE name = 'Aybak';
UPDATE cities SET name_fa = 'سرپل', name_ps = 'سرپل' WHERE name = 'Sar-e Pol';
UPDATE cities SET name_fa = 'قلعه‌نو', name_ps = 'قلعه‌نو' WHERE name = 'Qala-e Naw';
UPDATE cities SET name_fa = 'فیروزکوه', name_ps = 'فیروزکوه' WHERE name = 'Firozkoh';
UPDATE cities SET name_fa = 'ترین‌کوت', name_ps = 'ترين کوټ' WHERE name = 'Tarin Kot';
UPDATE cities SET name_fa = 'قلات', name_ps = 'قلات' WHERE name = 'Qalat';
UPDATE cities SET name_fa = 'فراه', name_ps = 'فراه' WHERE name = 'Farah';
UPDATE cities SET name_fa = 'زرنج', name_ps = 'زرنج' WHERE name = 'Zaranj';
UPDATE cities SET name_fa = 'گردیز', name_ps = 'ګردېز' WHERE name = 'Gardez';
UPDATE cities SET name_fa = 'خوست', name_ps = 'خوست' WHERE name = 'Khost';
UPDATE cities SET name_fa = 'اسدآباد', name_ps = 'اسدآباد' WHERE name = 'Asadabad';
UPDATE cities SET name_fa = 'مهترلام', name_ps = 'مهترلام' WHERE name = 'Mehtar Lam';
UPDATE cities SET name_fa = 'پارون', name_ps = 'پارون' WHERE name = 'Parun';
UPDATE cities SET name_fa = 'بازارک', name_ps = 'بازارک' WHERE name = 'Bazarak';
UPDATE cities SET name_fa = 'نیلی', name_ps = 'نیلی' WHERE name = 'Nili';
UPDATE cities SET name_fa = 'میدان‌شهر', name_ps = 'ميدان ښار' WHERE name = 'Maidan Shar';
UPDATE cities SET name_fa = 'چاریکار', name_ps = 'چاریکار' WHERE name = 'Charikar';
UPDATE cities SET name_fa = 'محمود راقی', name_ps = 'محمود راقی' WHERE name = 'Mahmud-e Raqi';
UPDATE cities SET name_fa = 'پل‌علم', name_ps = 'پل‌علم' WHERE name = 'Pul-e Alam';
UPDATE cities SET name_fa = 'شرن', name_ps = 'ښرنه' WHERE name = 'Sharan';
UPDATE cities SET name_fa = 'شبرغان', name_ps = 'شبرغان' WHERE name = 'Sheberghan';
UPDATE cities SET name_fa = 'حیرتان', name_ps = 'حیرتان' WHERE name = 'Hairatan';
UPDATE cities SET name_fa = 'اسلام‌قلعه', name_ps = 'اسلام‌قلعه' WHERE name = 'Islam Qala';
UPDATE cities SET name_fa = 'تورغندی', name_ps = 'تورغونډۍ' WHERE name = 'Torghundi';
UPDATE cities SET name_fa = 'سپین‌بولدک', name_ps = 'سپین بولدک' WHERE name = 'Spin Boldak';
UPDATE cities SET name_fa = 'تورخم', name_ps = 'تورخم' WHERE name = 'Torkham';
UPDATE cities SET name_fa = 'شیندند', name_ps = 'شينډنډ' WHERE name = 'Shindand';
UPDATE cities SET name_fa = 'دلارام', name_ps = 'دلارام' WHERE name = 'Delaram';
UPDATE cities SET name_fa = 'گرشک', name_ps = 'ګرشک' WHERE name = 'Gereshk';
