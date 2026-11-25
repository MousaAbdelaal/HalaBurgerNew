export type Lang = "ar" | "en";

export type BrandHubTab = "story" | "cashback" | "quality" | "curbside";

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
  badge?: {
    label: Record<Lang, string>;
    tone: "gold" | "dark";
  };
  isSpicy?: boolean;
  includes?: Record<Lang, string[]>;
  modifiers?: MenuModifier[];
}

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
  lateNight?: boolean;
  distanceKm?: string;
}

export const BRAND_ASSETS = {
  websiteUrl: "https://www.halaburger.com",
  takerStoreUrl:
    process.env.NEXT_PUBLIC_TAKER_STORE_URL ?? "https://halaburger.my.taker.io",
  logoUrl: "https://images.taker.io/halaburger/1722090064_DixLCr.png",
  appHeaderLogoUrl: "https://images.taker.io/halaburger/1722689494_sBYjO3.png",
  faviconUrl: "https://images.taker.io/halaburger/1722089863_i5q2Vx.png",
  bannerUrl: "https://images.taker.io/halaburger/1786540831_NiMn8C.jpg",
  appStoreUrl:
    "https://apps.apple.com/us/app/hala-burger-%D9%87%D9%84%D8%A7-%D8%A8%D8%B1%D8%AC%D8%B1/id6473786489",
  googlePlayUrl: "https://play.google.com/store/apps/details?id=com.foodtech.halaburgerapp",
  whatsappDisplay: "0597307070",
  whatsappUrl: "https://wa.me/966597307070",
  email: "halaburgersa@gmail.com",
  instagramUrl: "https://www.instagram.com/halaburger",
  xUrl: "https://x.com/halaburger",
  tiktokUrl: "https://www.tiktok.com/@halaburgersa",
  coverageMapUrl:
    "https://www.google.com/maps/d/embed?mid=1pcATgjVY0Pg2dZXnYH8pGqbXTERP0NHr",
};

