import {
  BRANCHES,
  FALLBACK_CATEGORIES,
  MENU_ITEMS,
  type Branch,
  type Lang,
  type MenuCategoryInfo,
  type MenuItem,
  type MenuModifier,
} from "@/data/halaburger";

const DEFAULT_IMAGE = "https://images.taker.io/halaburger/1786540831_NiMn8C.jpg";

export interface TakerLocalizedText {
  en?: string | null;
  ar?: string | null;
}

export interface TakerBranchRaw {
  id: number;
  address?: string | null;
  delivery_fee?: number | null;
  is_curbside?: number | boolean | null;
  is_pickup?: number | boolean | null;
  min_order?: number | null;
  name?: TakerLocalizedText | null;
  phone?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  working_now?: boolean | null;
  working_hours?: string | null;
}

export interface TakerModifierOptionRaw {
  id: number;
  price?: number | null;
  calories?: number | null;
  is_default?: number | null;
  branch_option_out_of_stock?: number | null;
  name?: TakerLocalizedText | null;
}

export interface TakerModifierRaw {
  id: number;
  minimum?: number | null;
  maximum?: number | null;
  required?: number | null;
  multi_choice?: number | null;
  name?: TakerLocalizedText | null;
  options?: TakerModifierOptionRaw[];
}

export interface TakerProductRaw {
  id: number;
  category_id?: number | null;
  price?: number | null;
  original_price?: number | null;
  calories?: number | null;
  image?: string | null;
  out_of_stock?: number | null;
  has_cashback?: boolean | null;
  name?: TakerLocalizedText | null;
  description?: TakerLocalizedText | null;
  promotional_text?: {
    promotion_name?: TakerLocalizedText | null;
  } | null;
  modifiers?: TakerModifierRaw[];
}

export interface TakerCategoryRaw {
  id: number;
  name?: TakerLocalizedText | null;
  items?: {
    data?: TakerProductRaw[];
  } | null;
}

export interface LiveStorefrontPayload {
  source: "taker" | "fallback";
  syncedAt: string;
  activeBranchId: string;
  branches: Branch[];
  categories: MenuCategoryInfo[];
  items: MenuItem[];
}

const BRANCH_META_FALLBACK: Record<
  number,
  { enName: string; arName: string; zoneKey: Branch["zoneKey"]; zone: Record<Lang, string> }
> = {
  26: { enName: "King Faisal", arName: "الملك فيصل", zoneKey: "east", zone: { ar: "شرق الرياض", en: "East Riyadh" } },
  27: { enName: "Al Ghadir", arName: "الغدير", zoneKey: "north", zone: { ar: "شمال الرياض", en: "North Riyadh" } },
  28: { enName: "Laban", arName: "لبن", zoneKey: "west", zone: { ar: "غرب الرياض", en: "West Riyadh" } },
  29: { enName: "Hittin", arName: "حطين", zoneKey: "north", zone: { ar: "شمال الرياض", en: "North Riyadh" } },
  30: { enName: "Shubra", arName: "شبرا", zoneKey: "south", zone: { ar: "جنوب الرياض", en: "South Riyadh" } },
  31: { enName: "Tuwaiq", arName: "طويق", zoneKey: "west", zone: { ar: "غرب الرياض", en: "West Riyadh" } },
  32: { enName: "Al Yasmeen", arName: "الياسمين", zoneKey: "north", zone: { ar: "شمال الرياض", en: "North Riyadh" } },
  33: { enName: "An Naseem", arName: "النسيم", zoneKey: "east", zone: { ar: "شرق الرياض", en: "East Riyadh" } },
  34: { enName: "Al Janadriyyah", arName: "الجنادرية", zoneKey: "east", zone: { ar: "شرق الرياض", en: "East Riyadh" } },
  35: { enName: "Al Munsiyah", arName: "المونسية", zoneKey: "east", zone: { ar: "شرق الرياض", en: "East Riyadh" } },
};

