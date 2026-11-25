export type Lang = "ar" | "en";

export type MenuCategory =
  | "all"
  | "smash"
  | "crispy"
  | "flat"
  | "solo_box"
  | "boxes"
  | "wraps"
  | "sides";

export type BrandHubTab = "story" | "cashback" | "quality" | "curbside";

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, "all">;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  price: number;
  comboPrice?: number;
  calories: number;
  image: string;
  badge?: {
    label: Record<Lang, string>;
    tone: "gold" | "dark";
  };
  isSpicy?: boolean;
  includes?: Record<Lang, string[]>;
}

export interface Branch {
  id: string;
  zoneKey: "north" | "west" | "east" | "south";
  zone: Record<Lang, string>;
  name: Record<Lang, string>;
  address: Record<Lang, string>;
  hours: Record<Lang, string>;
  curbside: boolean;
  lateNight?: boolean;
  distanceKm: string;
}

export const BRAND_ASSETS = {
  websiteUrl: "https://www.halaburger.com",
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
      ar: "برجر سعودي محلي منذ ٢٠١٥ • الرياض | www.halaburger.com",
      en: "SAUDI CRAFT BURGER SINCE 2015 • RIYADH | WWW.HALABURGER.COM",
    },
    titleLine1: { ar: "هلا", en: "HALA" },
    titleHighlight: { ar: "بالطعم.", en: "SMASH." },
    subtitle: {
      ar: "مطعم برجر سعودي انطلق في الرياض عام ٢٠١٥ — نقدم برجر السماش من لحم البلاك أنجوس، دجاج ناشفيل كريسبي، فلات برجر في خبز البريوش، مع كاش باك ١٥٪ عبر موقعنا وتطبيقنا.",
      en: "Born in Riyadh in 2015 — serving smashed Black Angus beef, fiery Nashville & Maple crispy chicken, pressed flat burgers in brioche, and 15% wallet cashback on direct orders.",
    },
    primaryCta: { ar: "استكشف القائمة واطلب", en: "Explore Menu & Order" },
    secondaryCta: { ar: "الطلب المباشر عبر الموقع", en: "Official Storefront" },
    featuredLabel: { ar: "الأكثر طلباً في الرياض", en: "RIYADH'S #1 SIGNATURE" },
    featuredName: { ar: "هلا سماش", en: "Hala Smash" },
    featuredMeta: {
      ar: "شريحتا لحم بلاك أنجوس • جبن شيدر • بصل مكرمل وصوص هلا",
      en: "Double Black Angus smash • Cheddar • Caramelized onions & Hala sauce",
    },
    stats: [
      { numeric: 10, suffix: "+", label: { ar: "فروع بالرياض", en: "Riyadh Branches" } },
      { numeric: 2015, suffix: "", label: { ar: "تأسس في الرياض", en: "Est. in Riyadh" } },
      { numeric: 15, suffix: "%", label: { ar: "كاش باك فوري", en: "Wallet Cashback" } },
      { numeric: 100, suffix: "%", label: { ar: "بلاك أنجوس طازج", en: "Black Angus Beef" } },
    ],
  },
  marquee: {
    ar: [
      "هلا برجر منذ ٢٠١٥ في الرياض",
      "كاش باك ١٥٪ في المحفظة على الطلب المباشر",
      "برجر سماش بلحم بلاك أنجوس ١٠٠٪",
      "ناشفيل وميبل كريسبي دجاج مقرمش",
      "استلام بالسيارة وتوصيل سريع عبر halaburger.com",
    ],
    en: [
      "HALA BURGER · RIYADH SINCE 2015",
      "15% WALLET CASHBACK ON DIRECT ORDERS",
      "100% BLACK ANGUS SMASH BURGERS",
      "NASHVILLE & MAPLE CRISPY CHICKEN",
      "CURBSIDE PICKUP & DELIVERY · HALABURGER.COM",
    ],
  },
  menu: {
    eyebrow: { ar: "قائمة هلا برجر", en: "HALA BURGER MENU" },
    heading: { ar: "سماش وكريسبي على أصوله", en: "Crafted Smash & Crispy Hits" },
    subheading: {
      ar: "تصفح قائمة هلا برجر الرسمية بالريال السعودي مع السعرات الحرارية وإمكانية الترقية لوجبة كاملة مع البطاطس والمشروب.",
      en: "Browse the official Hala Burger menu with transparent SAR pricing, calorie counts, and instant meal combo upgrades.",
    },
    categories: [
      { id: "all" as MenuCategory, label: { ar: "الكل", en: "All" } },
      { id: "smash" as MenuCategory, label: { ar: "برجر سماش", en: "Smash Burgers" } },
      { id: "crispy" as MenuCategory, label: { ar: "كريسبي وناشفيل", en: "Crispy & Nashville" } },
      { id: "flat" as MenuCategory, label: { ar: "فلات برجر", en: "Flat Burgers" } },
      { id: "solo_box" as MenuCategory, label: { ar: "سولو بوكس", en: "Solo Boxes" } },
      { id: "boxes" as MenuCategory, label: { ar: "بوكسات الجمعات", en: "Party Boxes" } },
      { id: "wraps" as MenuCategory, label: { ar: "الراب", en: "Wraps" } },
      { id: "sides" as MenuCategory, label: { ar: "البطاطس والجانبية", en: "Fries & Sides" } },
    ],
    spicyOnly: { ar: "السبايسي فقط (ناشفيل وميبل)", en: "Spicy Only (Nashville & Maple)" },
    addToTray: { ar: "أضف للطلب", en: "Add to Order" },
    customize: { ar: "تخصيص الوجبة", en: "Customize" },
    sar: { ar: "ر.س", en: "SAR" },
    kcal: { ar: "سعرة", en: "kcal" },
  },
  boxesSection: {
    eyebrow: { ar: "للعائلة والجمعات", en: "SHARING & PARTY BOXES" },
    heading: { ar: "بوكسات الجمعات والشباب", en: "Built for Gatherings & Game Nights" },
    subheading: {
      ar: "من بوكس دجاج كريسبي إلى بارتي فلات بوكس — وجبات متكاملة بالصوصات والمشروبات لكل طلعة أو جمعة.",
      en: "From Box Chicken Crispy to our famous Party Flat Box — complete with signature sauces and soft drinks.",
    },
    whatsInside: { ar: "محتويات البوكس:", en: "Box Includes:" },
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
          ar: "بدأت هلا برجر في الرياض بشغف تقديم البرجر المحلي الطازج بنكهة سعودية معاصرة، وتوسعت اليوم لتغطي شمال وغرب وشرق وجنوب الرياض عبر ١٠+ فروع.",
          en: "Born in Riyadh in 2015, Hala Burger grew from a single neighborhood kitchen into 10+ branches serving North, West, East, and South Riyadh every day until late night.",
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
            metric: "10+",
            title: { ar: "انتشار في أحياء الرياض", en: "Riyadh Coverage" },
            detail: {
              ar: "الغدير، الياسمين، حطين، لبن، طويق، النسيم، الجنادرية، المونسية وشبرا",
              en: "Al Ghadir, Al Yasmin, Hittin, Laban, Tuwaiq, An Nasim, Shubra & more",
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
    curbside: { ar: "استلام بالسيارة", en: "Curbside Pickup" },
    lateNight: { ar: "ساعات متأخرة", en: "Late Night" },
    orderPickup: { ar: "استلام من هذا الفرع", en: "Pick Up Here" },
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
    subtotal: { ar: "المجموع (شامل الضريبة)", en: "Total (VAT Included)" },
    cashbackHint: {
      ar: "كاش باك ١٥٪ متوقع لمحفظتك:",
      en: "Est. 15% Wallet Cashback:",
    },
    checkout: { ar: "تأكيد الطلب الآن", en: "Place Order Now" },
    confirmedTitle: { ar: "تم استلام طلبك بنجاح!", en: "Order Confirmed!" },
    confirmedBody: {
      ar: "بدأ فريق المطبخ بتحضير طلبك طازجاً الآن. رقم الطلب:",
      en: "Our kitchen is smashing your order fresh right now. Order #",
    },
  },
  footer: {
    consumerTitle: { ar: "القائمة والطلب", en: "Menu & Ordering" },
    corporateTitle: { ar: "روابط هلا برجر الرسمية", en: "Official Channels" },
    corporateDesc: {
      ar: "هلا برجر (Hala Burger) — علامة برجر سعودية تأسست في الرياض عام ٢٠١٥. الموقع الرسمي: www.halaburger.com",
      en: "Hala Burger — Riyadh's homegrown smash & crispy burger chain since 2015. Official storefront: www.halaburger.com",
    },
    officialLinks: [
      { ar: "الموقع الرسمي (halaburger.com)", en: "Official Storefront (halaburger.com)", href: "https://www.halaburger.com" },
      { ar: "قصتنا منذ ٢٠١٥", en: "Our Story Since 2015", href: "#story" },
      { ar: "برنامج كاش باك 15٪", en: "15% Wallet Cashback", href: "#story" },
      { ar: "فروع الرياض والاستلام بالسيارة", en: "Riyadh Branches & Curbside", href: "#branches" },
    ],
    rights: {
      ar: "© ٢٠٢٦ هلا برجر (www.halaburger.com). جميع الحقوق محفوظة.",
      en: "© 2026 Hala Burger (www.halaburger.com). All rights reserved.",
    },
  },
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "hala-smash",
    category: "smash",
    name: { ar: "هلا سماش", en: "Hala Smash" },
    description: {
      ar: "شريحتان من لحم البلاك أنجوس المشوي على الصاج مع جبن الشيدر، البصل المكرمل وصوص هلا الخاص في خبز البريوش.",
      en: "Two smashed Black Angus beef patties with melted cheddar, caramelized onions, and signature Hala sauce in soft brioche.",
    },
    price: 22,
    comboPrice: 29,
    calories: 610,
    image: "/images/hero-burger.jpg",
    badge: { label: { ar: "الأكثر طلباً", en: "Best Seller" }, tone: "gold" },
  },
  {
    id: "old-smash",
    category: "smash",
    name: { ar: "أولد سماش", en: "Old Smash" },
    description: {
      ar: "شريحتان لحم بلاك أنجوس سماش مع البصل الطازج، الكاتشب والخردل الكلاسيكي في خبز طري.",
      en: "Classic double smashed Black Angus patties layered with crisp onions, ketchup, and mustard.",
    },
    price: 22,
    comboPrice: 29,
    calories: 367,
    image: "/images/classic-beef.jpg",
    badge: { label: { ar: "سماش كلاسيك", en: "Classic Smash" }, tone: "dark" },
  },
  {
    id: "nashville-crispy-spicy",
    category: "crispy",
    name: { ar: "ناشفيل كريسبي سبايسي", en: "Nashville Crispy Spicy" },
    description: {
      ar: "دجاج كريسبي متبل ببهارات الناشفيل الحارة مع سلطة الكول سلو وصوص هلا الخاص في خبز البريوش.",
      en: "Fiery Nashville-spiced crispy chicken fillet topped with fresh coleslaw and Hala sauce in brioche.",
    },
    price: 23,
    comboPrice: 30,
    calories: 856,
    image: "/images/spicy-chicken.jpg",
    isSpicy: true,
    badge: { label: { ar: "حار 🌶️", en: "Spicy 🌶️" }, tone: "gold" },
  },
  {
    id: "crispy-maple-spicy",
    category: "crispy",
    name: { ar: "كريسبي ميبل سبايسي", en: "Crispy Maple Spicy" },
    description: {
      ar: "صدر دجاج مقرمش مغطى بصوص الميبل سيراتشا المتوازن، جبن شيدر وكول سلو في خبز البريوش.",
      en: "Crunchy chicken glazed in sweet-heat Maple Sriracha with cheddar cheese and coleslaw in brioche.",
    },
    price: 23,
    comboPrice: 30,
    calories: 820,
    image: "/images/spicy-chicken.jpg",
    isSpicy: true,
    badge: { label: { ar: "ميبل حار 🌶️", en: "Maple Heat 🌶️" }, tone: "dark" },
  },
  {
    id: "crispy-original",
    category: "crispy",
    name: { ar: "كريسبي أوريجينال", en: "Crispy Original" },
    description: {
      ar: "دجاج كريسبي مقرمش مع صوص هلا الخاص، شريحة جبن الشيدر وسلطة الكول سلو الطازجة.",
      en: "Golden crispy chicken breast served with signature Hala sauce, cheddar slice, and crisp coleslaw.",
    },
    price: 20,
    comboPrice: 27,
    calories: 740,
    image: "/images/spicy-chicken.jpg",
  },
  {
    id: "flat-beef-meal",
    category: "flat",
    name: { ar: "وجبة فلات لحم", en: "Flat Beef Meal" },
    description: {
      ar: "خبز بريوش مكبوس محشو بلحم البلاك أنجوس والجبن وصوص هلا، يقدم مع بطاطس ومشروب غازي.",
      en: "Pressed sealed brioche packed with seasoned Black Angus beef, cheddar, and Hala sauce, plus fries & drink.",
    },
    price: 28,
    calories: 906,
    image: "/images/classic-beef.jpg",
    badge: { label: { ar: "فلات برجر", en: "Flat Sealed" }, tone: "dark" },
  },
  {
    id: "flat-chicken-meal",
    category: "flat",
    name: { ar: "وجبة فلات دجاج", en: "Flat Chicken Meal" },
    description: {
      ar: "خبز بريوش مكبوس محشو بقطع الدجاج المقرمش والجبن الذائب وصوص هلا مع بطاطس ومشروب.",
      en: "Pressed brioche filled with crispy chicken, melted cheese, and special sauce, served with fries & drink.",
    },
    price: 28,
    calories: 941,
    image: "/images/spicy-chicken.jpg",
  },
  {
    id: "solo-smash-box",
    category: "solo_box",
    name: { ar: "سولو سماش بوكس", en: "Solo Smash Box" },
    description: {
      ar: "وجبة فردية متكاملة: برجر هلا سماش أو أولد سماش مع قطعتي ستربس دجاج، بطاطس، وصوص هلا.",
      en: "Complete solo feast: your choice of Hala or Old Smash burger with 2 crispy strips, fries, and Hala dip.",
    },
    price: 38,
    calories: 1090,
    image: "/images/hero-burger.jpg",
    badge: { label: { ar: "المفضل للجمهور", en: "Fan Favorite" }, tone: "gold" },
  },
  {
    id: "solo-nashville-box",
    category: "solo_box",
    name: { ar: "سولو ناشفيل بوكس", en: "Solo Nashville Box" },
    description: {
      ar: "برجر ناشفيل كريسبي سبايسي مع قطعتي دجاج ستربس مقرمشة، بطاطس متبلة وصوص التغميس.",
      en: "Fiery Nashville crispy burger paired with 2 crispy chicken strips, spiced fries, and signature dip.",
    },
    price: 40,
    calories: 1180,
    image: "/images/spicy-chicken.jpg",
    isSpicy: true,
    badge: { label: { ar: "حار 🌶️", en: "Spicy 🌶️" }, tone: "gold" },
  },
  {
    id: "box-chicken-crispy",
    category: "boxes",
    name: { ar: "بوكس دجاج كريسبي", en: "Box Chicken Crispy" },
    description: {
      ar: "بوكس الجمعات: ٤ برجر دجاج كريسبي باختيارك (أوريجينال، ناشفيل أو ميبل) مع ٣ صوصات و٤ مشروبات.",
      en: "Sharing favorite: 4 crispy chicken burgers of your choice (Original, Nashville, or Maple), 3 sauces & 4 drinks.",
    },
    price: 89,
    calories: 2870,
    image: "/images/sharing-box.jpg",
    badge: { label: { ar: "للعائلة والجمعات", en: "Family & Sharing" }, tone: "gold" },
    includes: {
      ar: ["٤ برجر دجاج كريسبي باختيارك", "٣ صوصات هلا برجر المتنوعة", "٤ مشروبات غازية باردة"],
      en: ["4 Crispy Chicken Burgers (Your Choice)", "3 Signature Hala Dipping Sauces", "4 Chilled Soft Drinks"],
    },
  },
  {
    id: "party-flat-box",
    category: "boxes",
    name: { ar: "بارتي فلات بوكس", en: "Party Flat Box" },
    description: {
      ar: "بوكس الحفلات الشهير: ٦ فلات برجر (لحم أو دجاج) مع بطاطس ذهبية وصوصات و٤ مشروبات.",
      en: "The famous gathering box: 6 pressed Flat Burgers (Beef or Chicken) with golden fries, sauces & 4 drinks.",
    },
    price: 85,
    calories: 2650,
    image: "/images/sharing-box.jpg",
    badge: { label: { ar: "بوكس الجمعات", en: "Party Favorite" }, tone: "dark" },
    includes: {
      ar: ["٦ فلات برجر باختيارك (لحم / دجاج)", "بطاطس مقلية عائلية", "صوصات هلا الخاصة + ٤ مشروبات"],
      en: ["6 Pressed Flat Burgers (Beef / Chicken)", "Sharing Golden Fries", "Signature Sauces + 4 Soft Drinks"],
    },
  },
  {
    id: "super-wrap",
    category: "wraps",
    name: { ar: "سوبر راب", en: "Super Wrap" },
    description: {
      ar: "قطعتا دجاج ستربس مقرمشتان ملفوفتان مع البطاطس والجبن والخس وصوص هلا في خبز التورتيلا.",
      en: "Two crispy chicken strips wrapped with golden fries, melted cheese, crisp lettuce, and Hala sauce.",
    },
    price: 16,
    comboPrice: 24,
    calories: 540,
    image: "/images/sides-fries.jpg",
  },
  {
    id: "mini-wrap",
    category: "wraps",
    name: { ar: "ميني راب", en: "Mini Wrap" },
    description: {
      ar: "راب خفيف ولذيذ بقطعة ستربس دجاج مقرمشة مع البطاطس والجبن والخس وصوص هلا الخاص.",
      en: "Light snack wrap with crispy chicken strip, fries, cheddar cheese, lettuce, and house sauce.",
    },
    price: 10,
    calories: 330,
    image: "/images/sides-fries.jpg",
  },
  {
    id: "hala-chili-fries",
    category: "sides",
    name: { ar: "هلا فرايز وتشيلي تشيز", en: "Hala Fries & Chili Cheese" },
    description: {
      ar: "بطاطس هلا الذهبية بصوص هلا الخاص — أو بطاطس كرينكل غنية بلحم الأنجوس والجبن والهلابينو والبصل المكرمل.",
      en: "Crispy Hala Fries drizzled with house sauce — upgrade to loaded Chili Cheese Fries with Angus beef & jalapeños.",
    },
    price: 14,
    comboPrice: 19,
    calories: 490,
    image: "/images/sides-fries.jpg",
    badge: { label: { ar: "الأكثر طلباً", en: "Side Hit" }, tone: "gold" },
  },
];

