export type Lang = "ar" | "en";

export type MenuCategory =
  | "all"
  | "new"
  | "popular"
  | "solo_box"
  | "meals"
  | "burgers"
  | "boxes"
  | "sides";

export type ExecutiveTab = "investors" | "franchise" | "csr" | "careers";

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
    tone: "red" | "dark";
  };
  isSpicy?: boolean;
  includes?: Record<Lang, string[]>;
}

export interface Branch {
  id: string;
  cityKey: "riyadh" | "jeddah" | "eastern" | "makkah_madinah";
  city: Record<Lang, string>;
  name: Record<Lang, string>;
  address: Record<Lang, string>;
  hours: Record<Lang, string>;
  driveThru: boolean;
  open24h?: boolean;
  distanceKm: string;
}

export const BRAND_ASSETS = {
  logoUrl:
    "https://burgerizzr-public.s3.eu-south-1.amazonaws.com/assets/images/logo/logo-burgerizzr.png",
  appStoreUrl: "https://apps.apple.com/sa/app/burgerizzr/id1144366161",
  googlePlayUrl: "https://play.google.com/store/apps/details?id=com.burgerizzr.app&hl=en",
  phone: "920022997",
  emailGeneral: "info@burgerizzr.com",
  emailInvestors: "invest@burgerizzr.com",
};

