export const CURRENCY_RATES = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  ILS: { symbol: '₪', rate: 3.65 }
};

export const PRODUCTS = [
  {
    id: 'pleated-wide-trousers',
    name: 'High-Waisted Pleated Wide Trousers',
    category: 'trousers',
    categoryLabel: 'TROUSERS & DENIM',
    priceUSD: 89.90,
    badge: 'BESTSELLER',
    isNew: true,
    image: 'assets/images/trousers-wide-black.jpg',
    description: 'Fluid, full-length wide-leg trousers tailored from structured crepe with deep front pleats, side welt pockets, and a clean concealed hook-and-bar closure.',
    fabric: '68% Recycled Polyester, 28% Viscose, 4% Elastane',
    care: 'Machine wash cold gentle cycle or dry clean',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Obsidian Black', hex: '#181818' },
      { name: 'Warm Ivory', hex: '#EDEAE2' },
      { name: 'Charcoal', hex: '#4B4D50' }
    ]
  },
  {
    id: 'relaxed-linen-trousers',
    name: 'Relaxed European Linen Trousers',
    category: 'trousers',
    categoryLabel: 'TROUSERS & DENIM',
    priceUSD: 79.90,
    badge: 'NEW IN',
    isNew: true,
    image: 'assets/images/trousers-linen-sand.jpg',
    description: 'Breezy straight-wide trousers crafted from washed European flax linen. Designed with an effortless mid-to-high rise and softly draped leg.',
    fabric: '100% European Flax Linen',
    care: 'Machine wash 30°C, steam while slightly damp',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sandstone', hex: '#D6C7B2' },
      { name: 'Chalk White', hex: '#F4F3EF' },
      { name: 'Olive', hex: '#686E58' }
    ]
  },
  {
    id: 'raw-indigo-wide-denim',
    name: 'High-Rise Wide-Leg Indigo Jeans',
    category: 'trousers',
    categoryLabel: 'TROUSERS & DENIM',
    priceUSD: 94.90,
    badge: 'NEW IN',
    isNew: true,
    image: 'assets/images/denim-wide-indigo.jpg',
    description: 'Architectural wide-leg denim in deep rinse-washed indigo. Cut to sit high on the waist with elongated hems and contrast tobacco stitching.',
    fabric: '99% Organic Cotton, 1% Elastane (13 oz Denim)',
    care: 'Wash inside out at 30°C, hang dry',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Raw Indigo', hex: '#233044' },
      { name: 'Vintage Wash', hex: '#6F88A6' },
      { name: 'Washed Black', hex: '#2A2A2C' }
    ]
  },
  {
    id: 'espresso-double-blazer',
    name: 'Tailored Double-Breasted Wool Blazer',
    category: 'outerwear',
    categoryLabel: 'OUTERWEAR',
    priceUSD: 159.00,
    badge: 'EDITORIAL',
    isNew: true,
    image: 'assets/images/blazer-tailored-espresso.jpg',
    description: 'Sharp-shouldered double-breasted blazer in rich espresso wool blend. Features peak lapels, horn-effect buttons, and a smooth satin lining.',
    fabric: '55% Virgin Wool, 45% Viscose · Lining: 100% Cupro',
    care: 'Professional dry clean only',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Espresso', hex: '#433027' },
      { name: 'Camel', hex: '#B9936C' },
      { name: 'Black', hex: '#141414' }
    ]
  },
  {
    id: 'champagne-satin-slip',
    name: 'Bias-Cut Mulberry Silk Slip Dress',
    category: 'dresses',
    categoryLabel: 'DRESSES',
    priceUSD: 129.00,
    badge: 'CAPSULE',
    isNew: false,
    image: 'assets/images/dress-satin-champagne.jpg',
    description: 'Luminous bias-cut midi dress that skims the body with fluid drape. Finished with delicate rouleau straps and a subtle cowl neckline.',
    fabric: '100% Mulberry Silk Satin (19 Momme)',
    care: 'Hand wash cold or dry clean',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Champagne', hex: '#E3D4C0' },
      { name: 'Midnight', hex: '#191B24' },
      { name: 'Burgundy', hex: '#5D232B' }
    ]
  },
  {
    id: 'ribbed-cashmere-knit',
    name: 'Relaxed Ribbed Cashmere Sweater',
    category: 'tops',
    categoryLabel: 'TOPS & KNITS',
    priceUSD: 139.00,
    badge: 'SOFT TOUCH',
    isNew: false,
    image: 'assets/images/knit-cashmere-cream.jpg',
    description: 'Plush crew-neck sweater knitted in a fine vertical rib from Grade-A cashmere. Dropped shoulders and a slightly cropped hem pair effortlessly with high-waisted trousers.',
    fabric: '100% Traceable Grade-A Cashmere',
    care: 'Hand wash cold with wool detergent, dry flat',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Cream', hex: '#F3EFE6' },
      { name: 'Oatmeal', hex: '#CFC5B4' },
      { name: 'Slate', hex: '#5A5E63' }
    ]
  },
  {
    id: 'belted-stone-trench',
    name: 'Belted Gabardine Trench Coat',
    category: 'outerwear',
    categoryLabel: 'OUTERWEAR',
    priceUSD: 189.00,
    badge: 'ICON',
    isNew: true,
    image: 'assets/images/trench-coat-stone.jpg',
    description: 'Timeless storm-flap trench coat in water-repellent organic cotton gabardine. Features Raglan sleeves, adjustable cuff tabs, and a removable waist belt.',
    fabric: '100% Organic Cotton Gabardine',
    care: 'Dry clean only',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Stone', hex: '#C7BAA7' },
      { name: 'Warm Khaki', hex: '#8D816B' }
    ]
  },
  {
    id: 'camel-atelier-suit-trousers',
    name: 'Atelier Wool-Blend Tailored Set',
    category: 'trousers',
    categoryLabel: 'TROUSERS & DENIM',
    priceUSD: 119.00,
    badge: 'NEW IN',
    isNew: true,
    image: 'assets/images/hero-campaign.jpg',
    description: 'Signature ivory tailored trousers from our Autumn/Winter runway lookbook. Crisp pressed center creases create an elongated, sculptural silhouette.',
    fabric: '72% Virgin Wool, 25% Polyamide, 3% Elastane',
    care: 'Dry clean recommended',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory', hex: '#F2EFE9' },
      { name: 'Camel', hex: '#B9936C' }
    ]
  }
];
