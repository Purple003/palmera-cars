export const locales = ["fr", "en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";
export const isRtl = (locale: Locale) => locale === "ar";
export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const WHATSAPP_NUMBER = "212637208106";
export const WHATSAPP_DISPLAY = "+212 637 208 106";
export const INSTAGRAM_URL = "https://www.instagram.com/palmeracars";

export const categories = [
  "economy",
  "sedan",
  "suv",
  "premium",
  "luxury",
  "sport",
  "seven-seats",
] as const;
export type Category = (typeof categories)[number];

export const cities = ["marrakech", "casablanca", "tanger", "sale"] as const;
export type City = (typeof cities)[number];

const fr = {
  meta: {
    title: "Palmera Cars — Location de voitures au Maroc",
    description:
      "Location de voitures de luxe au Maroc : Marrakech, Casablanca, Tanger et Salé. Demande de réservation rapide sur WhatsApp.",
  },
  nav: {
    home: "Accueil",
    fleet: "Flotte",
    conditions: "Conditions",
    contact: "Contact",
    book: "Réserver",
    language: "Langue",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Luxe · Confort · Prestige",
    citiesLine: "Marrakech · Casablanca · Tanger · Salé",
    title: "Conduisez le Maroc, à votre image",
    titleLine1: "Conduisez le Maroc,",
    titleLine2: "à votre image",
    subtitle:
      "Une flotte choisie avec soin, une réservation confirmée personnellement sur WhatsApp.",
    photoCredit: "Photo illustrative · Licence Pexels",
    imageAlt:
      "SUV de luxe noir photographié au coucher du soleil sur une route de forêt, lumière dorée à travers les pins",
    search: {
      title: "Votre recherche",
      city: "Ville",
      from: "Retrait",
      to: "Retour",
      category: "Catégorie",
      submit: "Voir la flotte",
      anyCategory: "Toutes les catégories",
    },
  },
  cities: {
    marrakech: "Marrakech",
    casablanca: "Casablanca",
    tanger: "Tanger",
    sale: "Salé",
  },
  categories: {
    eyebrow: "La flotte Palmera",
    title: "Nos catégories",
    subtitle: "Sept univers, une même exigence : le soin du détail.",
    items: {
      economy: "Économique",
      sedan: "Berline",
      suv: "SUV",
      premium: "Premium",
      luxury: "Luxe",
      sport: "Sport",
      "seven-seats": "7 places",
    },
  },
  how: {
    eyebrow: "Votre réservation en trois gestes",
    title: "Comment ça marche",
    ctaTitle: "Une question ? Notre équipe vous répond personnellement sur WhatsApp.",
    steps: [
      {
        title: "Choisissez votre voiture",
        text: "Parcourez la flotte par catégorie, puis lancez votre demande en quelques secondes.",
      },
      {
        title: "Envoyez votre demande",
        text: "Votre récapitulatif part directement sur WhatsApp. Une demande n'est pas encore une réservation confirmée.",
      },
      {
        title: "Nous confirmons",
        text: "L'agence vous confirme la disponibilité et les détails de remise en mains propres.",
      },
    ],
  },
  footer: {
    tagline: "Luxe · Confort · Prestige",
    citiesLine: "Marrakech | Casablanca | Tanger | Salé — Maroc",
    navTitle: "Navigation",
    contactTitle: "Contact",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    conditions: "Conditions de location",
    privacy: "Confidentialité",
    illustrativeNote:
      "Les photos non fournies par l'agence sont signalées « Photo illustrative ».",
    rights: "Tous droits réservés.",
    byLine: "Palmera Cars",
  },
  whatsappFab: {
    label: "Discuter sur WhatsApp",
    greeting: "Bonjour Palmera Cars, je souhaite louer une voiture.",
  },
  fleetStub: {
    title: "La flotte arrive bientôt",
    body: "Le catalogue complet — 24 modèles avec photos, filtres et comparaison — sera publié à l'étape suivante. Vos critères de recherche sont conservés ci-dessous.",
    emptyParams: "Aucun critère sélectionné pour le moment.",
  },
  conditions: {
    title: "Conditions de location",
    intro:
      "Les éléments ci-dessous sont en cours de validation par l'agence et seront publiés dès confirmation officielle. Aucune condition n'est présumée.",
    tbc: "À confirmer",
    items: [
      "Âge minimum du conducteur",
      "Permis de conduire requis (type, ancienneté, permis étrangers)",
      "Caution : montant et modalité de paiement",
      "Assurance : couverture et franchise",
      "Kilométrage : inclus et coût du kilomètre supplémentaire",
      "Carburant : politique de restitution",
      "Annulation : délais et frais éventuels",
      "Retard de restitution : franchise et frais éventuels",
    ],
  },
  privacy: {
    title: "Politique de confidentialité",
    intro:
      "Palmera Cars traite vos données conformément à la loi marocaine n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel. Les éléments marqués « À confirmer » sont en cours de validation.",
    tbc: "À confirmer",
    items: [
      "Identité du responsable du traitement",
      "Données collectées : nom, téléphone, e-mail, numéro de vol éventuel et détails de la demande — aucun document d'identité, aucun paiement en ligne",
      "Finalités : traiter votre demande et vous contacter, notamment via WhatsApp à votre initiative",
      "Durée de conservation",
      "Vos droits d'accès, de rectification et d'opposition",
      "Formalités auprès de la CNDP",
      "Localisation de l'hébergement des données",
      "Coordonnées pour exercer vos droits",
    ],
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  meta: {
    title: "Palmera Cars — Car rental in Morocco",
    description:
      "Luxury car rental in Morocco: Marrakech, Casablanca, Tangier and Salé. Fast booking request via WhatsApp.",
  },
  nav: {
    home: "Home",
    fleet: "Fleet",
    conditions: "Conditions",
    contact: "Contact",
    book: "Book now",
    language: "Language",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Luxury · Comfort · Prestige",
    citiesLine: "Marrakech · Casablanca · Tangier · Salé",
    title: "Drive Morocco, your way",
    titleLine1: "Drive Morocco,",
    titleLine2: "your way",
    subtitle:
      "A carefully curated fleet, with every booking confirmed personally on WhatsApp.",
    photoCredit: "Illustrative photo · Pexels License",
    imageAlt:
      "Black luxury SUV photographed at sunset on a forest road, golden light through pine trees",
    search: {
      title: "Your search",
      city: "City",
      from: "Pick-up",
      to: "Drop-off",
      category: "Category",
      submit: "View fleet",
      anyCategory: "All categories",
    },
  },
  cities: {
    marrakech: "Marrakech",
    casablanca: "Casablanca",
    tanger: "Tangier",
    sale: "Salé",
  },
  categories: {
    eyebrow: "The Palmera fleet",
    title: "Our categories",
    subtitle: "Seven worlds, one standard: attention to detail.",
    items: {
      economy: "Economy",
      sedan: "Sedan",
      suv: "SUV",
      premium: "Premium",
      luxury: "Luxury",
      sport: "Sport",
      "seven-seats": "7 Seats",
    },
  },
  how: {
    eyebrow: "Booking in three steps",
    title: "How it works",
    ctaTitle: "Questions? Our team replies to you personally on WhatsApp.",
    steps: [
      {
        title: "Choose your car",
        text: "Browse the fleet by category, then send your request in seconds.",
      },
      {
        title: "Send your request",
        text: "Your summary goes straight to WhatsApp. A request is not yet a confirmed reservation.",
      },
      {
        title: "We confirm",
        text: "The agency confirms availability and your pick-up details personally.",
      },
    ],
  },
  footer: {
    tagline: "Luxury · Comfort · Prestige",
    citiesLine: "Marrakech | Casablanca | Tangier | Salé — Morocco",
    navTitle: "Navigation",
    contactTitle: "Contact",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    conditions: "Rental conditions",
    privacy: "Privacy",
    illustrativeNote: "Photos not supplied by the agency are labelled “Illustrative photo”.",
    rights: "All rights reserved.",
    byLine: "Palmera Cars",
  },
  whatsappFab: {
    label: "Chat on WhatsApp",
    greeting: "Hello Palmera Cars, I would like to rent a car.",
  },
  fleetStub: {
    title: "The fleet is coming soon",
    body: "The full catalogue — 24 models with photos, filters and comparison — will be published in the next step. Your search criteria are kept below.",
    emptyParams: "No criteria selected yet.",
  },
  conditions: {
    title: "Rental conditions",
    intro:
      "The items below are being validated by the agency and will be published once officially confirmed. No condition is assumed.",
    tbc: "To be confirmed",
    items: [
      "Minimum driver age",
      "Driving licence required (type, years held, foreign licences)",
      "Deposit: amount and payment method",
      "Insurance: coverage and excess",
      "Mileage: included kilometres and extra-kilometre charge",
      "Fuel: return policy",
      "Cancellation: deadlines and any fees",
      "Late return: grace period and any fees",
    ],
  },
  privacy: {
    title: "Privacy policy",
    intro:
      "Palmera Cars processes your data in accordance with Moroccan Law 09-08 on the protection of individuals with regard to personal-data processing. Items marked “To be confirmed” are being validated.",
    tbc: "To be confirmed",
    items: [
      "Identity of the data controller",
      "Data collected: name, phone, email, optional flight number and request details — no identity documents, no online payment",
      "Purposes: handling your request and contacting you, notably via WhatsApp at your initiative",
      "Retention period",
      "Your rights of access, rectification and objection",
      "CNDP formalities",
      "Data hosting location",
      "Contact details for exercising your rights",
    ],
  },
};

const ar: Dictionary = {
  meta: {
    title: "Palmera Cars — كراء السيارات في المغرب",
    description:
      "كراء سيارات فاخرة في المغرب: مراكش، الدار البيضاء، طنجة وسلا. طلب حجز سريع عبر واتساب.",
  },
  nav: {
    home: "الرئيسية",
    fleet: "الأسطول",
    conditions: "الشروط",
    contact: "اتصل بنا",
    book: "احجز الآن",
    language: "اللغة",
    menu: "القائمة",
  },
  hero: {
    eyebrow: "فخامة · راحة · هيبة",
    citiesLine: "مراكش · الدار البيضاء · طنجة · سلا",
    title: "قد المغرب على طريقتك",
    titleLine1: "قد المغرب",
    titleLine2: "على طريقتك",
    subtitle: "أسطول مُنتقى بعناية، وتأكيد كل حجز شخصياً عبر واتساب.",
    photoCredit: "صورة توضيحية · رخصة Pexels",
    imageAlt:
      "سيارة دفع رباعي فاخرة سوداء مصوّرة عند الغروب على طريق غابوي، مع ضوء ذهبي عبر أشجار الصنوبر",
    search: {
      title: "بحثك",
      city: "المدينة",
      from: "الاستلام",
      to: "التسليم",
      category: "الفئة",
      submit: "عرض الأسطول",
      anyCategory: "كل الفئات",
    },
  },
  cities: {
    marrakech: "مراكش",
    casablanca: "الدار البيضاء",
    tanger: "طنجة",
    sale: "سلا",
  },
  categories: {
    eyebrow: "أسطول بالميرا",
    title: "فئاتنا",
    subtitle: "سبعة عوالم، ومعيار واحد: العناية بالتفاصيل.",
    items: {
      economy: "اقتصادية",
      sedan: "سيدان",
      suv: "دفع رباعي",
      premium: "الممتازة",
      luxury: "الفاخرة",
      sport: "الرياضية",
      "seven-seats": "7 مقاعد",
    },
  },
  how: {
    eyebrow: "حجزك في ثلاث خطوات",
    title: "كيف يعمل؟",
    ctaTitle: "لديك سؤال؟ فريقنا يجيبك شخصياً على واتساب.",
    steps: [
      {
        title: "اختر سيارتك",
        text: "تصفح الأسطول حسب الفئة، ثم أرسل طلبك في ثوانٍ.",
      },
      {
        title: "أرسل طلبك",
        text: "يصل ملخصك مباشرة إلى واتساب. الطلب ليس حجزاً مؤكداً بعد.",
      },
      {
        title: "نؤكد لك",
        text: "تؤكد الوكالة التوفر وتفاصيل التسليم شخصياً.",
      },
    ],
  },
  footer: {
    tagline: "فخامة · راحة · هيبة",
    citiesLine: "مراكش | الدار البيضاء | طنجة | سلا — المغرب",
    navTitle: "التنقل",
    contactTitle: "اتصل بنا",
    whatsapp: "واتساب",
    instagram: "إنستغرام",
    conditions: "شروط الكراء",
    privacy: "الخصوصية",
    illustrativeNote: "الصور غير المقدَّمة من الوكالة موسومة بـ«صورة توضيحية».",
    rights: "جميع الحقوق محفوظة.",
    byLine: "Palmera Cars",
  },
  whatsappFab: {
    label: "تحدث عبر واتساب",
    greeting: "مرحباً Palmera Cars، أود كراء سيارة.",
  },
  fleetStub: {
    title: "الأسطول قادم قريباً",
    body: "سيُنشر الكتالوج الكامل — 24 طرازاً مع الصور والفلاتر والمقارنة — في الخطوة التالية. معايير بحثك محفوظة أدناه.",
    emptyParams: "لم يتم اختيار أي معيار بعد.",
  },
  conditions: {
    title: "شروط الكراء",
    intro:
      "العناصر التالية قيد التحقق من الوكالة وستُنشر فور تأكيدها رسمياً. لا يُفترض أي شرط.",
    tbc: "قيد التأكيد",
    items: [
      "الحد الأدنى لسن السائق",
      "رخصة السياقة المطلوبة (النوع، سنوات الأقدمية، الرخص الأجنبية)",
      "الوديعة: المبلغ وطريقة الدفع",
      "التأمين: التغطية والمبلغ المقتطع",
      "المسافة المقطوعة: الكيلومترات المشمولة وثمن الكيلومتر الإضافي",
      "الوقود: سياسة الإرجاع",
      "الإلغاء: الآجال والرسوم المحتملة",
      "التأخر في الإرجاع: مهلة السماح والرسوم المحتملة",
    ],
  },
  privacy: {
    title: "سياسة الخصوصية",
    intro:
      "تعالج Palmera Cars بياناتكم وفقاً للقانون المغربي 09-08 المتعلق بحماية الأشخاص الذاتيين إزاء معالجة المعطيات ذات الطابع الشخصي. العناصر الموسومة بـ«قيد التأكيد» قيد التحقق.",
    tbc: "قيد التأكيد",
    items: [
      "هوية مسؤول المعالجة",
      "البيانات المجمعة: الاسم والهاتف والبريد الإلكتروني ورقم الرحلة اختيارياً وتفاصيل الطلب — دون وثائق هوية ودون دفع إلكتروني",
      "الأغراض: معالجة طلبكم والتواصل معكم، لا سيما عبر واتساب بمبادرتكم",
      "مدة الاحتفاظ",
      "حقوقكم في الاطلاع والتصحيح والاعتراض",
      "إجراءات اللجنة الوطنية (CNDP)",
      "مكان استضافة البيانات",
      "بيانات الاتصال لممارسة حقوقكم",
    ],
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en, ar };
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
