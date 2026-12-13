import type { Lang } from "./menu";

export interface Branch {
  id: string;
  takerId: number;
  zoneKey: "north" | "west" | "east" | "south";
  zone: Record<Lang, string>;
  name: Record<Lang, string>;
  address: Record<Lang, string>;
  hours: Record<Lang, string>;
  workingNow: boolean;
  curbside: boolean;
  pickup: boolean;
  deliveryFee: number;
  minOrder: number;
  phone?: string;
  latitude?: number;
  longitude?: number;
  googleMapsUrl?: string;
  lateNight?: boolean;
  distanceKm?: string;
}

export function buildGoogleMapsUrl(branch: Pick<Branch, "latitude" | "longitude" | "address" | "name" | "googleMapsUrl">): string {
  if (branch.googleMapsUrl) return branch.googleMapsUrl;
  if (branch.latitude && branch.longitude) {
    return `https://www.google.com/maps/search/?api=1&query=${branch.latitude},${branch.longitude}`;
  }
  const query = encodeURIComponent(`${branch.name.ar} ${branch.address.ar}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

/**
 * بيانات الفروع (ملف منفصل لسهولة التعديل والإضافة).
 * ملاحظة: أرقام الهواتف غير المتوفرة في البيانات الأساسية معلمة كـ [رقم هاتف الفرع - قيد التحديث]
 * ويتم استبدالها بالأرقام الحية عند المزامنة مع منصة المتجر.
 */
export const BRANCHES: Branch[] = [
  {
    id: "27",
    takerId: 27,
    zoneKey: "north",
    zone: { ar: "شمال الرياض", en: "North Riyadh" },
    name: { ar: "فرع الغدير", en: "Al Ghadir" },
    address: {
      ar: "3499 شارع السيل الكبير، حي الغدير، الرياض",
      en: "3499 Alsail Alkabeer Street, Al Ghadir, Riyadh 13311",
    },
    hours: { ar: "11:00 ص - 2:45 ص", en: "11:00 AM - 2:45 AM" },
    phone: "[+966535732743]",
    workingNow: true,
    curbside: true,
    pickup: true,
    deliveryFee: 9,
    minOrder: 44,
    lateNight: true,
  },
  {
    id: "32",
    takerId: 32,
    zoneKey: "north",
    zone: { ar: "شمال الرياض", en: "North Riyadh" },
    name: { ar: "فرع الياسمين", en: "Al Yasmeen" },
    address: {
      ar: "2754 الخيالة، حي الياسمين، الرياض",
      en: "2754 Al Khayalah, Al Yasmin, Riyadh 13326",
    },
    hours: { ar: "11:00 ص - 2:45 ص", en: "11:00 AM - 2:45 AM" },
    phone: "[رقم هاتف الفرع - يضاف لاحقاً]",
    workingNow: true,
    curbside: true,
    pickup: true,
    deliveryFee: 9,
    minOrder: 44,
    lateNight: true,
  },
  {
    id: "29",
    takerId: 29,
    zoneKey: "north",
    zone: { ar: "شمال الرياض", en: "North Riyadh" },
    name: { ar: "فرع حطين", en: "Hittin" },
    address: {
      ar: "3733 الإمام سعود بن فيصل، حي حطين، الرياض",
      en: "3733 Imam Saud Bin Faisal, Hittin, Riyadh 13517",
    },
    hours: { ar: "11:00 ص - 2:15 ص", en: "11:00 AM - 2:15 AM" },
    phone: "[+966535778393]",
    workingNow: true,
    curbside: true,
    pickup: true,
    deliveryFee: 9,
    minOrder: 44,
    lateNight: true,
  },
  {
    id: "28",
    takerId: 28,
    zoneKey: "west",
    zone: { ar: "غرب الرياض", en: "West Riyadh" },
    name: { ar: "فرع لبن", en: "Laban" },
    address: {
      ar: "الشفا 313، ظهرة لبن، الرياض",
      en: "Al Shafa 313, Dhahrat Laban, Riyadh 13781",
    },
    hours: { ar: "11:00 ص - 3:45 ص", en: "11:00 AM - 3:45 AM" },
    phone: "[+966535741633]",
    workingNow: true,
    curbside: true,
    pickup: true,
    deliveryFee: 9,
    minOrder: 44,
    lateNight: true,
  },
  {
    id: "31",
    takerId: 31,
    zoneKey: "west",
    zone: { ar: "غرب الرياض", en: "West Riyadh" },
    name: { ar: "فرع طويق", en: "Tuwaiq" },
    address: {
      ar: "6961 الذهبي، حي طويق، الرياض",
      en: "6961 Al Zahabi St, Tuwaiq, Riyadh 14928",
    },
    hours: { ar: "11:00 ص - 3:45 ص", en: "11:00 AM - 3:45 AM" },
    phone: "[رقم هاتف الفرع - يضاف لاحقاً]",
    workingNow: true,
    curbside: true,
    pickup: true,
    deliveryFee: 9,
    minOrder: 44,
    lateNight: true,
  },
  {
    id: "35",
    takerId: 35,
    zoneKey: "east",
    zone: { ar: "شرق الرياض", en: "East Riyadh" },
    name: { ar: "فرع المونسية", en: "Al Munsiyah" },
    address: {
      ar: "3994 المونسية، الرياض 13253",
      en: "3994 Al Munsiyah, Riyadh 13253",
    },
    hours: { ar: "12:30 م - 3:45 ص", en: "12:30 PM - 3:45 AM" },
    phone: "[+966550906042]",
    workingNow: true,
    curbside: true,
    pickup: true,
    deliveryFee: 9,
    minOrder: 44,
    lateNight: true,
  },
  {
    id: "34",
    takerId: 34,
    zoneKey: "east",
    zone: { ar: "شرق الرياض", en: "East Riyadh" },
    name: { ar: "فرع الجنادرية", en: "Al Janadriyyah" },
    address: {
      ar: "7220 أبي سالم التعايشي، حي الجنادرية، الرياض",
      en: "7220 Abi Salem Al-Taayishi, Al Janadriyah, Riyadh 13612",
    },
    hours: { ar: "12:30 م - 3:45 ص", en: "12:30 PM - 3:45 AM" },
    phone: "[رقم هاتف الفرع - يضاف لاحقاً]",
    workingNow: true,
    curbside: true,
    pickup: true,
    deliveryFee: 9,
    minOrder: 44,
    lateNight: true,
  },
  {
    id: "33",
    takerId: 33,
    zoneKey: "east",
    zone: { ar: "شرق الرياض", en: "East Riyadh" },
    name: { ar: "فرع النسيم", en: "An Naseem" },
    address: {
      ar: "6952 سعد بن أبي وقاص، النسيم الغربي، الرياض",
      en: "6952 Saad Ibn Abi Waqqas, An Nasim Al Gharbi, Riyadh 14235",
    },
    hours: { ar: "12:30 م - 2:45 ص", en: "12:30 PM - 2:45 AM" },
    phone: "[+966557891300]",
    workingNow: true,
    curbside: true,
    pickup: true,
    deliveryFee: 9,
    minOrder: 44,
    lateNight: true,
  },
  {
    id: "26",
    takerId: 26,
    zoneKey: "east",
    zone: { ar: "شرق الرياض", en: "East Riyadh" },
    name: { ar: "فرع الملك فيصل", en: "King Faisal" },
    address: {
      ar: "3640 الأمير بندر بن عبدالعزيز، الملك فيصل، الرياض",
      en: "3640 Prince Bandar Bin Abdulaziz, King Faisal Dt., Riyadh 13215",
    },
    hours: { ar: "11:00 ص - 3:45 ص", en: "11:00 AM - 3:45 AM" },
    phone: "[+966535736433]",
    workingNow: true,
    curbside: true,
    pickup: true,
    deliveryFee: 9,
    minOrder: 44,
    lateNight: true,
  },
  {
    id: "30",
    takerId: 30,
    zoneKey: "south",
    zone: { ar: "جنوب الرياض", en: "South Riyadh" },
    name: { ar: "فرع شبرا", en: "Shubra" },
    address: {
      ar: "7124 بديع الزمان الهمذاني، حي شبرا، الرياض",
      en: "7124 Badi Al-Zaman Al-Hamadhani, Shubra, Riyadh 12989",
    },
    hours: { ar: "11:00 ص - 3:45 ص", en: "11:00 AM - 3:45 AM" },
    phone: "[+966535923813]",
    workingNow: true,
    curbside: true,
    pickup: true,
    deliveryFee: 9,
    minOrder: 44,
    lateNight: true,
  },
];