export const BRANCHES: Branch[] = [
  {
    id: "ryd-ghadir",
    zoneKey: "north",
    zone: { ar: "شمال الرياض", en: "North Riyadh" },
    name: { ar: "الغدير — شارع السيل الكبير", en: "Al Ghadir — Alsail Alkabeer St" },
    address: {
      ar: "شارع السيل الكبير، حي الغدير، الرياض",
      en: "Alsail Alkabeer St, Al Ghadir, Riyadh",
    },
    hours: { ar: "يومياً ١:٠٠ م – ٣:٤٥ ص", en: "Daily 1:00 PM – 3:45 AM" },
    curbside: true,
    lateNight: true,
    distanceKm: "1.6 km",
  },
  {
    id: "ryd-yasmin",
    zoneKey: "north",
    zone: { ar: "شمال الرياض", en: "North Riyadh" },
    name: { ar: "الياسمين — طريق أنس بن مالك", en: "Al Yasmin — Anas Ibn Malik" },
    address: {
      ar: "حي الياسمين، شمال الرياض",
      en: "Al Yasmin District, North Riyadh",
    },
    hours: { ar: "يومياً ١٢:٣٠ م – ٣:٠٠ ص", en: "Daily 12:30 PM – 3:00 AM" },
    curbside: true,
    lateNight: true,
    distanceKm: "2.9 km",
  },
  {
    id: "ryd-hittin",
    zoneKey: "north",
    zone: { ar: "شمال الرياض", en: "North Riyadh" },
    name: { ar: "حطين — طريق الإمام سعود", en: "Hittin — Imam Saud Rd" },
    address: {
      ar: "طريق الإمام سعود بن فيصل، حي حطين، الرياض",
      en: "Imam Saud Bin Faisal Rd, Hittin, Riyadh",
    },
    hours: { ar: "يومياً ١:٠٠ م – ٣:٣٠ ص", en: "Daily 1:00 PM – 3:30 AM" },
    curbside: true,
    lateNight: true,
    distanceKm: "3.4 km",
  },
  {
    id: "ryd-laban",
    zoneKey: "west",
    zone: { ar: "غرب الرياض", en: "West Riyadh" },
    name: { ar: "ظهرة لبن — شارع الطائف", en: "Dhahrat Laban — Al Taif St" },
    address: {
      ar: "شارع الطائف، حي ظهرة لبن، الرياض",
      en: "Al Taif St, Dhahrat Laban, Riyadh",
    },
    hours: { ar: "يومياً ١:٠٠ م – ٣:٠٠ ص", en: "Daily 1:00 PM – 3:00 AM" },
    curbside: true,
    lateNight: true,
    distanceKm: "4.5 km",
  },
  {
    id: "ryd-tuwaiq",
    zoneKey: "west",
    zone: { ar: "غرب الرياض", en: "West Riyadh" },
    name: { ar: "طويق — الشارع الذهبي", en: "Tuwaiq — Al Zahabi St" },
    address: {
      ar: "الشارع الذهبي، حي طويق، الرياض",
      en: "Al Zahabi St, Tuwaiq, Riyadh",
    },
    hours: { ar: "يومياً ١:٠٠ م – ٢:٣٠ ص", en: "Daily 1:00 PM – 2:30 AM" },
    curbside: true,
    distanceKm: "6.1 km",
  },
  {
    id: "ryd-nasim",
    zoneKey: "east",
    zone: { ar: "شرق الرياض", en: "East Riyadh" },
    name: { ar: "النسيم الغربي — سعد بن أبي وقاص", en: "An Nasim Al Gharbi" },
    address: {
      ar: "شارع سعد بن أبي وقاص، النسيم الغربي، الرياض",
      en: "Saad Ibn Abi Waqqas St, An Nasim Al Gharbi, Riyadh",
    },
    hours: { ar: "يومياً ١:٠٠ م – ٣:٠٠ ص", en: "Daily 1:00 PM – 3:00 AM" },
    curbside: true,
    lateNight: true,
    distanceKm: "5.2 km",
  },
  {
    id: "ryd-janadiriyah",
    zoneKey: "east",
    zone: { ar: "شرق الرياض", en: "East Riyadh" },
    name: { ar: "الجنادرية — طريق خريص", en: "Al Janadiriyah — Khurais Rd" },
    address: {
      ar: "طريق خريص، حي الجنادرية، الرياض",
      en: "Khurais Rd, Al Janadiriyah, Riyadh",
    },
    hours: { ar: "يومياً ١٢:٣٠ م – ٢:٣٠ ص", en: "Daily 12:30 PM – 2:30 AM" },
    curbside: true,
    distanceKm: "7.4 km",
  },
  {
    id: "ryd-munsiyah",
    zoneKey: "east",
    zone: { ar: "شرق الرياض", en: "East Riyadh" },
    name: { ar: "المونسية — شرق الرياض", en: "Al Munsiyah — East Riyadh" },
    address: {
      ar: "حي المونسية، شرق الرياض",
      en: "Al Munsiyah District, East Riyadh",
    },
    hours: { ar: "يومياً ١:٠٠ م – ٣:٠٠ ص", en: "Daily 1:00 PM – 3:00 AM" },
    curbside: true,
    lateNight: true,
    distanceKm: "5.8 km",
  },
  {
    id: "ryd-shubra",
    zoneKey: "south",
    zone: { ar: "جنوب الرياض", en: "South Riyadh" },
    name: { ar: "شبرا — بديع الزمان الهمذاني", en: "Shubra — Badi Al-Zaman St" },
    address: {
      ar: "شارع بديع الزمان الهمذاني، حي شبرا، الرياض",
      en: "Badi Al-Zaman Al-Hamadhani St, Shubra, Riyadh",
    },
    hours: { ar: "يومياً ١:٠٠ م – ٣:٠٠ ص", en: "Daily 1:00 PM – 3:00 AM" },
    curbside: true,
    lateNight: true,
    distanceKm: "4.9 km",
  },
];