export const COPY = {
  brand: {
    name: { ar: "هلا برجر", en: "HALA BURGER" },
    tagline: {
      ar: "سماش بلاك أنجوس • كاش باك 15٪",
      en: "BLACK ANGUS SMASH • 15% CASHBACK",
    },
  },
  nav: {
    menu: { ar: "القائمة", en: "Menu" },
    boxes: { ar: "البوكسات", en: "Party Boxes" },
    story: { ar: "قصتنا والكاش باك", en: "Story & Cashback" },
    branches: { ar: "الفروع", en: "Branches" },
    app: { ar: "التطبيق", en: "App" },
    orderNow: { ar: "اطلب الآن", en: "Order Now" },
  },
  hero: {
    pill: {
      ar: "منذ ٢٠١٥ • الرياض | www.halaburger.com",
      en: "SINCE 2015 • RIYADH | WWW.HALABURGER.COM",
    },
    titleLine1: { ar: "هلا", en: "HALA" },
    titleHighlight: { ar: "بالطعم.", en: "SMASH." },
    subtitle: {
      ar: "مطعم برجر سعودي انطلق في الرياض عام ٢٠١٥ — نقدم برجر السماش من لحم البلاك أنجوس، دجاج ناشفيل كريسبي، مع كاش باك ١٥٪ عبر موقعنا وتطبيقنا.",
      en: "Born in Riyadh in 2015 — serving Black Angus smash burgers, Nashville crispy chicken, pressed flat burgers, and 15% wallet cashback on direct orders.",
    },
    primaryCta: { ar: "استكشف القائمة واطلب", en: "Explore Menu & Order" },
    secondaryCta: { ar: "الطلب المباشر عبر الموقع", en: "Official Storefront" },
    featuredLabel: { ar: "الأكثر طلباً في الرياض", en: "RIYADH'S #1 SIGNATURE" },
    statsLabels: {
      branches: { ar: "فروع بالرياض", en: "Riyadh Branches" },
      founded: { ar: "تأسس في الرياض", en: "Est. in Riyadh" },
      cashback: { ar: "كاش باك فوري", en: "Wallet Cashback" },
      menuItems: { ar: "صنف متاح الآن", en: "Live Menu Items" },
    },
  },
  qualitySection: {
    eyebrow: { ar: "لماذا هلا برجر", en: "Why Choose Us" },
    titleLine1: { ar: "أفضل جودة", en: "Best Quality" },
    titleHighlight: { ar: "للمكونات", en: "Ingredients" },
    subtitle: {
      ar: "لا نتنازل أبداً عن جودة وجبتك. لحم بلاك أنجوس طازج، خبز بريوش محمّص، ودجاج مقرمش يُحضّر عند الطلب.",
      en: "We never compromise on what goes into your meal. Fresh Black Angus beef, toasted brioche, and crispy chicken made to order.",
    },
    photo1Caption: {
      ar: "سماش بلاك أنجوس مشوي طازجاً على الصاج",
      en: "Fresh Black Angus smashed to order on the flat-top",
    },
    photo2Caption: {
      ar: "ناشفيل وميبل كريسبي مع بطاطس وصوص هلا",
      en: "Nashville & Maple Crispy served hot with Hala Fries",
    },
  },
  menu: {
    eyebrow: { ar: "قائمة هلا برجر", en: "OUR MENU" },
    heading: { ar: "سماش وكريسبي على أصوله", en: "Crafted Smash & Crispy Hits" },
    subheading: {
      ar: "اختر وجبتك المفضلة من لحم البلاك أنجوس والدجاج المقرمش المحضّرة طازجة عند الطلب.",
      en: "Fresh Black Angus smash burgers, Nashville crispy chicken, wraps, and sharing boxes made to order.",
    },
    allLabel: { ar: "الكل", en: "All" },
    spicyOnly: { ar: "السبايسي فقط", en: "Spicy Only" },
    addToTray: { ar: "أضف للطلب", en: "Add to Order" },
    customize: { ar: "تخصيص", en: "Customize" },
    outOfStock: { ar: "غير متوفر حالياً", en: "Out of Stock" },
    cashbackTag: { ar: "١٥٪ كاش باك", en: "15% Cashback" },
    sar: { ar: "ر.س", en: "SAR" },
    kcal: { ar: "سعرة", en: "kcal" },
  },
  boxesSection: {
    eyebrow: { ar: "للعائلة والجمعات", en: "SHARING & PARTY BOXES" },
    heading: { ar: "بوكسات الجمعات والشباب", en: "Built for Gatherings & Game Nights" },
    subheading: {
      ar: "من بوكس دجاج كريسبي إلى بارتي فلات بوكس وسولو بوكس — وجبات متكاملة بالصوصات والمشروبات لكل طلعة أو جمعة.",
      en: "From Box Chicken Crispy to Party Flat Box and Solo Box — complete with signature sauces and soft drinks.",
    },
    whatsInside: { ar: "الخيارات والمحتويات:", en: "Includes & Options:" },
  },
  brandHub: {
    eyebrow: { ar: "هلا برجر • منذ ٢٠١٥", en: "HALA BURGER · EST. 2015" },
    heading: {
      ar: "برجر محلي بطموح ينافس عالمياً",
      en: "Local Saudi Craft. Bold Flavor.",
    },
    subheading: {
      ar: "انطلقت علامة هلا برجر في الرياض عام ٢٠١٥ برؤية واضحة: تقديم برجر محلي طازج بجودة عالية وتجربة طلب ذكية تمنحك كاش باك ١٥٪ عبر www.halaburger.com.",
      en: "Founded in Riyadh in 2015 with a clear ambition: deliver freshly smashed Black Angus & crispy chicken across the capital, paired with 15% wallet cashback at www.halaburger.com.",
    },
    cashbackBadge: {
      ar: "كاش باك 15٪ على المحفظة",
      en: "15% WALLET CASHBACK ACTIVE",
    },
    tabs: [
      { id: "story" as BrandHubTab, label: { ar: "قصتنا", en: "Our Story" } },
      { id: "cashback" as BrandHubTab, label: { ar: "كاش باك 15٪", en: "15% Cashback" } },
      { id: "quality" as BrandHubTab, label: { ar: "الجودة والمكونات", en: "Quality & Angus" } },
      { id: "curbside" as BrandHubTab, label: { ar: "الاستلام والتواصل", en: "Curbside & Contact" } },
    ],
    tabContent: {
      story: {
        title: {
          ar: "علامة سعودية انطلقت من الرياض عام ٢٠١٥",
          en: "A Proud Riyadh Burger Story Since 2015",
        },
        body: {
          ar: "بدأت هلا برجر في الرياض بشغف تقديم البرجر المحلي الطازج بنكهة سعودية معاصرة، وتوسعت اليوم لتغطي شمال وغرب وشرق وجنوب الرياض عبر ١٠ فروع متصلة مباشرة.",
          en: "Born in Riyadh in 2015, Hala Burger grew from a single neighborhood kitchen into 10 Riyadh branches serving North, West, East, and South Riyadh daily until late night.",
        },
        cards: [
          {
            metric: "2015",
            title: { ar: "انطلاقة هلا برجر", en: "Founded in Riyadh" },
            detail: {
              ar: "أكثر من عقد من الخبرة في تحضير برجر السماش والدجاج الكريسبي",
              en: "Over a decade crafting fresh Black Angus smash & crispy chicken",
            },
          },
          {
            metric: "10",
            title: { ar: "انتشار في أحياء الرياض", en: "Riyadh Branches" },
            detail: {
              ar: "الغدير، الياسمين، حطين، لبن، طويق، النسيم، الجنادرية، المونسية، شبرا، والملك فيصل",
              en: "Al Ghadir, Al Yasmeen, Hittin, Laban, Tuwaiq, An Naseem, Shubra, King Faisal & more",
            },
          },
          {
            metric: "3:45 AM",
            title: { ar: "خدمة حتى الفجر", en: "Late-Night Cravings" },
            detail: {
              ar: "مفتوح من الظهيرة حتى ساعات متأخرة من الليل لخدمة السهرانين",
              en: "Serving fresh hot meals well past midnight across Riyadh",
            },
          },
        ],
      },
      cashback: {
        title: {
          ar: "نظام المحفظة وكاش باك ١٥٪ المباشر",
          en: "Direct Wallet & 15% Cashback Program",
        },
        body: {
          ar: "عند طلبك مباشرة عبر www.halaburger.com أو تطبيق هلا برجر، تحصل على كاش باك بنسبة ١٥٪ يضاف لمحفظتك لتستخدمه في طلباتك القادمة مع دعم Apple Pay وبطاقات مدى.",
          en: "Order directly through www.halaburger.com or the Hala Burger app to earn 15% cashback into your Wallet, ready to spend on future orders with Apple Pay & Mada checkout.",
        },
        cards: [
          {
            metric: "15%",
            title: { ar: "كاش باك تلقائي", en: "Instant 15% Cashback" },
            detail: {
              ar: "يرجع لك ١٥٪ رصيد في محفظة هلا برجر على كل طلب مباشر",
              en: "Earn 15% back into your Hala Burger Wallet on qualifying orders",
            },
          },
          {
            metric: "Apple Pay",
            title: { ar: "دفع إلكتروني سريع", en: "Seamless Checkout" },
            detail: {
              ar: "دعم كامل لـ Apple Pay، مدى، البطاقات الائتمانية أو الدفع عند الاستلام",
              en: "Supports Apple Pay, Mada, Credit/Debit cards, Wallet & Cash",
            },
          },
          {
            metric: "DIRECT",
            title: { ar: "أسعار الموقع والتطبيق", en: "Direct Storefront Pricing" },
            detail: {
              ar: "اطلب بأسعار المطعم المباشرة بدون رسوم تطبيقات التوصيل الإضافية",
              en: "Enjoy official menu pricing directly on halaburger.com",
            },
          },
        ],
      },
      quality: {
        title: {
          ar: "لحم بلاك أنجوس، خبز بريوش وناشفيل مقرمش",
          en: "Black Angus Beef, Brioche & Nashville Crunch",
        },
        body: {
          ar: "نختار شرائح لحم البلاك أنجوس الطازجة، نحمّص خبز البريوش الطري على الصاج، ونحضّر صوص هلا الخاص وبهارات الناشفيل والميبل سبايسي يومياً.",
          en: "We smash fresh Black Angus patties on the flat-top, toast soft brioche buns, and glaze crispy chicken with our house Nashville spice, Maple Sriracha, and Hala sauce.",
        },
        cards: [
          {
            metric: "ANGUS",
            title: { ar: "لحم بلاك أنجوس ١٠٠٪", en: "100% Black Angus" },
            detail: {
              ar: "يُشوى بأسلوب السماش أو الفلات مع جبن الشيدر والبصل المكرمل",
              en: "Smashed to order with crispy edges, cheddar & caramelized onions",
            },
          },
          {
            metric: "SPICY",
            title: { ar: "ناشفيل وميبل سبايسي", en: "Nashville & Maple Heat" },
            detail: {
              ar: "صدر دجاج مقرمش مع الكول سلو الطازج وتوليفة الصوص الحار",
              en: "Crunchy chicken paired with crisp coleslaw & signature glazes",
            },
          },
          {
            metric: "KCAL",
            title: { ar: "شفافية السعرات الحرارية", en: "Clear Nutrition Info" },
            detail: {
              ar: "عرض واضح للسعرات الحرارية لكل ساندويتش ووجبة وبوكس",
              en: "Transparent calorie labels across every burger, wrap, and box",
            },
          },
        ],
      },
      curbside: {
        title: {
          ar: "استلام من السيارة وتواصل مباشر عبر الواتساب",
          en: "Curbside Pickup & Direct WhatsApp Support",
        },
        body: {
          ar: "استلم طلبك وأنت في سيارتك خلال ٢٠ دقيقة أو اطلب التوصيل السريع خلال ٣٠–٥٠ دقيقة داخل الرياض، وتواصل معنا مباشرة لطلبات المناسبات.",
          en: "Pick up curbside in ~20 minutes from your nearest Riyadh branch, schedule 30–50 min delivery, or message our team on WhatsApp for party orders.",
        },
        cards: [
          {
            metric: "~20 MIN",
            title: { ar: "استلام بالسيارة والفرع", en: "Curbside & Branch Pickup" },
            detail: {
              ar: "جاهز خلال ٢٠ دقيقة تقريباً بدون انتظار داخل الفرع",
              en: "Skip the line with fast curbside handoff straight to your car",
            },
          },
          {
            metric: "WHATSAPP",
            title: { ar: "خدمة العملاء والمناسبات", en: "Direct WhatsApp Line" },
            detail: {
              ar: "0597307070 • halaburgersa@gmail.com",
              en: "0597307070 • halaburgersa@gmail.com",
            },
          },
          {
            metric: "PARTNERS",
            title: { ar: "متوفر عبر تطبيقات التوصيل", en: "Delivery Partners" },
            detail: {
              ar: "هنقرستيشن • ذا شفز • نينجا • كيتا",
              en: "HungerStation • The Chefz • Ninja • Keeta",
            },
          },
        ],
      },
    },
  },
  branches: {
    eyebrow: { ar: "فروعنا في الرياض", en: "RIYADH BRANCHES · EST. 2015" },
    heading: { ar: "اختر أقرب فرع هلا برجر", en: "Find Your Nearest Riyadh Branch" },
    searchPlaceholder: {
      ar: "ابحث بالحي أو الشارع...",
      en: "Search Riyadh neighborhood or street...",
    },
    zones: [
      { id: "all", label: { ar: "كل الرياض", en: "All Riyadh" } },
      { id: "north", label: { ar: "شمال الرياض", en: "North Riyadh" } },
      { id: "west", label: { ar: "غرب الرياض", en: "West Riyadh" } },
      { id: "east", label: { ar: "شرق الرياض", en: "East Riyadh" } },
      { id: "south", label: { ar: "جنوب الرياض", en: "South Riyadh" } },
    ],
    openNow: { ar: "مفتوح الآن", en: "Open Now" },
    closedNow: { ar: "مغلق حالياً", en: "Closed" },
    curbside: { ar: "استلام بالسيارة", en: "Curbside" },
    directions: { ar: "الاتجاهات", en: "Directions" },
    orderPickup: { ar: "عرض قائمة هذا الفرع", en: "Load Branch Menu" },
    selectedPickup: { ar: "الفرع المحدد للطلب", en: "Active Branch" },
  },
  appSection: {
    eyebrow: { ar: "تطبيق هلا برجر الرسمي", en: "OFFICIAL HALA BURGER APP" },
    heading: {
      ar: "اطلب أسرع واكسب ١٥٪ كاش باك",
      en: "Order Faster. Earn 15% Cashback.",
    },
    body: {
      ar: "حمّل تطبيق هلا برجر للآيفون والأندرويد أو اطلب مباشرة عبر www.halaburger.com — استلام بالسيارة، توصيل سريع، ومحفظة كاش باك ١٥٪.",
      en: "Download the official Hala Burger app on iOS and Android or order via www.halaburger.com for curbside pickup, fast Riyadh delivery, and 15% wallet cashback.",
    },
    alsoOn: { ar: "متوفر أيضاً عبر شركاء التوصيل:", en: "Also available on delivery partners:" },
  },
  cart: {
    title: { ar: "سلة طلبك", en: "Your Order Tray" },
    empty: {
      ar: "السلة فارغة حالياً — أضف أي سماش برجر أو بوكس لتبدأ طلبك.",
      en: "Your tray is empty — add any smash burger or party box to start your order.",
    },
    pickup: { ar: "استلام بالسيارة / الفرع", en: "Curbside / Pickup" },
    delivery: { ar: "توصيل الرياض", en: "Riyadh Delivery" },
    subtotal: { ar: "المجموع الفرعي", en: "Subtotal" },
    deliveryFee: { ar: "رسوم التوصيل", en: "Delivery Fee" },
    total: { ar: "الإجمالي (شامل الضريبة)", en: "Total (VAT Included)" },
    cashbackHint: {
      ar: "كاش باك ١٥٪ متوقع لمحفظتك:",
      en: "Est. 15% Wallet Cashback:",
    },
    minOrderWarn: {
      ar: "الحد الأدنى للتوصيل لهذا الفرع:",
      en: "Branch minimum order for delivery:",
    },
    checkout: { ar: "تأكيد الطلب التجريبي", en: "Place Local Preview Order" },
    officialCheckout: { ar: "أكمل الطلب الرسمي على halaburger.com", en: "Order Live on halaburger.com" },
    confirmedTitle: { ar: "تم تأكيد الطلب!", en: "Order Confirmed!" },
    confirmedBody: {
      ar: "رقم طلبك المرجعي:",
      en: "Your reference order #",
    },
  },
  footer: {
    rights: {
      ar: "© ٢٠٢٦ هلا برجر (www.halaburger.com). جميع الحقوق محفوظة.",
      en: "© 2026 Hala Burger (www.halaburger.com). All rights reserved.",
    },
  },
};