export const COPY = {
  brand: {
    name: { ar: "برغرايززر", en: "BURGERIZZR" },
    tagline: { ar: "الفريش يفرق • تداول 6016", en: "FRESH MATTERS • TADAWUL 6016" },
  },
  nav: {
    menu: { ar: "القائمة", en: "Menu" },
    boxes: { ar: "البوكسات", en: "Sharing Boxes" },
    branches: { ar: "الفروع", en: "Branches" },
    executive: { ar: "الشركة والمستثمرون", en: "Corporate & IR" },
    app: { ar: "التطبيق", en: "App" },
    orderNow: { ar: "اطلب الآن", en: "Order Now" },
  },
  hero: {
    pill: {
      ar: "شركة مطعم بيت الشطيرة للوجبات السريعة • تداول: 6016",
      en: "SHATIRAH HOUSE RESTAURANT CO. • TADAWUL: 6016",
    },
    titleLine1: { ar: "الفريش", en: "FRESH" },
    titleHighlight: { ar: "يفرق.", en: "MATTERS." },
    subtitle: {
      ar: "سلسلة البرغر الطازج الرائدة في المملكة العربية السعودية منذ ٢٠٠٩ — نجمع بين تجربة الطعام الطازجة يومياً، الانتشار عبر ١٢٠+ فرعاً، وحوكمة شركة مساهمة سعودية مدرجة.",
      en: "Saudi Arabia's leading fresh burger chain since 2009 — uniting made-to-order culinary energy across 120+ branches with the scale of a Tadawul Main Market leader.",
    },
    primaryCta: { ar: "استكشف القائمة واطلب", en: "Explore Menu & Order" },
    secondaryCta: { ar: "ملف المستثمرين والشركة", en: "Corporate & IR Hub" },
    featuredLabel: { ar: "الأكثر طلباً اليوم", en: "TODAY'S #1 BEST SELLER" },
    featuredName: { ar: "دبل دبل بوكس", en: "DBL DBL Box" },
    featuredMeta: {
      ar: "شريحتا لحم طازج • جبن شيدر • بطاطس وصوص خاص",
      en: "Double fresh seared beef • Cheddar • Fries & signature dip",
    },
    stats: [
      { numeric: 120, suffix: "+", label: { ar: "فرع بالمملكة", en: "KSA Branches" } },
      { numeric: 25, suffix: "+", label: { ar: "مدينة سعودية", en: "Saudi Cities" } },
      { numeric: 60, suffix: "+", label: { ar: "صنف في القائمة", en: "Menu Creations" } },
      { numeric: 15, suffix: "K+", label: { ar: "عميل يومياً", en: "Daily Guests" } },
    ],
  },
  marquee: {
    ar: [
      "الفريش يفرق منذ ٢٠٠٩",
      "شركة بيت الشطيرة • تداول 6016",
      "أكثر من ١٢٠ فرعاً في ٢٥ مدينة",
      "لحم أنجوس ودجاج طازج يومياً",
      "بوكسات الجمعات والشواء",
    ],
    en: [
      "FRESH MATTERS SINCE 2009",
      "SHATIRAH HOUSE CO. · TADAWUL 6016",
      "120+ BRANCHES ACROSS 25 CITIES",
      "100% FRESH NEVER-FROZEN INGREDIENTS",
      "SIGNATURE SHARING & BBQ BOXES",
    ],
  },
  menu: {
    eyebrow: { ar: "قائمتنا الطازجة", en: "OUR FRESH MENU" },
    heading: { ar: "طازج كل يوم، بدون تنازل", en: "Fresh Every Day. Built to Order." },
    subheading: {
      ar: "اكتشف أصناف برغرايززر الأصلية مع الأسعار بالريال السعودي والسعرات الحرارية وإمكانية تخصيص الوجبة فوراً.",
      en: "Explore authentic Burgerizzr signatures with transparent SAR pricing, calorie counts, and instant meal customization.",
    },
    categories: [
      { id: "all" as MenuCategory, label: { ar: "الكل", en: "All" } },
      { id: "new" as MenuCategory, label: { ar: "جديد", en: "New" } },
      { id: "popular" as MenuCategory, label: { ar: "المفضلة", en: "All Love It" } },
      { id: "solo_box" as MenuCategory, label: { ar: "سولو بوكس", en: "Solo Box" } },
      { id: "meals" as MenuCategory, label: { ar: "الوجبات", en: "Meals" } },
      { id: "burgers" as MenuCategory, label: { ar: "البرغر", en: "Burgers" } },
      { id: "boxes" as MenuCategory, label: { ar: "بوكسات الجمعات", en: "Boxes" } },
      { id: "sides" as MenuCategory, label: { ar: "الجانبية والصوصات", en: "Sides & Dips" } },
    ],
    spicyOnly: { ar: "سبايسي (حبحرايززر) فقط", en: "Spicy / Hibherizzr" },
    addToTray: { ar: "أضف للطلب", en: "Add to Order" },
    customize: { ar: "تخصيص الوجبة", en: "Customize" },
    sar: { ar: "ر.س", en: "SAR" },
    kcal: { ar: "سعرة", en: "kcal" },
  },
  boxesSection: {
    eyebrow: { ar: "للعائلة والمناسبات", en: "FAMILY & GATHERINGS" },
    heading: { ar: "بوكسات المشاركة والشواء", en: "Signature Sharing & BBQ Boxes" },
    subheading: {
      ar: "مصممة للجمعات والطلعات — من بوكس برغرايززر الكلاسيكي إلى بوكس الشواء المنزلي (BBQ).",
      en: "Crafted for gatherings and game nights — from the Burgerizzr Classic Box to our DIY BBQ Burgerizzr Box.",
    },
    whatsInside: { ar: "محتويات البوكس:", en: "Box Includes:" },
  },
  executive: {
    eyebrow: { ar: "بوابة الشركة والمستثمرين", en: "EXECUTIVE & INVESTOR HUB" },
    heading: {
      ar: "شركة مطعم بيت الشطيرة للوجبات السريعة",
      en: "Shatirah House Restaurant Co.",
    },
    subheading: {
      ar: "مسيرة نمو سعودية بدأت في حي السليمانية بالرياض عام ٢٠٠٩ وصولاً إلى الإدراج في السوق الرئيسية لتداول السعودية (الرمز: 6016).",
      en: "From our first kitchen in Al-Sulaimaniyah, Riyadh (2009) to the Saudi Exchange (Tadawul) Main Market under ticker BURGERIZZR (6016).",
    },
    tickerBadge: { ar: "تداول السوق الرئيسية: 6016", en: "TADAWUL MAIN MARKET: 6016" },
    tabs: [
      { id: "investors" as ExecutiveTab, label: { ar: "علاقات المستثمرين", en: "Investor Relations" } },
      { id: "franchise" as ExecutiveTab, label: { ar: "الامتياز التجاري", en: "Franchise" } },
      { id: "csr" as ExecutiveTab, label: { ar: "المسؤولية الاجتماعية", en: "CSR & Impact" } },
      { id: "careers" as ExecutiveTab, label: { ar: "الوظائف", en: "Careers" } },
    ],
    tabContent: {
      investors: {
        title: {
          ar: "أداء مالي مستدام وحوكمة مؤسسية راسخة",
          en: "Transparent Governance & Main Market Growth",
        },
        body: {
          ar: "انتقلت شركة بيت الشطيرة (برغرايززر) من سوق نمو عام ٢٠٢١ إلى السوق الرئيسية في تداول عام ٢٠٢٤، مدفوعة بالتوسع المدروس للفروع، كفاءة سلاسل الإمداد الطازجة، والتحول الرقمي.",
          en: "Transitioned from Nomu (2021) to the Saudi Exchange Main Market (2024), driven by disciplined branch expansion, fresh cold-chain logistics, and direct digital ordering growth.",
        },
        cards: [
          {
            metric: "2009 → 2024",
            title: { ar: "رحلة النمو والإدراج", en: "IPO & Main Market Milestone" },
            detail: {
              ar: "١٥+ عاماً من التوسع من فرع الرياض الأول إلى السوق الرئيسية",
              en: "From Riyadh flagship (2009) to Nomu (2021) & Main Market (2024)",
            },
          },
          {
            metric: "6016.SR",
            title: { ar: "التقارير والإفصاحات", en: "Financial Reports & Filings" },
            detail: {
              ar: "القوائم المالية، إعلانات تداول، وميثاق حوكمة الشركات",
              en: "Quarterly financials, Tadawul announcements & board governance",
            },
          },
          {
            metric: "invest@",
            title: { ar: "تواصل علاقات المستثمرين", en: "Investor Relations Desk" },
            detail: {
              ar: "invest@burgerizzr.com • المقر الرئيسي بالرياض",
              en: "invest@burgerizzr.com • Dhahrat Laban HQ, Riyadh",
            },
          },
        ],
      },
      franchise: {
        title: {
          ar: "شراكات الامتياز التجاري والتوسع الإقليمي",
          en: "Turnkey QSR Franchise Model",
        },
        body: {
          ar: "نموذج تشغيلي متكامل يشمل اختيار المواقع، سلسلة التوريد المبردة اليومية، التدريب التشغيلي، ودعم التسويق المركزي.",
          en: "A proven Saudi QSR playbook backed by centralized fresh cold-chain supply, store design, operational training, and national brand marketing.",
        },
        cards: [
          {
            metric: "120+",
            title: { ar: "منظومة تشغيل مجربة", en: "Proven Branch Footprint" },
            detail: {
              ar: "نموذج تشغيلي مرن للفروع الرئيسية وخدمة السيارات",
              en: "Flexible inline, flagship, and Drive-Thru store formats",
            },
          },
          {
            metric: "100%",
            title: { ar: "سلسلة إمداد طازجة", en: "Centralized Fresh Logistics" },
            detail: {
              ar: "توريد يومي للحوم الطازجة غير المجمدة بمعايير جودة موحدة",
              en: "Daily chilled beef & poultry distribution with strict QA",
            },
          },
          {
            metric: "25+",
            title: { ar: "حضور في مدن المملكة", en: "Kingdom-Wide Recognition" },
            detail: {
              ar: "علامة سعودية محبوبة بقاعدة عملاء تتجاوز ١٥ ألف عميل يومياً",
              en: "High consumer affinity serving 15,000+ daily guests",
            },
          },
        ],
      },
      csr: {
        title: {
          ar: "الالتزام المجتمعي والاستدامة الغذائية",
          en: "Community Impact & Food Stewardship",
        },
        body: {
          ar: "نؤمن بدورنا كشركة وطنية رائدة في دعم الكوادر السعودية الشابة، تقليل الهدر الغذائي، والشراكة مع المبادرات المجتمعية.",
          en: "Committed to empowering Saudi youth talent, maintaining responsible ingredient sourcing, and supporting local community initiatives across the Kingdom.",
        },
        cards: [
          {
            metric: "KSA",
            title: { ar: "تمكين الكفاءات الوطنية", en: "Saudi Talent Empowerment" },
            detail: {
              ar: "برامج تدريب وتطوير قيادات المطاعم والعمليات",
              en: "Structured leadership & hospitality career tracks",
            },
          },
          {
            metric: "ISO / SFDA",
            title: { ar: "أعلى معايير سلامة الغذاء", en: "SFDA & Quality Compliance" },
            detail: {
              ar: "شفافية السعرات الحرارية والرقابة الصحية المستمرة",
              en: "Full nutritional disclosure & daily kitchen audits",
            },
          },
          {
            metric: "ZERO",
            title: { ar: "مبادرات تقليل الهدر", en: "Responsible Operations" },
            detail: {
              ar: "تحضير عند الطلب يقلل الفاقد ويضمن طزاجة كل وجبة",
              en: "Made-to-order prep minimizing surplus waste",
            },
          },
        ],
      },
      careers: {
        title: {
          ar: "اصنع مستقبلك المهني مع برغرايززر",
          en: "Build Your Career at Burgerizzr",
        },
        body: {
          ar: "انضم إلى بيئة عمل سريعة النمو في الإدارة التنفيذية، سلاسل الإمداد، التسويق الرقمي، أو إدارة الفروع عبر ٢٥ مدينة.",
          en: "Join a fast-moving Saudi public company across corporate HQ in Riyadh, supply chain, digital product, or restaurant leadership.",
        },
        cards: [
          {
            metric: "HQ",
            title: { ar: "الوظائف الإدارية والتقنية", en: "Corporate & Digital Roles" },
            detail: {
              ar: "المقر الرئيسي — حي ظهرة لبن، الرياض",
              en: "Riyadh HQ — Finance, Tech, Marketing & Supply Chain",
            },
          },
          {
            metric: "OPS",
            title: { ar: "قيادة وتشغيل الفروع", en: "Store Leadership" },
            detail: {
              ar: "مسارات ترقية واضحة لمديري الفروع والمشرفين الإقليميين",
              en: "Fast-track growth from shift lead to area manager",
            },
          },
          {
            metric: "9200",
            title: { ar: "التقديم المباشر", en: "Direct Talent Inquiry" },
            detail: {
              ar: "info@burgerizzr.com • 920022997",
              en: "info@burgerizzr.com • 920022997",
            },
          },
        ],
      },
    },
  },
  branches: {
    eyebrow: { ar: "أكثر من ١٢٠ فرعاً في ٢٥ مدينة", en: "120+ BRANCHES · 25 CITIES" },
    heading: { ar: "اعثر على أقرب فرع برغرايززر", en: "Find Your Nearest Branch" },
    searchPlaceholder: {
      ar: "ابحث بالحي أو اسم الفرع...",
      en: "Search neighborhood or branch...",
    },
    cities: [
      { id: "all", label: { ar: "كل المدن", en: "All Cities" } },
      { id: "riyadh", label: { ar: "الرياض", en: "Riyadh" } },
      { id: "jeddah", label: { ar: "جدة", en: "Jeddah" } },
      { id: "eastern", label: { ar: "الشرقية", en: "Eastern Province" } },
      { id: "makkah_madinah", label: { ar: "مكة والمدينة", en: "Makkah & Madinah" } },
    ],
    driveThru: { ar: "خدمة السيارات", en: "Drive-Thru" },
    open24h: { ar: "٢٤ ساعة", en: "24 Hours" },
    orderPickup: { ar: "استلام من هذا الفرع", en: "Pick Up Here" },
  },
  appSection: {
    eyebrow: { ar: "تطبيق الجوال الرسمي", en: "OFFICIAL MOBILE APP" },
    heading: {
      ar: "أشبع شهيتك بشكل أسرع",
      en: "Satisfy Your Cravings Faster",
    },
    body: {
      ar: "اطلب من أكثر من ١٢٠ فرعاً في جميع أنحاء المملكة العربية السعودية. حمّل تطبيق برغرايززر اليوم للاستلام السريع والتوصيل.",
      en: "Order from 120+ branches across Saudi Arabia. Download the Burgerizzr app today for skip-the-line pickup, delivery, and rewards.",
    },
    alsoOn: { ar: "متوفر أيضاً عبر شركاء التوصيل:", en: "Also available on delivery partners:" },
  },
  cart: {
    title: { ar: "سلة طلبك", en: "Your Order Tray" },
    empty: {
      ar: "السلة فارغة حالياً — أضف أي برغر أو بوكس لتبدأ طلبك.",
      en: "Your tray is empty — add any fresh burger or box to start your order.",
    },
    pickup: { ar: "استلام من الفرع", en: "Branch Pickup" },
    delivery: { ar: "توصيل سريع", en: "Fast Delivery" },
    subtotal: { ar: "المجموع (شامل الضريبة)", en: "Total (VAT Included)" },
    checkout: { ar: "تأكيد الطلب الآن", en: "Place Order Now" },
    confirmedTitle: { ar: "تم استلام طلبك بنجاح!", en: "Order Confirmed!" },
    confirmedBody: {
      ar: "بدأ فريق المطبخ بتحضير طلبك طازجاً الآن. رقم الطلب:",
      en: "Our kitchen is preparing your order fresh right now. Order #",
    },
  },
  footer: {
    consumerTitle: { ar: "روابط سريعة", en: "Explore" },
    corporateTitle: { ar: "الشركة وعلاقات المستثمرين", en: "Corporate & Investors" },
    corporateDesc: {
      ar: "شركة مطعم بيت الشطيرة للوجبات السريعة (برغرايززر) — ٤٠٠٥ شارع العيانية، حي ظهرة لبن، الرياض.",
      en: "Shatirah House Restaurant Co. (Burgerizzr) — 4005 Al-Ayaniah Street, Dhahrat Laban, Riyadh.",
    },
    investorLinks: [
      { ar: "نظرة عامة للمستثمرين (تداول 6016)", en: "Investors Overview (Tadawul: 6016)" },
      { ar: "التقارير والإعلانات والحوكمة", en: "Reports, Announcements & Governance" },
      { ar: "الامتياز التجاري والوظائف", en: "Franchise & Careers" },
      { ar: "المسؤولية الاجتماعية", en: "Corporate Social Responsibility (CSR)" },
    ],
    rights: {
      ar: "© ٢٠٢٦ برغرايززر. جميع الحقوق محفوظة.",
      en: "© 2026 Burgerizzr. All rights reserved.",
    },
  },
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "bacon-dbl-dbl",
    category: "new",
    name: { ar: "بيكون دبل دبل", en: "Bacon DBL DBL" },
    description: {
      ar: "إصدارنا الجديد: شريحتا لحم طازج مع بيكون بقري مقرمش، جبن شيدر مزدوج، وصوص دبل دبل الغني.",
      en: "Our newest drop: two fresh beef patties stacked with crispy beef bacon, double cheddar, and rich DBL DBL sauce.",
    },
    price: 33,
    comboPrice: 42,
    calories: 790,
    image: "/images/hero-burger.jpg",
    badge: { label: { ar: "جديد", en: "NEW" }, tone: "red" },
  },
  {
    id: "dbl-dbl-box",
    category: "popular",
    name: { ar: "دبل دبل بوكس", en: "DBL DBL Box" },
    description: {
      ar: "الأكثر مبيعاً في برغرايززر: وجبة دبل دبل الشهيرة مع بطاطس ذهبية وصوص برغرايززر المميز.",
      en: "Burgerizzr's #1 best seller: our iconic double beef burger boxed with golden fries and signature sauce.",
    },
    price: 38,
    calories: 920,
    image: "/images/hero-burger.jpg",
    badge: { label: { ar: "الأكثر مبيعاً", en: "Best Seller" }, tone: "red" },
  },
  {
    id: "mjrm-game-box",
    category: "popular",
    name: { ar: "مجرم قيم بوكس", en: "Mjrm Game Box" },
    description: {
      ar: "بوكس الحماس والألعاب مع برغر لحم أو دجاج مقرمش، تندر، بطاطس وصوصات مميزة.",
      en: "Fan-favorite solo box built for late-night gaming with fresh burger, crispy bites, fries, and dips.",
    },
    price: 42,
    calories: 980,
    image: "/images/sharing-box.jpg",
    badge: { label: { ar: "المفضل للجمهور", en: "Popular" }, tone: "dark" },
  },
  {
    id: "bozhaira",
    category: "solo_box",
    name: { ar: "بوزهيرة", en: "Bozhaira" },
    description: {
      ar: "المفضل لدى الجميع: دجاج مقلي مقرمش بصوص الليمون الحساوي مع قطعتي تندر وبطاطس.",
      en: "Fan favorite: crispy fried chicken glazed with Hasawi lime sauce, served with 2 chicken tenders and fries.",
    },
    price: 36,
    calories: 860,
    image: "/images/spicy-chicken.jpg",
    badge: { label: { ar: "المفضل لدى الجميع", en: "Fan Favorite" }, tone: "red" },
  },
  {
    id: "dbl-dbl-hibherizzr",
    category: "solo_box",
    name: { ar: "دبل دبل × حبحرايززر", en: "DBL DBL × Hibherizzr" },
    description: {
      ar: "توليفة دبل دبل القوية ممزوجة بحرارة صوص حبحرايززر الخاص لمحبي النكهات الحارة.",
      en: "Double fresh seared beef fused with our fiery Hibherizzr chili glaze for serious spice lovers.",
    },
    price: 39,
    calories: 810,
    image: "/images/spicy-chicken.jpg",
    isSpicy: true,
    badge: { label: { ar: "حار 🌶️", en: "Spicy 🌶️" }, tone: "red" },
  },
  {
    id: "hibherizzr-shaqra",
    category: "solo_box",
    name: { ar: "حبحرايززر شقراء", en: "Hibherizzr Shaqra" },
    description: {
      ar: "دجاج مقرمش بنكهة حبحر شقراء الأصيلة مع مخلل وصوص كريمي متوازن.",
      en: "Crispy chicken burger spiced with authentic Shaqra chili heat, pickles, and cooling house sauce.",
    },
    price: 34,
    calories: 710,
    image: "/images/spicy-chicken.jpg",
    isSpicy: true,
    badge: { label: { ar: "حار 🌶️", en: "Spicy 🌶️" }, tone: "red" },
  },
  {
    id: "classic-beef-meal",
    category: "meals",
    name: { ar: "وجبة كلاسيك لحم", en: "Classic Beef Meal" },
    description: {
      ar: "برغر لحم طازج غير مجمد مع خس وطماطم وجبن شيدر وصوص برغرايززر، يقدم مع بطاطس ومشروب.",
      en: "Fresh never-frozen classic beef burger with lettuce, tomato, cheddar, and house sauce, plus fries & drink.",
    },
    price: 31,
    calories: 840,
    image: "/images/classic-beef.jpg",
  },
  {
    id: "meltizzr-beef",
    category: "burgers",
    name: { ar: "ملتيزر لحم برغر", en: "Meltizzr Beef Burger" },
    description: {
      ar: "لحم طازج مغمور بجبن الشيدر الذائب وبصل مشوي في خبز محمص طري.",
      en: "Juicy fresh beef patty smothered in melted cheddar and grilled onions on a toasted bun.",
    },
    price: 26,
    comboPrice: 35,
    calories: 620,
    image: "/images/classic-beef.jpg",
    badge: { label: { ar: "غني بالجبن", en: "Cheese Melt" }, tone: "dark" },
  },
  {
    id: "classic-beef-keto",
    category: "burgers",
    name: { ar: "كلاسيك لحم كيتو", en: "Classic Beef Keto Burger" },
    description: {
      ar: "شريحة لحم طازج ١٠٠٪ ملفوفة بالخس الطازج بدلاً من الخبز لنظام الكيتو.",
      en: "100% fresh seared beef patty wrapped in crisp iceberg lettuce instead of a bun — keto friendly.",
    },
    price: 24,
    comboPrice: 32,
    calories: 380,
    image: "/images/classic-beef.jpg",
  },
  {
    id: "classic-sharing-box",
    category: "boxes",
    name: { ar: "بوكس برغرايززر الكلاسيكي", en: "Burgerizzr Classic Box" },
    description: {
      ar: "٦ برغر طازجة مع أجنحة دجاج، بطاطس مقرمشة و٣ صوصات تغميس للجمعات.",
      en: "6 fresh burgers paired with crispy wings, golden fries, and 3 signature dipping sauces.",
    },
    price: 109,
    calories: 2890,
    image: "/images/sharing-box.jpg",
    badge: { label: { ar: "العائلة والمشاركة", en: "Family & Sharing" }, tone: "red" },
    includes: {
      ar: ["٦ برغر طازجة (لحم / دجاج)", "أجنحة دجاج مقرمشة", "بطاطس عائلية", "٣ صوصات برغرايززر"],
      en: ["6 Fresh Burgers (Beef / Chicken)", "Crispy Wingers", "Family Fries", "3 Signature Dipping Sauces"],
    },
  },
  {
    id: "bbq-burgerizzr-box",
    category: "boxes",
    name: { ar: "بوكس شواء برغرايززر (BBQ)", en: "BBQ Burgerizzr Box" },
    description: {
      ar: "بوكس الشواء المنزلي: شرائح لحم طازجة جاهزة للشواء مع الخبز والجبن والخضار والصوصات.",
      en: "The famous DIY grilling box: fresh chilled beef patties, brioche buns, cheddar slices, toppings, and sauces.",
    },
    price: 119,
    calories: 3200,
    image: "/images/sharing-box.jpg",
    badge: { label: { ar: "بوكس الشواء", en: "DIY BBQ Box" }, tone: "dark" },
    includes: {
      ar: ["شرائح لحم طازج غير مجمد", "خبز بريوش طري", "شرائح جبن شيدر وخضار طازجة", "صوصات برغرايززر الخاصة"],
      en: ["Fresh Never-Frozen Beef Patties", "Soft Brioche Buns", "Cheddar Slices & Fresh Toppings", "Signature Burgerizzr Sauces"],
    },
  },
  {
    id: "curly-mozzarella-sides",
    category: "sides",
    name: { ar: "كيرلي فرايز وأصابع موزاريلا وتندر", en: "Curly Fries, Mozzarella & Tenders" },
    description: {
      ar: "بطاطس كيرلي مقرمشة، أصابع موزاريلا وقطع تندر الدجاج مع صوص برغرايززر وصوص حبحرايززر.",
      en: "Seasoned curly fries, golden mozzarella sticks, and chicken strips served with Burgerizzr & Hibherizzr dips.",
    },
    price: 22,
    calories: 640,
    image: "/images/sides-fries.jpg",
  },
];

