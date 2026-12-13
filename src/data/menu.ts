export type Lang = "ar" | "en";

export interface MenuModifierOption {
  id: number;
  name: Record<Lang, string>;
  price: number;
  calories?: number | null;
  isDefault?: boolean;
  outOfStock?: boolean;
}

export interface MenuModifier {
  id: number;
  name: Record<Lang, string>;
  minimum: number;
  maximum: number;
  required: boolean;
  multiChoice: boolean;
  options: MenuModifierOption[];
}

export interface MenuCategoryInfo {
  id: string;
  takerId?: number;
  name: Record<Lang, string>;
  count?: number;
}

export interface MenuItem {
  id: string;
  takerId?: number;
  category: string;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  price: number;
  originalPrice?: number | null;
  comboPrice?: number;
  calories: number;
  image: string;
  hasCashback?: boolean;
  outOfStock?: boolean;
  featured?: boolean;
  badge?: {
    label: Record<Lang, string>;
    tone: "gold" | "dark";
  };
  isSpicy?: boolean;
  includes?: Record<Lang, string[]>;
  modifiers?: MenuModifier[];
}

/**
 * قائمة الفئات والأطباق (ملف منفصل لسهولة التعديل والإضافة).
 * ملاحظة: الأسعار والبيانات الحالية مأخوذة من بيانات متجر هلا برجر في المشروع،
 * ويمكن تعديلها أو استبدالها بسهولة من هذا الملف.
 */