export const FALLBACK_CATEGORIES: MenuCategoryInfo[] = [
  { id: "exclusive", name: { ar: "عروض حصرية", en: "Exclusive Offers" } },
  { id: "boxes", name: { ar: "بوكسات", en: "Boxes" } },
  { id: "meals", name: { ar: "وجبات", en: "Meals" } },
  { id: "burger", name: { ar: "البرجر", en: "Burger" } },
  { id: "wrap", name: { ar: "راب", en: "Wrap" } },
  { id: "fries", name: { ar: "البطاطس", en: "Fries" } },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "220",
    takerId: 220,
    category: "meals",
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

export const BRANCHES: Branch[] = [
  {
    id: "27",
    takerId: 27,
    zoneKey: "north",
    zone: { ar: "شمال الرياض", en: "North Riyadh" },
    name: { ar: "الغدير", en: "Al Ghadir" },
    address: {
      ar: "3499 شارع السيل الكبير، حي الغدير، الرياض",
      en: "3499 Alsail Alkabeer Street, Al Ghadir, Riyadh 13311",
    },
    hours: { ar: "11:00 AM - 2:45 AM", en: "11:00 AM - 2:45 AM" },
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
    name: { ar: "الياسمين", en: "Al Yasmeen" },
    address: {
      ar: "2754 الخيالة، حي الياسمين، الرياض",
      en: "2754 Al Khayalah, Al Yasmin, Riyadh 13326",
    },
    hours: { ar: "11:00 AM - 2:45 AM", en: "11:00 AM - 2:45 AM" },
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
    name: { ar: "حطين", en: "Hittin" },
    address: {
      ar: "3733 الإمام سعود بن فيصل، حي حطين، الرياض",
      en: "3733 Imam Saud Bin Faisal, Hittin, Riyadh 13517",
    },
    hours: { ar: "11:00 AM - 2:15 AM", en: "11:00 AM - 2:15 AM" },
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
    name: { ar: "لبن", en: "Laban" },
    address: {
      ar: "الشفا 313، ظهرة لبن، الرياض",
      en: "Al Shafa 313, Dhahrat Laban, Riyadh 13781",
    },
    hours: { ar: "11:00 AM - 3:45 AM", en: "11:00 AM - 3:45 AM" },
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
    name: { ar: "طويق", en: "Tuwaiq" },
    address: {
      ar: "6961 الذهبي، حي طويق، الرياض",
      en: "6961 Al Zahabi St, Tuwaiq, Riyadh 14928",
    },
    hours: { ar: "11:00 AM - 3:45 AM", en: "11:00 AM - 3:45 AM" },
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
    name: { ar: "المونسية", en: "Al Munsiyah" },
    address: {
      ar: "3994 المونسية، الرياض 13253",
      en: "3994 Al Munsiyah, Riyadh 13253",
    },
    hours: { ar: "12:30 PM - 3:45 AM", en: "12:30 PM - 3:45 AM" },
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
    name: { ar: "الجنادرية", en: "Al Janadriyyah" },
    address: {
      ar: "7220 أبي سالم التعايشي، حي الجنادرية، الرياض",
      en: "7220 Abi Salem Al-Taayishi, Al Janadriyah, Riyadh 13612",
    },
    hours: { ar: "12:30 PM - 3:45 AM", en: "12:30 PM - 3:45 AM" },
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
    name: { ar: "النسيم", en: "An Naseem" },
    address: {
      ar: "6952 سعد بن أبي وقاص، النسيم الغربي، الرياض",
      en: "6952 Saad Ibn Abi Waqqas, An Nasim Al Gharbi, Riyadh 14235",
    },
    hours: { ar: "12:30 PM - 2:45 AM", en: "12:30 PM - 2:45 AM" },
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
    name: { ar: "الملك فيصل", en: "King Faisal" },
    address: {
      ar: "3640 الأمير بندر بن عبدالعزيز، الملك فيصل، الرياض",
      en: "3640 Prince Bandar Bin Abdulaziz, King Faisal Dt., Riyadh 13215",
    },
    hours: { ar: "11:00 AM - 3:45 AM", en: "11:00 AM - 3:45 AM" },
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
    name: { ar: "شبرا", en: "Shubra" },
    address: {
      ar: "7124 بديع الزمان الهمذاني، حي شبرا، الرياض",
      en: "7124 Badi Al-Zaman Al-Hamadhani, Shubra, Riyadh 12989",
    },
    hours: { ar: "11:00 AM - 3:45 AM", en: "11:00 AM - 3:45 AM" },
    workingNow: true,
    curbside: true,
    pickup: true,
    deliveryFee: 9,
    minOrder: 44,
    lateNight: true,
  },
];