function cleanPosName(raw?: string | null): string {
  if (!raw) return "";
  return raw
    .replace(/\s*[-–]\s*[mMtT]\b/g, "")
    .replace(/\s+[mMtT]$/g, "")
    .trim();
}

function normalizeCategoryNameEn(raw?: string | null): string {
  const cleaned = (raw ?? "").trim();
  if (!cleaned) return "Menu";
  if (cleaned.toUpperCase() === "FRISE") return "Fries";
  if (cleaned.toUpperCase() === "BOXES") return "Boxes";
  if (cleaned.toUpperCase() === "BURGER") return "Burgers";
  if (cleaned.toUpperCase() === "SIDES") return "Sides";
  if (cleaned.toUpperCase() === "BEVERAGES") return "Beverages";
  return cleaned
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

function mapBranch(raw: TakerBranchRaw): Branch {
  const meta = BRANCH_META_FALLBACK[raw.id] ?? {
    enName: raw.name?.en ?? `Branch ${raw.id}`,
    arName: raw.name?.ar ?? raw.name?.en ?? `فرع ${raw.id}`,
    zoneKey: "north" as const,
    zone: { ar: "الرياض", en: "Riyadh" },
  };
  const rawEn = (raw.name?.en ?? "").trim();
  const hasArabic = /[\u0600-\u06FF]/.test(rawEn);
  const enName = (!hasArabic && rawEn) || meta.enName;
  const arName = (raw.name?.ar ?? "").trim() || meta.arName;
  const rawHours = (raw.working_hours ?? "").split(",")[0]?.trim() || "11:00 AM - 2:30 AM";

  const cleanHoursEn = rawHours.replace("Next day ", "");
  const cleanHoursAr = cleanHoursEn.replace(/\bAM\b/g, "ص").replace(/\bPM\b/g, "م");

  return {
    id: String(raw.id),
    takerId: raw.id,
    zoneKey: meta.zoneKey,
    zone: meta.zone,
    name: { en: enName, ar: arName },
    address: {
      en: (raw.address ?? "").trim() || `${enName}, Riyadh`,
      ar: (raw.address ?? "").trim() || `${arName}، الرياض`,
    },
    hours: {
      en: cleanHoursEn,
      ar: cleanHoursAr,
    },
    workingNow: Boolean(raw.working_now),
    curbside: Boolean(raw.is_curbside),
    pickup: Boolean(raw.is_pickup),
    deliveryFee: Number(raw.delivery_fee ?? 9),
    minOrder: Number(raw.min_order ?? 44),
    phone: raw.phone?.trim() || "[رقم هاتف الفرع - يضاف لاحقاً]",
    latitude: raw.latitude ?? undefined,
    longitude: raw.longitude ?? undefined,
    lateNight: rawHours.includes("02:") || rawHours.includes("03:"),
  };
}

function mapModifiers(rawModifiers?: TakerModifierRaw[]): MenuModifier[] {
  if (!Array.isArray(rawModifiers)) return [];
  return rawModifiers
    .filter((m) => Array.isArray(m.options) && m.options.length > 0)
    .map((m) => ({
      id: m.id,
      name: {
        en: cleanPosName(m.name?.en) || "Options",
        ar: (m.name?.ar ?? "").trim() || cleanPosName(m.name?.en) || "خيارات",
      },
      minimum: Number(m.minimum ?? 0),
      maximum: Number(m.maximum ?? 1),
      required: Boolean(m.required) || Number(m.minimum ?? 0) > 0,
      multiChoice: Boolean(m.multi_choice) || Number(m.maximum ?? 1) > 1,
      options: (m.options ?? []).map((opt) => ({
        id: opt.id,
        name: {
          en: cleanPosName(opt.name?.en) || "Option",
          ar: (opt.name?.ar ?? "").trim() || cleanPosName(opt.name?.en) || "خيار",
        },
        price: Number(opt.price ?? 0),
        calories: opt.calories ?? null,
        isDefault: Boolean(opt.is_default),
        outOfStock: Boolean(opt.branch_option_out_of_stock),
      })),
    }));
}

function mapProduct(raw: TakerProductRaw, categorySlug: string, categoryEn: string): MenuItem {
  const enName = cleanPosName(raw.name?.en) || "Hala Burger Item";
  const arName = cleanPosName(raw.name?.ar) || enName;
  const enDesc = (raw.description?.en ?? "").trim();
  const arDesc = (raw.description?.ar ?? "").trim() || enDesc;
  const combined = `${enName} ${arName} ${enDesc}`.toLowerCase();
  const isSpicy =
    combined.includes("spicy") ||
    combined.includes("nashville") ||
    combined.includes("jalapeno") ||
    combined.includes("سبايسي") ||
    combined.includes("ناشفيل") ||
    combined.includes("هالبينو");

  const promoEn = raw.promotional_text?.promotion_name?.en?.trim();
  const promoAr = raw.promotional_text?.promotion_name?.ar?.trim();

  let badge: MenuItem["badge"];
  if (promoEn || promoAr) {
    badge = { label: { en: promoEn || promoAr || "", ar: promoAr || promoEn || "" }, tone: "gold" };
  } else if (categoryEn.toLowerCase().includes("exclusive")) {
    badge = { label: { en: "Exclusive Offer", ar: "عرض حصري" }, tone: "gold" };
  } else if (isSpicy) {
    badge = { label: { en: "Spicy 🌶️", ar: "حار 🌶️" }, tone: "gold" };
  } else if (categoryEn.toLowerCase().includes("box")) {
    badge = { label: { en: "Sharing Box", ar: "بوكس" }, tone: "dark" };
  }

  return {
    id: String(raw.id),
    takerId: raw.id,
    category: categorySlug,
    name: { en: enName, ar: arName },
    description: {
      en: enDesc || `${enName} prepared fresh to order by Hala Burger.`,
      ar: arDesc || `${arName} محضّر طازجاً عند الطلب من هلا برجر.`,
    },
    price: Number(raw.price ?? 0),
    originalPrice: raw.original_price ?? null,
    calories: Number(raw.calories ?? 0),
    image: raw.image || DEFAULT_IMAGE,
    hasCashback: Boolean(raw.has_cashback),
    outOfStock: Boolean(raw.out_of_stock),
    badge,
    isSpicy,
    modifiers: mapModifiers(raw.modifiers),
  };
}

/** Maps raw Taker.io branches & categories/products responses into storefront state. */
export function mapTakerResponses(
  branchesJson: { data?: TakerBranchRaw[] } | null | undefined,
  menuJson: { data?: TakerCategoryRaw[] } | null | undefined,
  branchId: number
): LiveStorefrontPayload | null {
  const branches = (branchesJson?.data ?? []).map(mapBranch);
  const categories: MenuCategoryInfo[] = [];
  const items: MenuItem[] = [];

  for (const cat of menuJson?.data ?? []) {
    const rawItems = (cat.items?.data ?? []).filter((it) => Number(it.price ?? 0) > 0);
    if (rawItems.length === 0) continue;

    const enCat = normalizeCategoryNameEn(cat.name?.en);
    const arCat = (cat.name?.ar ?? "").trim() || enCat;
    const slug = enCat.toLowerCase().includes("box") ? "boxes" : `cat-${cat.id}`;

    categories.push({
      id: slug,
      takerId: cat.id,
      name: { en: enCat, ar: arCat },
      count: rawItems.length,
    });

    for (const rawItem of rawItems) {
      items.push(mapProduct(rawItem, slug, enCat));
    }
  }

  if (branches.length === 0 || items.length === 0) {
    return null;
  }

  return {
    source: "taker",
    syncedAt: new Date().toISOString(),
    activeBranchId: String(branchId),
    branches,
    categories,
    items,
  };
}

export function getFallbackStorefrontPayload(branchId = 27): LiveStorefrontPayload {
  return {
    source: "fallback",
    syncedAt: new Date().toISOString(),
    activeBranchId: String(branchId),
    branches: BRANCHES,
    categories: FALLBACK_CATEGORIES,
    items: MENU_ITEMS,
  };
}
