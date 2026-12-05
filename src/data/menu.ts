import { LocalizedText, ProductVariant } from '../types';

export const HERO_IMAGE =
  '/src/assets/images/zigir_osh_yellow_chickpeas_1796457417574.jpg';

export const LOGO_IMAGE =
  '/src/assets/images/elosh_circle_logo_1796458047805.jpg';

export const CHEF_PHOTO =
  '/src/assets/images/elyor_oshpaz_portrait_1796458290098.jpg';

export const FREE_DELIVERY_THRESHOLD = 120000;
export const STANDARD_DELIVERY_FEE = 15000;

export const VENUE_INFO = {
  name: 'Iso Shashliklari',
  yandexShareUrl: 'https://yandex.uz/maps/-/CXw~e2Kp',
  lat: 41.257851,
  lon: 69.160126,
  phoneDisplay: '+998 90 071 82 00',
  phoneHref: 'tel:+998900718200',
  instagramHandle: '@elosh247',
  instagramUrl:
    'https://www.instagram.com/elosh247?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw==',
  address: {
    uz: 'Toshkent, Zargarlik ko‘chasi, 83',
    ru: 'Ташкент, улица Заргарлик, 83',
    en: '83 Zargarlik Street, Tashkent',
  },
  landmark: {
    uz: 'Al-Xorazmiy 2-mavzesi, 38-oilaviy poliklinika yaqinida',
    ru: 'Массив Ал-Хорезми 2, возле 38-й семейной поликлиники',
    en: 'Near Al-Khwarizmi 2 estate & Polyclinic #38',
  },
};

export function safeExternalHref(rawUrl?: string): string | undefined {
  if (!rawUrl) return undefined;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function buildYandexWidgetUrl(lat: number, lon: number, zoom = 16): string {
  const ll = `${lon.toFixed(6)}%2C${lat.toFixed(6)}`;
  return `https://yandex.uz/map-widget/v1/?ll=${ll}&z=${zoom}&pt=${ll}%2Cpm2rdm`;
}

export function buildYandexDirectUrl(lat: number, lon: number): string {
  return `https://yandex.uz/maps/?pt=${lon.toFixed(6)},${lat.toFixed(6)}&z=16&l=map`;
}

export function haversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const FLAGSHIP_PRODUCT: {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  ingredientsLine: LocalizedText;
  variants: ProductVariant[];
} = {
  id: 'elosh-zigir-oshi',
  title: {
    uz: 'Zig‘ir To‘y Oshi',
    ru: 'Зигир Той-Оши',
    en: 'Zigir Wedding Plov',
  },
  subtitle: {
    uz: 'Og‘izda eriydigan sara dona-dona guruch, mahalliy shirin va halol mol go‘shti, shirindan shakar sariq sabzi hamda no‘xat va mayizning Samarqand zig‘ir yog‘idagi mukammal uyg‘unligi.',
    ru: 'Отборный рассыпчатый рис, тающий во рту, нежная местная халяльная говядина, сладкая жёлтая морковь, нут и изюм в самаркандском льняном масле.',
    en: 'Melt-in-your-mouth separate rice grains, tender local halal beef, honey-sweet yellow carrots, plump chickpeas, and sweet raisins braised in Samarkand flaxseed oil.',
  },
  ingredientsLine: {
    uz: 'Samarqand zig‘ir yog‘i · Dona-dona guruch · Halol go‘sht · Sariq sabzi · No‘xat va mayiz',
    ru: 'Масло зигир · Рассыпчатый рис · Халяль говядина · Жёлтая морковь · Нут и изюм',
    en: 'Flaxseed oil · Separate rice · Halal beef · Yellow carrots · Chickpeas & raisins',
  },
  variants: [
    {
      id: '1x',
      label: { uz: '1 porsiya', ru: '1 порция', en: '1 Portion' },
      weight: { uz: '400 g', ru: '400 г', en: '400 g' },
      servings: { uz: '1 kishi', ru: '1 чел.', en: '1 guest' },
      price: 35000,
    },
    {
      id: '1.5x',
      label: { uz: '1.5 porsiya', ru: '1.5 порции', en: '1.5 Portion' },
      weight: { uz: '600 g', ru: '600 г', en: '600 g' },
      servings: { uz: 'Katta porsiya', ru: 'Большая', en: 'Generous' },
      price: 50000,
    },
    {
      id: 'set-2',
      label: { uz: '2 kishilik', ru: 'На 2 персоны', en: 'For 2 Guests' },
      weight: { uz: '900 g', ru: '900 г', en: '900 g' },
      servings: { uz: '2 kishi', ru: '2 чел.', en: '2 guests' },
      price: 70000,
    },
    {
      id: 'set-4',
      label: { uz: '4 kishilik', ru: 'На 4 персоны', en: 'For 4 Guests' },
      weight: { uz: '1.8 kg', ru: '1.8 кг', en: '1.8 kg' },
      servings: { uz: 'Oilaviy', ru: 'Семейный', en: 'Family' },
      price: 135000,
    },
  ],
};

export interface DistrictOption {
  uz: string;
  ru: string;
  en: string;
  lat: number;
  lon: number;
}

export const DISTRICTS: DistrictOption[] = [
  { uz: 'Uchtepa tumani', ru: 'Учтепинский район', en: 'Uchtepa District', lat: 41.2886, lon: 69.1744 },
  { uz: 'Chilonzor tumani', ru: 'Чиланзарский район', en: 'Chilonzor District', lat: 41.2742, lon: 69.2036 },
  { uz: 'Yunusobod tumani', ru: 'Юнусабадский район', en: 'Yunusobod District', lat: 41.3652, lon: 69.2866 },
  { uz: 'Mirzo Ulug‘bek tumani', ru: 'Мирзо-Улугбекский район', en: 'Mirzo Ulugbek District', lat: 41.3266, lon: 69.3358 },
  { uz: 'Yakkasaroy tumani', ru: 'Яккасарайский район', en: 'Yakkasaroy District', lat: 41.2867, lon: 69.2571 },
  { uz: 'Shayxontohur tumani', ru: 'Шайхантахурский район', en: 'Shayxontohur District', lat: 41.3227, lon: 69.2392 },
  { uz: 'Mirobod tumani', ru: 'Мирабадский район', en: 'Mirobod District', lat: 41.2943, lon: 69.2839 },
  { uz: 'Olmazor tumani', ru: 'Алмазарский район', en: 'Olmazor District', lat: 41.3452, lon: 69.2182 },
  { uz: 'Sergeli tumani', ru: 'Сергелийский район', en: 'Sergeli District', lat: 41.2248, lon: 69.2225 },
];
