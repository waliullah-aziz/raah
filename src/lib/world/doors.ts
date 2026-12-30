import type { Door, EraId, L3 } from './types';
import { worldMedia } from './config';

const C = (author: string, license: string, page: string) => ({ author, license, page });
const G = (slug: string) => worldMedia(`gallery/${slug}-card.webp`);

/**
 * The seven doors + the era names — kept in their own tiny module so
 * the world chrome (WorldLayout) and the booking shell never pull
 * the story index into the main bundle. src/lib/world/index.ts
 * re-exports both for page code.
 */

export const ERAS: Record<EraId, L3> = {
  ancient: { en: 'The Deep Past', fa: 'گذشتهٔ دور', ps: 'لرغونی تېر' },
  greek: { en: 'The Greek Centuries', fa: 'قرن‌های یونانی', ps: 'یوناني پېړۍ' },
  buddhist: { en: 'The Buddhist Road', fa: 'راه بودایی', ps: 'بودایي لاره' },
  golden: { en: 'The Golden Age', fa: 'عصر طلایی', ps: 'طلایي پېړۍ' },
  timurid: { en: "Timur's Heirs", fa: 'وارثان تیمور', ps: 'د تیمور وارثان' },
  modern: { en: 'The Modern Century', fa: 'قرن معاصر', ps: 'معاصره پېړۍ' },
  living: { en: 'Living Memory', fa: 'حافظهٔ زنده', ps: 'ژوندۍ حافظه' },
};

export const DOORS: Door[] = [
  {
    id: 'glance',
    name: { en: 'At a Glance', fa: 'در یک نگاه', ps: 'په یوه کتنه کې' },
    line: { en: 'Afghanistan in 30 seconds — the country in numbers.', fa: 'افغانستان در ۳۰ ثانیه — کشور با اعداد.', ps: 'افغانستان په ۳۰ ثانیو کې — هېواد په شمېرو کې.' },
    image: G('afghanistan-map-cia'),
    imageCredit: C('Central Intelligence Agency', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Afghanistan_Physiography_2002.jpg'),
  },
  {
    id: 'story',
    name: { en: 'The Story of the Land', fa: 'داستان این سرزمین', ps: 'د ځمکې کیسه' },
    line: { en: '6,000 years. One land. The story starts here.', fa: '۶٬۰۰۰ سال. یک سرزمین. داستان از اینجا شروع می‌شود.', ps: '۶٬۰۰۰ کاله. یوه ځمکه. کیسه له همدې ځایه پیلېږي.' },
    image: G('remnants-1842'),
    imageCredit: C('Elizabeth Thompson (Lady Butler)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Remnants_of_an_army2.jpg'),
  },
  {
    id: 'places',
    name: { en: 'Places of Wonder', fa: 'جاهای شگفت‌انگیز', ps: 'حیرانوونکي ځایونه' },
    line: { en: 'A Greek city in Afghanistan? Yes — and Alexander’s fortress too.', fa: 'شهری یونانی در افغانستان؟ بله — و دژ اسکندر هم هست.', ps: 'یوناني ښار په افغانستان کې؟ هو — او د سکندر کلا هم شته.' },
    image: G('jam-valley'),
    imageCredit: C('AhmadElhan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Minaret_Jam_ghor_Afghanistan.jpg'),
  },
  {
    id: 'people',
    name: { en: 'The People & Their Ways', fa: 'مردم و رسومشان', ps: 'خلک او دودونه یې' },
    line: { en: 'From kings to grandmothers — the people of this land, face by face.', fa: 'از پادشاه تا مادربزرگ — مردم این سرزمین، چهره به چهره.', ps: 'له پاچا څخه تر نیا پورې — د دې ځمکې خلک، مخ په مخ.' },
    image: G('kabul-market-scene'),
    imageCredit: C('Hogai Aryoubi', 'CC0', 'https://commons.wikimedia.org/wiki/File:Kabul_market_scene.jpg'),
  },
  {
    id: 'land',
    name: { en: 'The Living Land', fa: 'سرزمین زنده', ps: 'ژوندۍ ځمکه' },
    line: { en: 'Six blue lakes on the roof of the world.', fa: 'شش دریاچهٔ آبی بر بام جهان.', ps: 'شپږ آبي جهیلونه د نړۍ پر بام.' },
    image: G('band-e-amir-pano'),
    imageCredit: C('Danial f4', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:DSC8188-Pano_Band-E_Amir_National_Park.jpg'),
  },
  {
    id: 'hands',
    name: { en: 'Hands, Music & the Table', fa: 'دست‌ها، موسیقی و سفره', ps: 'لاسونه، موسیقي او دسترخوان' },
    line: { en: 'Six thousand years of blue stone — and a voice that never left.', fa: 'شش هزار سال سنگ آبی — و صدایی که هرگز نرفت.', ps: 'شپږ زره کاله آبي ډبره — او یو غږ چې هېڅکله لاړ نه شو.' },
    image: G('carpet-weaving-2'),
    imageCredit: C('Sgt. Ken Scar (U.S. Army)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Arzu_Studio_Hope_creates_oasis_of_opportunity_for_Afghan_women_120620-A-ZU930-029.jpg'),
  },
  {
    id: 'gallery',
    name: { en: 'Gallery & Reading Room', fa: 'گالری و اتاق مطالعه', ps: 'ګالري او د لوستلو خونه' },
    line: { en: 'Photographs from every corner of the country — and free books to read.', fa: 'عکس‌هایی از هر گوشهٔ کشور — و کتاب‌هایی رایگان برای خواندن.', ps: 'د هر عکاس نوم او د هر انځور جواز ثبت دی.' },
    image: G('behzad-camel'),
    imageCredit: C('Kamāl ud-Dīn Behzād', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Behzad._Kamelkampf._Golestan_Palast.jpg'),
  },
];