export const BRANCHES: Branch[] = [
  {
    id: "ryd-sulaimaniyah",
    cityKey: "riyadh",
    city: { ar: "الرياض", en: "Riyadh" },
    name: { ar: "السليمانية — فرع التأسيس", en: "Al-Sulaimaniyah — Flagship" },
    address: { ar: "حي السليمانية، الرياض (انطلاقتنا ٢٠٠٩)", en: "Al-Sulaimaniyah, Riyadh (Est. 2009)" },
    hours: { ar: "مفتوح يومياً ١١ ص – ٣ ص", en: "Daily 11:00 AM – 3:00 AM" },
    driveThru: true,
    distanceKm: "1.4 km",
  },
  {
    id: "ryd-laban",
    cityKey: "riyadh",
    city: { ar: "الرياض", en: "Riyadh" },
    name: { ar: "ظهرة لبن — شارع العيانية", en: "Dhahrat Laban — Al-Ayaniah St" },
    address: { ar: "٤٠٠٥ شارع العيانية، حي ظهرة لبن، الرياض", en: "4005 Al-Ayaniah St, Dhahrat Laban, Riyadh" },
    hours: { ar: "مفتوح ٢٤ ساعة", en: "Open 24 Hours" },
    driveThru: true,
    open24h: true,
    distanceKm: "4.8 km",
  },
  {
    id: "jed-tahlia",
    cityKey: "jeddah",
    city: { ar: "جدة", en: "Jeddah" },
    name: { ar: "التحلية — شارع الأمير محمد", en: "Al Tahlia — Prince Mohammed St" },
    address: { ar: "حي الأندلس، شارع التحلية، جدة", en: "Al Andalus, Tahlia St, Jeddah" },
    hours: { ar: "مفتوح يومياً ١١ ص – ٤ ص", en: "Daily 11:00 AM – 4:00 AM" },
    driveThru: true,
    distanceKm: "2.1 km",
  },
  {
    id: "jed-shati",
    cityKey: "jeddah",
    city: { ar: "جدة", en: "Jeddah" },
    name: { ar: "الشاطئ — الكورنيش", en: "Al Shati — Corniche" },
    address: { ar: "حي الشاطئ، طريق الكورنيش، جدة", en: "Al Shati District, Corniche Rd, Jeddah" },
    hours: { ar: "مفتوح ٢٤ ساعة", en: "Open 24 Hours" },
    driveThru: false,
    open24h: true,
    distanceKm: "6.3 km",
  },
  {
    id: "khobar-corniche",
    cityKey: "eastern",
    city: { ar: "الشرقية", en: "Eastern Province" },
    name: { ar: "الخبر — الكورنيش الشمالي", en: "Al Khobar — North Corniche" },
    address: { ar: "طريق الأمير تركي، الخبر", en: "Prince Turkey St, Al Khobar" },
    hours: { ar: "مفتوح يومياً ١١ ص – ٣ ص", en: "Daily 11:00 AM – 3:00 AM" },
    driveThru: true,
    distanceKm: "3.0 km",
  },
  {
    id: "makkah-aziziya",
    cityKey: "makkah_madinah",
    city: { ar: "مكة والمدينة", en: "Makkah & Madinah" },
    name: { ar: "مكة المكرمة — العزيزية", en: "Makkah — Al Aziziyah" },
    address: { ar: "طريق العزيزية العام، مكة المكرمة", en: "Al Aziziyah Main Rd, Makkah" },
    hours: { ar: "مفتوح ٢٤ ساعة", en: "Open 24 Hours" },
    driveThru: true,
    open24h: true,
    distanceKm: "3.9 km",
  },
];