export const MENU_CATEGORIES: MenuCategoryInfo[] = [
  { id: "exclusive", name: { ar: "عروض حصرية", en: "Exclusive Offers" } },
  { id: "boxes", name: { ar: "بوكسات", en: "Boxes" } },
  { id: "meals", name: { ar: "وجبات", en: "Meals" } },
  { id: "burger", name: { ar: "البرجر", en: "Burgers" } },
  { id: "wrap", name: { ar: "راب", en: "Wraps" } },
  { id: "fries", name: { ar: "البطاطس", en: "Fries" } },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "220",
    takerId: 220,
    category: "meals",
    featured: true,
    name: { ar: "وجبة هلا سماش", en: "Hala Smash Meal" },
    description: {
      ar: "قطعتين من لحم بلاك آنجوس الفاخر مع جبن الشيدر، بصل مكرمل، وصوص هلا المميز، في خبز البريوش، تقدّم مع بطاطس ومشروب.",
      en: "Two Slices of Black Angus Beef with Cheddar Cheese, Caramelized Onion & Special Hala Sauce in Brioche Bread, Served with Fries & A Drink.",
    },
    price: 29,
    calories: 1199,
    image: "https://images.taker.io/halaburger/b8b1818c144b4ee1c9df240f044f5ed1.jpg",
    hasCashback: true,
    badge: { label: { ar: "الأكثر طلباً", en: "Best Seller" }, tone: "gold" },
  },
  {
    id: "269",
    takerId: 269,
    category: "meals",
    featured: true,
    name: { ar: "وجبة أولد سماش", en: "Old Smash Meal" },
    description: {
      ar: "شريحتين من لحم الأنجوس الفاخر مع بصل طازج، كاتشب وخردل، تقدّم مع البطاطس والمشروب.",
      en: "Two smashed Black Angus beef patties with fresh onions, ketchup, and mustard, served with fries & drink.",
    },
    price: 29,
    calories: 956,
    image: "https://images.taker.io/halaburger/51b3deadb8d2cc94cc8ae91e34092e42.jpg",
    hasCashback: true,
  },
  {
    id: "234",
    takerId: 234,
    category: "meals",
    featured: true,
    name: { ar: "وجبة ناشفيل كريسبي سبايسي", en: "Nashville Crispy Spicy Meal" },
    description: {
      ar: "دجاج ناشفيل كريسبي حار مع الكول سلو وصوص هلا في خبز البريوش، مع البطاطس والمشروب.",
      en: "Crispy spicy Nashville chicken with coleslaw and special Hala sauce in brioche, served with fries & drink.",
    },
    price: 30,
    calories: 1445,
    image: "https://images.taker.io/halaburger/fc4033bbbe948cbe127d9f361c35f2d9.jpg",
    hasCashback: true,
    isSpicy: true,
    badge: { label: { ar: "حار 🌶️", en: "Spicy 🌶️" }, tone: "gold" },
  },
  {
    id: "300",
    takerId: 300,
    category: "exclusive",
    name: { ar: "وجبة كلاسيك دجاج", en: "Classic Chicken Meal" },
    description: {
      ar: "قطعة دجاج مع جبن الشيدر، خس، طماطم، وصوص هلا المميز في خبز البريوش، تقدّم مع بطاطس ومشروب.",
      en: "Classic Chicken with Cheddar Cheese, Lettuce, Tomatoes & Hala's Special Sauce in Brioche + Fries & A Drink.",
    },
    price: 14.95,
    calories: 730,
    image: "https://images.taker.io/halaburger/4442e777e32582b1c32d19e0c30b8301.jpg",
    hasCashback: true,
    badge: { label: { ar: "عرض حصري", en: "Exclusive Offer" }, tone: "gold" },
  },
  {
    id: "197",
    takerId: 197,
    category: "burger",
    name: { ar: "سماش هلا", en: "Smash Hala" },
    description: {
      ar: "شريحتين لحم بلاك أنجوس مع جبن الشيدر وبصل مكرمل وصوص هلا الخاص في خبز البريوش.",
      en: "Double smashed Black Angus beef with cheddar, caramelized onions, and Hala sauce in brioche.",
    },
    price: 20,
    calories: 610,
    image: "https://images.taker.io/halaburger/fe9735fa621dfc90f453a858c39612c8.jpg",
    hasCashback: true,
  },
  {
    id: "282",
    takerId: 282,
    category: "burger",
    name: { ar: "أولد سماش برجر", en: "Old Smash Burger" },
    description: {
      ar: "شريحتين لحم بلاك أنجوس سماش مع بصل طازج وكاتشب وخردل.",
      en: "Two smashed Black Angus beef patties with crisp onions, ketchup, and mustard.",
    },
    price: 20,
    calories: 367,
    image: "https://images.taker.io/halaburger/0e260ec913c9483329946954a56a9dd7.jpg",
    hasCashback: true,
  },
  {
    id: "237",
    takerId: 237,
    category: "burger",
    name: { ar: "ناشفيل كريسبي سبايسي", en: "Nashville Crispy Spicy" },
    description: {
      ar: "دجاج كريسبي متبل ببهارات الناشفيل الحارة مع الكول سلو وصوص هلا في خبز البريوش.",
      en: "Fiery Nashville-spiced crispy chicken fillet topped with coleslaw and Hala sauce in brioche.",
    },
    price: 22,
    calories: 856,
    image: "https://images.taker.io/halaburger/3d58fb3e577bb1c1ed3f57a3a2808a74.jpg",
    hasCashback: true,
    isSpicy: true,
    badge: { label: { ar: "حار 🌶️", en: "Spicy 🌶️" }, tone: "gold" },
  },
  {
    id: "215",
    takerId: 215,
    category: "boxes",
    featured: true,
    name: { ar: "سولو بوكس", en: "Solo Box" },
    description: {
      ar: "برجر من اختيارك مع قطعتي ستربس دجاج، بطاطس، وصوص هلا الخاص.",
      en: "Your choice of burger served with 2 crispy chicken strips, fries, and signature dip.",
    },
    price: 31,
    calories: 1923,
    image: "https://images.taker.io/halaburger/e27803b846b42d15b383c0554a062fe8.jpg",
    hasCashback: true,
    badge: { label: { ar: "سولو بوكس", en: "Solo Box" }, tone: "gold" },
  },
  {
    id: "286",
    takerId: 286,
    category: "boxes",
    name: { ar: "بارتي فلات بوكس", en: "Party Flat Box" },
    description: {
      ar: "٦ فلات برجر باختيارك مع البطاطس والصوصات و٤ مشروبات غازية.",
      en: "6 flat burgers of your choice with fries, dipping sauces, and 4 soft drinks.",
    },
    price: 85,
    calories: 2870,
    image: "https://images.taker.io/halaburger/a6fcea35e5ce2be0999567fe46c6fabc.jpg",
    hasCashback: true,
    badge: { label: { ar: "بوكس الجمعات", en: "Party Box" }, tone: "dark" },
    includes: {
      ar: ["٦ فلات برجر باختيارك", "بطاطس مقلية عائلية + صوصات", "٤ مشروبات غازية باردة"],
      en: ["6 Flat Burgers (Your Choice)", "Sharing Fries + Sauces", "4 Chilled Soft Drinks"],
    },
  },
  {
    id: "288",
    takerId: 288,
    category: "boxes",
    name: { ar: "بوكس دجاج كريسبي", en: "Box Chicken Crispy" },
    description: {
      ar: "٤ برجر دجاج كريسبي باختيارك مع ٣ صوصات و٤ مشروبات غازية.",
      en: "4 crispy chicken burgers of your choice with 3 signature sauces and 4 drinks.",
    },
    price: 89,
    calories: 5818,
    image: "https://images.taker.io/halaburger/19b369b6840a5af7f66ad2f285e69559.jpg",
    hasCashback: true,
    badge: { label: { ar: "للعائلة والجمعات", en: "Family & Sharing" }, tone: "gold" },
    includes: {
      ar: ["٤ برجر دجاج كريسبي باختيارك", "٣ صوصات هلا برجر", "٤ مشروبات غازية"],
      en: ["4 Crispy Chicken Burgers", "3 Signature Dipping Sauces", "4 Soft Drinks"],
    },
  },
  {
    id: "301",
    takerId: 301,
    category: "wrap",
    name: { ar: "سوبر راب", en: "Super Wrap" },
    description: {
      ar: "قطعتا دجاج ستربس مقرمشتان مع البطاطس والجبن والخس وصوص هلا.",
      en: "Two crispy chicken strips wrapped with fries, cheese, lettuce, and choice of sauce.",
    },
    price: 16,
    calories: 947,
    image: "https://images.taker.io/halaburger/14d00b73189fed2ce5b6eaa0305f7eea.jpg",
    hasCashback: true,
  },
  {
    id: "253",
    takerId: 253,
    category: "fries",
    name: { ar: "تشيلي تشيز فرايز", en: "Chili Cheese Fries" },
    description: {
      ar: "بطاطس كرينكل مع صوص الجبن، الصوص الحار، لحم الأنجوس، هالبينو وبصل مكرمل.",
      en: "Crinkle fries loaded with cheese sauce, spicy sauce, Black Angus beef, jalapeño & caramelized onions.",
    },
    price: 19,
    calories: 812,
    image: "https://images.taker.io/halaburger/40a3e372814ecca1ab21c26f127297f9.jpg",
    hasCashback: true,
    isSpicy: true,
  },
];

export function getFeaturedMenuItems(items: MenuItem[] = MENU_ITEMS, limit = 4): MenuItem[] {
  const flagged = items.filter((item) => item.featured);
  if (flagged.length >= limit) {
    return flagged.slice(0, limit);
  }
  const seen = new Set(flagged.map((i) => i.id));
  const rest = items.filter((i) => !seen.has(i.id));
  return [...flagged, ...rest].slice(0, limit);
}
