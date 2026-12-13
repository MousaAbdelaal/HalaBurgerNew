export {
  MENU_CATEGORIES as FALLBACK_CATEGORIES,
  MENU_ITEMS,
  getFeaturedMenuItems,
  type Lang,
  type MenuCategoryInfo,
  type MenuItem,
  type MenuModifier,
  type MenuModifierOption,
} from "./menu";

export { BRANCHES, buildGoogleMapsUrl, type Branch } from "./branches";

export type BrandHubTab = "story" | "cashback" | "quality" | "curbside";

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
  phoneHref: "tel:+966597307070",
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
      ar: "سماش بلاك أنجوس • كاش باك ١٥٪",
      en: "BLACK ANGUS SMASH • 15% CASHBACK",
    },
  },
  nav: {
    home: { ar: "الرئيسية", en: "Home" },
    about: { ar: "من نحن", en: "About Us" },
    menu: { ar: "قائمة الطعام", en: "Menu" },
    branches: { ar: "مواقع الفروع", en: "Branches" },
    contact: { ar: "تواصل معنا", en: "Contact Us" },
    orderNow: { ar: "سلة الطلب", en: "Order Tray" },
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
    primaryCta: { ar: "تصفح قائمة الطعام", en: "Explore Full Menu" },
    secondaryCta: { ar: "تعرف علينا", en: "About Us" },
    featuredLabel: { ar: "الأكثر طلباً في الرياض", en: "RIYADH'S #1 SIGNATURE" },
    statsLabels: {
      branches: { ar: "فروع بالرياض", en: "Riyadh Branches" },
      founded: { ar: "تأسس في الرياض", en: "Est. in Riyadh" },
      cashback: { ar: "كاش باك فوري", en: "Wallet Cashback" },
      menuItems: { ar: "صنف في القائمة", en: "Menu Items" },
    },
  },
  featuredSection: {
    eyebrow: { ar: "أطباق مختارة", en: "FEATURED DISHES" },
    heading: { ar: "الأكثر طلباً من قائمة هلا برجر", en: "Customer Favorites" },
    subheading: {
      ar: "مختارات من أشهر وجبات السماش والناشفيل والبوكسات — استكشف القائمة الكاملة لتخصيص طلبك.",
      en: "A quick look at our top smash burgers, crispy chicken, and boxes — view the full menu for all categories.",
    },
    viewAllCta: { ar: "عرض قائمة الطعام كاملة", en: "View Full Menu" },
  },
  qualitySection: {
    eyebrow: { ar: "من نحن • منذ ٢٠١٥", en: "ABOUT US · EST. 2015" },
    titleLine1: { ar: "هلا برجر — قصة طعم", en: "Hala Burger" },
    titleHighlight: { ar: "بدأت من الرياض", en: "Crafted in Riyadh" },
    subtitle: {
      ar: "علامة برجر سعودية تأسست في الرياض عام ٢٠١٥ برؤية تجمع بين لحم البلاك أنجوس الطازج، خبز البريوش المحمّص، والدجاج المقرمش المحضر عند الطلب.",
      en: "Founded in Riyadh in 2015, uniting fresh Black Angus beef, toasted brioche buns, and crispy chicken made to order.",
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
    eyebrow: { ar: "قائمة الطعام", en: "OUR MENU" },
    heading: { ar: "سماش وكريسبي على أصوله", en: "Crafted Smash & Crispy Hits" },
    subheading: {
      ar: "اختر الفئة أو تصفح جميع الأصناف مرتبة حسب القسم مع الأسعار والسعرات الحرارية وإمكانية التخصيص.",
      en: "Filter by category or browse all grouped sections with SAR prices, calories, and meal customization.",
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
    eyebrow: { ar: "لماذا هلا برجر؟", en: "HALA BURGER · EST. 2015" },
    heading: {
      ar: "برجر محلي بطموح ينافس عالمياً",
      en: "Local Saudi Craft. Bold Flavor.",
    },
    subheading: {
      ar: "تأسست هلا برجر في الرياض عام ٢٠١٥ وتخدم عملاءها اليوم عبر ١٠ فروع مع كاش باك ١٥٪ في المحفظة وتجربة استلام سريعة.",
      en: "Founded in Riyadh in 2015 and serving guests across 10 branches with 15% wallet cashback and fast curbside pickup.",
    },
    cashbackBadge: {
      ar: "كاش باك ١٥٪ على المحفظة",
      en: "15% WALLET CASHBACK ACTIVE",
    },
    tabs: [
      { id: "story" as BrandHubTab, label: { ar: "قصتنا", en: "Our Story" } },
      { id: "cashback" as BrandHubTab, label: { ar: "كاش باك ١٥٪", en: "15% Cashback" } },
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
          ar: "بدأت هلا برجر في الرياض بشغف تقديم البرجر المحلي الطازج بنكهة سعودية معاصرة، وتوسعت اليوم لتغطي شمال وغرب وشرق وجنوب الرياض عبر ١٠ فروع.",
          en: "Born in Riyadh in 2015, Hala Burger grew from a single neighborhood kitchen into 10 Riyadh branches serving North, West, East, and South Riyadh.",
        },
        cards: [
          {
            metric: "2015",
            title: { ar: "انطلاقة هلا برجر", en: "Founded in Riyadh" },
            detail: {
              ar: "خبرة تمتد منذ ٢٠١٥ في تحضير برجر السماش والدجاج الكريسبي",
              en: "Crafting fresh Black Angus smash & crispy chicken since 2015",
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
            title: { ar: "خدمة حتى ساعات متأخرة", en: "Late-Night Cravings" },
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
          ar: "عند طلبك عبر تطبيق هلا برجر أو المتجر الرسمي، تحصل على كاش باك بنسبة ١٥٪ يضاف لمحفظتك لتستخدمه في طلباتك القادمة مع دعم Apple Pay ومدى.",
          en: "Order through the Hala Burger app or official storefront to earn 15% cashback into your Wallet with Apple Pay & Mada checkout.",
        },
        cards: [
          {
            metric: "15%",
            title: { ar: "كاش باك تلقائي", en: "Instant 15% Cashback" },
            detail: {
              ar: "يرجع لك ١٥٪ رصيد في محفظة هلا برجر على كل طلب مؤهل",
              en: "Earn 15% back into your Hala Burger Wallet on qualifying orders",
            },
          },
          {
            metric: "Apple Pay",
            title: { ar: "دفع إلكتروني سريع", en: "Seamless Checkout" },
            detail: {
              ar: "دعم لـ Apple Pay، مدى، البطاقات الائتمانية أو الدفع عند الاستلام",
              en: "Supports Apple Pay, Mada, Credit/Debit cards, Wallet & Cash",
            },
          },
          {
            metric: "DIRECT",
            title: { ar: "أسعار المتجر المباشرة", en: "Direct Storefront Pricing" },
            detail: {
              ar: "اطلب بأسعار المطعم المباشرة بدون رسوم التطبيقات الإضافية",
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
          en: "We smash fresh Black Angus patties on the flat-top, toast soft brioche buns, and glaze crispy chicken with our house Nashville spice and Hala sauce.",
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
          ar: "استلم طلبك وأنت في سيارتك أو اطلب التوصيل السريع داخل الرياض، وتواصل معنا مباشرة عبر الواتساب أو صفحة تواصل معنا.",
          en: "Pick up curbside straight to your car, order fast Riyadh delivery, or reach our team via WhatsApp or the Contact page.",
        },
        cards: [
          {
            metric: "~20 MIN",
            title: { ar: "استلام بالسيارة والفرع", en: "Curbside & Branch Pickup" },
            detail: {
              ar: "تسليم سريع إلى سيارتك بدون انتظار داخل الفرع",
              en: "Fast curbside handoff straight to your car",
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
    eyebrow: { ar: "مواقع الفروع", en: "RIYADH BRANCHES · EST. 2015" },
    heading: { ar: "فروع هلا برجر في الرياض", en: "Find Your Nearest Riyadh Branch" },
    subheading: {
      ar: "اختر الفرع الأقرب إليك للاطلاع على العنوان، ساعات العمل، رقم الهاتف، وفتح الموقع مباشرة على خرائط جوجل.",
      en: "Find the nearest branch address, working hours, phone number, and open directions on Google Maps.",
    },
    searchPlaceholder: {
      ar: "ابحث باسم الفرع أو الحي...",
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
    directions: { ar: "خرائط جوجل", en: "Google Maps" },
    phoneLabel: { ar: "الهاتف:", en: "Phone:" },
    hoursLabel: { ar: "ساعات العمل:", en: "Hours:" },
    orderPickup: { ar: "عرض قائمة هذا الفرع", en: "Load Branch Menu" },
    selectedPickup: { ar: "الفرع المحدد للطلب", en: "Active Branch" },
  },
  contact: {
    eyebrow: { ar: "تواصل معنا", en: "CONTACT US" },
    heading: { ar: "يسعدنا تواصلك مع هلا برجر", en: "Get in Touch with Hala Burger" },
    subheading: {
      ar: "للاستفسارات، الملاحظات، أو طلبات المناسبات والشركات — راسلنا عبر النموذج أو تواصل معنا مباشرة عبر الهاتف والواتساب.",
      en: "Questions, feedback, or event inquiries — send us a message or reach us directly via phone and WhatsApp.",
    },
    infoTitle: { ar: "قنوات التواصل المباشر", en: "Direct Contact Channels" },
    phoneTitle: { ar: "الهاتف", en: "Phone" },
    whatsappTitle: { ar: "واتساب", en: "WhatsApp" },
    emailTitle: { ar: "البريد الإلكتروني", en: "Email" },
    socialTitle: { ar: "حسابات التواصل الاجتماعي", en: "Social Media" },
    formTitle: { ar: "أرسل لنا رسالة", en: "Send a Message" },
    fields: {
      name: { ar: "الاسم الكامل", en: "Full Name" },
      namePlaceholder: { ar: "مثال: أحمد محمد", en: "Example: Ahmed Mohammed" },
      phone: { ar: "رقم الجوال", en: "Phone Number" },
      phonePlaceholder: { ar: "05XXXXXXXX", en: "05XXXXXXXX" },
      email: { ar: "البريد الإلكتروني", en: "Email Address" },
      emailPlaceholder: { ar: "name@example.com", en: "name@example.com" },
      message: { ar: "الرسالة", en: "Message" },
      messagePlaceholder: { ar: "اكتب رسالتك أو استفسارك هنا...", en: "Write your message here..." },
    },
    submit: { ar: "إرسال الرسالة", en: "Send Message" },
    sending: { ar: "جارٍ الإرسال...", en: "Sending..." },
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
