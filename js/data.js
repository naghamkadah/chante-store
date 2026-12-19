export const STORE_CONFIG = {
  // Replace with your real WhatsApp number in international format without + (e.g., 972501234567)
  whatsappNumber: '972556839914',
  // Paste your Google Apps Script Web App URL here to log every order automatically to Google Sheets
  googleSheetsWebhookUrl: 'https://script.google.com/macros/s/AKfycbzVw925OMC9rWdsqx86f1Hn05X5T84FRQzSBnmV7-uh9fxwte_EuLXdm3qEKLPL02Rd/exec',
  // Paste your PCI-certified hosted checkout URL (Stripe Payment Link, PayPal.me, Tranzila, or Meshulam/Grow)
  secureCardPaymentUrl: ''
};

export const CURRENCY_RATES = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  ILS: { symbol: '₪', rate: 3.65 }
};

export const PRODUCTS = [
  {
    id: 'pleated-wide-trousers',
    category: 'trousers',
    priceUSD: 89.90,
    isNew: true,
    image: 'assets/images/trousers-wide-black.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    name: {
      en: 'High-Waisted Pleated Wide Trousers',
      ar: 'بنطلون واسع مكسّر بخصر عالٍ',
      he: 'מכנסי פליסה רחבים בגזרה גבוהה'
    },
    categoryLabel: {
      en: 'TROUSERS & DENIM',
      ar: 'بناطيل وجينز',
      he: 'מכנסיים וג׳ינס'
    },
    badge: {
      en: 'BESTSELLER',
      ar: 'الأكثر مبيعاً',
      he: 'הנמכר ביותר'
    },
    description: {
      en: 'Fluid, full-length wide-leg trousers tailored from structured crepe with deep front pleats, side welt pockets, and a clean concealed hook-and-bar closure.',
      ar: 'بنطلون بقصّة واسعة وطول كامل من قماش الكريب الفاخر مع كسرات أمامية أنيقة وجيوب جانبية وإغلاق مخفي.',
      he: 'מכנסיים רחבים באורך מלא מבד קרפ איכותי עם קפלים קדמיים, כיסי צד וסגירה נסתרת נקייה.'
    },
    fabric: {
      en: '68% Recycled Polyester, 28% Viscose, 4% Elastane',
      ar: '68% بوليستر معاد تدويره، 28% فيسكوز، 4% إيلاستين',
      he: '68% פוליאסטר ממוחזר, 28% ויסקוזה, 4% אלסטן'
    },
    care: {
      en: 'Machine wash cold gentle cycle or dry clean',
      ar: 'غسيل لطيف بماء بارد أو تنظيف جاف',
      he: 'כביסה עדינה במים קרים או ניקוי יבש'
    },
    colors: [
      { name: { en: 'Obsidian Black', ar: 'أسود داكن', he: 'שחור אובסידיאן' }, hex: '#181818' },
      { name: { en: 'Warm Ivory', ar: 'عاجي دافئ', he: 'שנהב חם' }, hex: '#EDEAE2' },
      { name: { en: 'Charcoal', ar: 'رمادي فحمي', he: 'אפור פחם' }, hex: '#4B4D50' }
    ]
  },
  {
    id: 'relaxed-linen-trousers',
    category: 'trousers',
    priceUSD: 79.90,
    isNew: true,
    image: 'assets/images/trousers-linen-sand.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    name: {
      en: 'Relaxed European Linen Trousers',
      ar: 'بنطلون كتان أوروبي بقصّة مريحة',
      he: 'מכנסי פשתן אירופאי בגזרה נינוחה'
    },
    categoryLabel: {
      en: 'TROUSERS & DENIM',
      ar: 'بناطيل وجينز',
      he: 'מכנסיים וג׳ינס'
    },
    badge: {
      en: 'NEW IN',
      ar: 'جديد',
      he: 'חדש'
    },
    description: {
      en: 'Breezy straight-wide trousers crafted from washed European flax linen. Designed with an effortless mid-to-high rise and softly draped leg.',
      ar: 'بنطلون كتان أوروبي طبيعي بقصّة مستقيمة واسعة وخصر مرتفع يمنحك راحة وأناقة طوال اليوم.',
      he: 'מכנסיים ישרים-רחבים מפשתן אירופאי שטוף, בגזרה גבוהה ונוחה עם נפילה רכה.'
    },
    fabric: {
      en: '100% European Flax Linen',
      ar: '100% كتان أوروبي طبيعي',
      he: '100% פשתן אירופאי טבעי'
    },
    care: {
      en: 'Machine wash 30°C, steam while slightly damp',
      ar: 'غسيل على 30 درجة مئوية، كي بالبخار',
      he: 'כביסה ב-30 מעלות, גיהוץ באדים'
    },
    colors: [
      { name: { en: 'Sandstone', ar: 'رملي', he: 'אבן חול' }, hex: '#D6C7B2' },
      { name: { en: 'Chalk White', ar: 'أبيض طباشيري', he: 'לבן גיר' }, hex: '#F4F3EF' },
      { name: { en: 'Olive', ar: 'زيتوني', he: 'זית' }, hex: '#686E58' }
    ]
  },
  {
    id: 'raw-indigo-wide-denim',
    category: 'trousers',
    priceUSD: 94.90,
    isNew: true,
    image: 'assets/images/denim-wide-indigo.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    name: {
      en: 'High-Rise Wide-Leg Indigo Jeans',
      ar: 'جينز واسع بخصر عالٍ — نيلي داكن',
      he: 'ג׳ינס רחב בגזרה גבוהה — אינדיגו'
    },
    categoryLabel: {
      en: 'TROUSERS & DENIM',
      ar: 'بناطيل وجينز',
      he: 'מכנסיים וג׳ינס'
    },
    badge: {
      en: 'NEW IN',
      ar: 'جديد',
      he: 'חדש'
    },
    description: {
      en: 'Architectural wide-leg denim in deep rinse-washed indigo. Cut to sit high on the waist with elongated hems and contrast tobacco stitching.',
      ar: 'جينز دينم بقصّة واسعة عصرية ولون نيلي غامق، خصر عالٍ وخياطة متباينة لإطلالة أنيقة.',
      he: 'ג׳ינס רחב בגזרה ארכיטקטונית בצבע אינדיגו עמוק, מותן גבוה ותיפורי ניגוד.'
    },
    fabric: {
      en: '99% Organic Cotton, 1% Elastane (13 oz Denim)',
      ar: '99% قطن عضوي، 1% إيلاستين',
      he: '99% כותנה אורגנית, 1% אלסטן'
    },
    care: {
      en: 'Wash inside out at 30°C, hang dry',
      ar: 'يُغسل مقلوباً على 30 درجة ويُجفف بالهواء',
      he: 'כביסה הפוכה ב-30 מעלות, ייבוש בצל'
    },
    colors: [
      { name: { en: 'Raw Indigo', ar: 'نيلي داكن', he: 'אינדיגו כהה' }, hex: '#233044' },
      { name: { en: 'Vintage Wash', ar: 'أزرق فينتاج', he: 'שטיפת וינטג׳' }, hex: '#6F88A6' },
      { name: { en: 'Washed Black', ar: 'أسود مغسول', he: 'שחור שטוף' }, hex: '#2A2A2C' }
    ]
  },
  {
    id: 'espresso-double-blazer',
    category: 'outerwear',
    priceUSD: 159.00,
    isNew: true,
    image: 'assets/images/blazer-tailored-espresso.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    name: {
      en: 'Tailored Double-Breasted Wool Blazer',
      ar: 'بليزر صوف مزدوج الأزرار — إسبريسو',
      he: 'בלייזר צמר מחויט דו-טורי'
    },
    categoryLabel: {
      en: 'OUTERWEAR',
      ar: 'جاكيتات ومعاطف',
      he: 'מעילים ובלייזרים'
    },
    badge: {
      en: 'EDITORIAL',
      ar: 'مختارات',
      he: 'אדיטוריאל'
    },
    description: {
      en: 'Sharp-shouldered double-breasted blazer in rich espresso wool blend. Features peak lapels, horn-effect buttons, and a smooth satin lining.',
      ar: 'بليزر مفصّل بأكتاف محددة وصفّي أزرار من مزيج الصوف الفاخر بلون الإسبريسو مع بطانة ستان ناعمة.',
      he: 'בלייזר מחויט עם כתפיים מודגשות ושני טורי כפתורים מתערובת צמר עשירה ובטנת סאטן.'
    },
    fabric: {
      en: '55% Virgin Wool, 45% Viscose · Lining: 100% Cupro',
      ar: '55% صوف طبيعي، 45% فيسكوز · بطانة 100% كوبرو',
      he: '55% צמר בתולי, 45% ויסקוזה · בטנה 100% קופרו'
    },
    care: {
      en: 'Professional dry clean only',
      ar: 'تنظيف جاف فقط',
      he: 'ניקוי יבש בלבד'
    },
    colors: [
      { name: { en: 'Espresso', ar: 'بني إسبريسو', he: 'אספרסו' }, hex: '#433027' },
      { name: { en: 'Camel', ar: 'كامل', he: 'קאמל' }, hex: '#B9936C' },
      { name: { en: 'Black', ar: 'أسود', he: 'שחור' }, hex: '#141414' }
    ]
  },
  {
    id: 'champagne-satin-slip',
    category: 'dresses',
    priceUSD: 129.00,
    isNew: false,
    image: 'assets/images/dress-satin-champagne.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    name: {
      en: 'Bias-Cut Mulberry Silk Slip Dress',
      ar: 'فستان ستان حريري بقصّة انسيابية',
      he: 'שמלת סליפ משי סאטן בגזרה אלכסונית'
    },
    categoryLabel: {
      en: 'DRESSES',
      ar: 'فساتين',
      he: 'שמלות'
    },
    badge: {
      en: 'CAPSULE',
      ar: 'كبسولة',
      he: 'קפסולה'
    },
    description: {
      en: 'Luminous bias-cut midi dress that skims the body with fluid drape. Finished with delicate rouleau straps and a subtle cowl neckline.',
      ar: 'فستان ميدي حريري بلمعة ناعمة وقصّة مائلة تنساب على الجسم برقي مع حمالات رفيعة.',
      he: 'שמלת מידי זוהרת בגזרה אלכסונית המחמיאה לגוף עם כתפיות דקות ומחשוף רך.'
    },
    fabric: {
      en: '100% Mulberry Silk Satin (19 Momme)',
      ar: '100% حرير التوت الطبيعي',
      he: '100% משי תות טבעי'
    },
    care: {
      en: 'Hand wash cold or dry clean',
      ar: 'غسيل يدوي بماء بارد أو تنظيف جاف',
      he: 'כביסה ידנית במים קרים או ניקוי יבש'
    },
    colors: [
      { name: { en: 'Champagne', ar: 'شامبين', he: 'שמפניה' }, hex: '#E3D4C0' },
      { name: { en: 'Midnight', ar: 'كحلي ليلي', he: 'כחול חצות' }, hex: '#191B24' },
      { name: { en: 'Burgundy', ar: 'عنابي', he: 'בורדו' }, hex: '#5D232B' }
    ]
  },
  {
    id: 'ribbed-cashmere-knit',
    category: 'tops',
    priceUSD: 139.00,
    isNew: false,
    image: 'assets/images/knit-cashmere-cream.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    name: {
      en: 'Relaxed Ribbed Cashmere Sweater',
      ar: 'كنزة كشمير مضلّعة ناعمة',
      he: 'סוודר קשמיר סרוג בגזרה רפויה'
    },
    categoryLabel: {
      en: 'TOPS & KNITS',
      ar: 'بلايز وكنزات',
      he: 'חולצות וסריגים'
    },
    badge: {
      en: 'SOFT TOUCH',
      ar: 'ملمس ناعم',
      he: 'מגע רך'
    },
    description: {
      en: 'Plush crew-neck sweater knitted in a fine vertical rib from Grade-A cashmere. Dropped shoulders and a slightly cropped hem pair effortlessly with high-waisted trousers.',
      ar: 'كنزة دافئة محاكة من الكشمير الفاخر بنقشة مضلعة وأكتاف منسدلة، مثالية مع البناطيل عالية الخصر.',
      he: 'סוודר רך ונעים סרוג מקשמיר איכותי עם כתפיים נשפכות, מושלם עם מכנסיים בגזרה גבוהה.'
    },
    fabric: {
      en: '100% Traceable Grade-A Cashmere',
      ar: '100% كشمير طبيعي فاخر',
      he: '100% קשמיר טבעי איכותי'
    },
    care: {
      en: 'Hand wash cold with wool detergent, dry flat',
      ar: 'غسيل يدوي بماء بارد وتجفيف مسطّح',
      he: 'כביסה ידנית במים קרים וייבוש בשכיבה'
    },
    colors: [
      { name: { en: 'Cream', ar: 'كريمي', he: 'שמנת' }, hex: '#F3EFE6' },
      { name: { en: 'Oatmeal', ar: 'شوفان', he: 'שיבולת שועל' }, hex: '#CFC5B4' },
      { name: { en: 'Slate', ar: 'رمادي أردوازي', he: 'אפור צפחה' }, hex: '#5A5E63' }
    ]
  },
  {
    id: 'belted-stone-trench',
    category: 'outerwear',
    priceUSD: 189.00,
    isNew: true,
    image: 'assets/images/trench-coat-stone.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    name: {
      en: 'Belted Gabardine Trench Coat',
      ar: 'معطف ترنش كلاسيكي بحزام',
      he: 'מעיל טרנץ׳ גברדין עם חגורה'
    },
    categoryLabel: {
      en: 'OUTERWEAR',
      ar: 'جاكيتات ومعاطف',
      he: 'מעילים ובלייזרים'
    },
    badge: {
      en: 'ICON',
      ar: 'أيقونة',
      he: 'אייקון'
    },
    description: {
      en: 'Timeless storm-flap trench coat in water-repellent organic cotton gabardine. Features Raglan sleeves, adjustable cuff tabs, and a removable waist belt.',
      ar: 'معطف ترنش خالد من القطن العضوي المقاوم للماء مع حزام خصر قابل للإزالة وتفاصيل كلاسيكية.',
      he: 'מעיל טרנץ׳ על-זמני מכותנה אורגנית דוחה מים עם חגורת מותן נשלפת ופרטים קלאסיים.'
    },
    fabric: {
      en: '100% Organic Cotton Gabardine',
      ar: '100% قطن عضوي غاباردين',
      he: '100% כותנה אורגנית גברדין'
    },
    care: {
      en: 'Dry clean only',
      ar: 'تنظيف جاف فقط',
      he: 'ניקוי יבש בלבד'
    },
    colors: [
      { name: { en: 'Stone', ar: 'حجري', he: 'אבן' }, hex: '#C7BAA7' },
      { name: { en: 'Warm Khaki', ar: 'كاكي دافئ', he: 'חאקי חם' }, hex: '#8D816B' }
    ]
  },
  {
    id: 'camel-atelier-suit-trousers',
    category: 'trousers',
    priceUSD: 119.00,
    isNew: true,
    image: 'assets/images/hero-campaign.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    name: {
      en: 'Atelier Wool-Blend Tailored Set',
      ar: 'بنطلون أتيليه مفصّل بمزيج الصوف',
      he: 'מכנסי אטלייה מחויטים מתערובת צמר'
    },
    categoryLabel: {
      en: 'TROUSERS & DENIM',
      ar: 'بناطيل وجينز',
      he: 'מכנסיים וג׳ינס'
    },
    badge: {
      en: 'NEW IN',
      ar: 'جديد',
      he: 'חדש'
    },
    description: {
      en: 'Signature ivory tailored trousers from our Autumn/Winter runway lookbook. Crisp pressed center creases create an elongated, sculptural silhouette.',
      ar: 'بنطلون مفصّل باللون العاجي من مجموعة خريف وشتاء، مع كسرة وسطية تمنح القامة طولاً وأناقة.',
      he: 'מכנסיים מחויטים בגוון שנהב מקולקציית סתיו/חורף, עם קו גיהוץ מרכזי מאריך ומחמיא.'
    },
    fabric: {
      en: '72% Virgin Wool, 25% Polyamide, 3% Elastane',
      ar: '72% صوف طبيعي، 25% بولياميد، 3% إيلاستين',
      he: '72% צמר בתולי, 25% פוליאמיד, 3% אלסטן'
    },
    care: {
      en: 'Dry clean recommended',
      ar: 'يُفضل التنظيف الجاف',
      he: 'מומלץ ניקוי יבש'
    },
    colors: [
      { name: { en: 'Ivory', ar: 'عاجي', he: 'שנהב' }, hex: '#F2EFE9' },
      { name: { en: 'Camel', ar: 'كامل', he: 'קאמל' }, hex: '#B9936C' }
    ]
  }
];
