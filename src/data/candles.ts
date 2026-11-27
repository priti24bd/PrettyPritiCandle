export type CandleCategory = 'Jar' | 'Flower' | 'Fruit' | 'Character';
export type DevelopmentStatus = 'Testing now' | 'Planned';
export type CurrencyDisplay = 'both' | 'bdt' | 'usd';

export interface CandleProduct {
  id: string;
  name: string;
  category: CandleCategory;
  categoryLabel: string;
  status: DevelopmentStatus;
  priceBdt: number;
  priceUsd: number;
  shortDescription: string;
  fullDescription: string;
  scentNotes: string;
  waxType: string;
  burnEstimate: string;
  idealFor: string;
}

export const BRAND_CONTACT = {
  brandName: 'Pretty Priti',
  fullName: 'Pretty Priti Candles',
  whatsappDisplay: '01701396760',
  whatsappIntl: '+880 1701-396760',
  whatsappCopyValue: '+8801701396760',
  whatsappBaseUrl: 'https://wa.me/8801701396760',
  email: 'pretty.priti.candle@gmail.com',
  origin: 'Bangladesh',
  bengaliTagline: 'ঘরে তৈরি সুন্দর মোমবাতি, বাংলাদেশ থেকে।',
} as const;

export const CANDLE_CATALOG: CandleProduct[] = [
  {
    id: 'lavender-calm',
    name: 'Lavender Calm',
    category: 'Jar',
    categoryLabel: 'Jar Candle',
    status: 'Testing now',
    priceBdt: 850,
    priceUsd: 8.0,
    shortDescription: 'Soy wax jar candle with calming lavender scent.',
    fullDescription:
      'Our flagship hand-poured soy wax jar candle currently in studio burn testing. Formulated for an even wax pool and a tranquil herbal lavender aroma suited to evening wind-downs.',
    scentNotes: 'French Lavender · Soft Chamomile · Clean Cotton',
    waxType: '100% Natural Soy Wax',
    burnEstimate: '32–36 hours',
    idealFor: 'Bedside tables, quiet evenings, housewarming gifts',
  },
  {
    id: 'rose-blush',
    name: 'Rose Blush',
    category: 'Jar',
    categoryLabel: 'Jar Candle',
    status: 'Planned',
    priceBdt: 900,
    priceUsd: 8.5,
    shortDescription: 'A soft rose jar candle crafted for gifting.',
    fullDescription:
      'A gentle botanical rose blend housed in a minimalist tinted vessel with our signature woven-paper Pretty Priti label. Designed for celebrations, festive hampers, and thoughtful keepsakes.',
    scentNotes: 'Damask Rose · White Peony · Warm Musk',
    waxType: '100% Natural Soy Wax',
    burnEstimate: '32–36 hours',
    idealFor: 'Gifting, anniversary tables, vanity accents',
  },
  {
    id: 'pink-bloom',
    name: 'Pink Bloom',
    category: 'Flower',
    categoryLabel: 'Flower Candle',
    status: 'Planned',
    priceBdt: 650,
    priceUsd: 6.0,
    shortDescription: 'An open blossom candle for tables and gifts.',
    fullDescription:
      'A sculpted multi-petal flower candle with layered blush gradients and a golden pollen heart. Designed to anchor dining centrepieces or arrive nestled inside bespoke gift boxes.',
    scentNotes: 'Pink Blossom · Sweet Nectar · Cedar Mist',
    waxType: 'Botanical Soy-Beeswax Pillar Blend',
    burnEstimate: '12–16 hours',
    idealFor: 'Centrepieces, wedding favours, gift hampers',
  },
  {
    id: 'lilac-lotus',
    name: 'Lilac Lotus',
    category: 'Flower',
    categoryLabel: 'Flower Candle',
    status: 'Planned',
    priceBdt: 650,
    priceUsd: 6.0,
    shortDescription: 'A sculpted lotus silhouette in gentle lilac.',
    fullDescription:
      'Inspired by serene water lilies, Lilac Lotus pairs delicate pastel petals with a warm luminous centre. Crafted to hold crisp petal detail before and during a slow tabletop burn.',
    scentNotes: 'Water Lotus · Violet Leaf · Soft Amber',
    waxType: 'Botanical Soy-Beeswax Pillar Blend',
    burnEstimate: '12–16 hours',
    idealFor: 'Meditation corners, festive décor, serene gifts',
  },
  {
    id: 'sunny-mango',
    name: 'Sunny Mango',
    category: 'Fruit',
    categoryLabel: 'Fruit Candle',
    status: 'Planned',
    priceBdt: 600,
    priceUsd: 5.5,
    shortDescription: 'A bright mango sculpture celebrating summer.',
    fullDescription:
      'Paying tribute to Bangladeshi summer orchards, Sunny Mango captures the warm golden-amber curve of ripe mango complete with a hand-tinted leaf detail.',
    scentNotes: 'Ripe Mango · Sweet Citrus · Green Leaf',
    waxType: 'Sculptural Soy-Beeswax Blend',
    burnEstimate: '14–18 hours',
    idealFor: 'Kitchen counters, summer gatherings, playful gifts',
  },
  {
    id: 'orange-glow',
    name: 'Orange Glow',
    category: 'Fruit',
    categoryLabel: 'Fruit Candle',
    status: 'Planned',
    priceBdt: 600,
    priceUsd: 5.5,
    shortDescription: 'A cheerful textured mandarin-orange orb.',
    fullDescription:
      'Finely stippled peel texture and a fresh citrus silhouette bring instant warmth to side tables and sunrooms. Poured with natural mineral pigments in warm tangerine hues.',
    scentNotes: 'Sweet Mandarin · Orange Blossom · Zest',
    waxType: 'Sculptural Soy-Beeswax Blend',
    burnEstimate: '14–18 hours',
    idealFor: 'Breakfast nooks, sunny gifts, seasonal hampers',
  },
  {
    id: 'little-boy',
    name: 'Little Boy',
    category: 'Character',
    categoryLabel: 'Character Candle',
    status: 'Planned',
    priceBdt: 750,
    priceUsd: 7.0,
    shortDescription: 'Our original boy character design for display.',
    fullDescription:
      'An original Pretty Priti sculpted character piece dressed in soft sky-blue tones. Designed primarily as a keepsake shelf ornament or celebratory milestone gift.',
    scentNotes: 'Mild Vanilla · Warm Milk · Light Powder',
    waxType: 'Sculptural Soy-Beeswax Blend',
    burnEstimate: '10–14 hours',
    idealFor: 'Nursery shelves, birthday keepsakes, gift sets',
  },
  {
    id: 'little-girl',
    name: 'Little Girl',
    category: 'Character',
    categoryLabel: 'Character Candle',
    status: 'Planned',
    priceBdt: 750,
    priceUsd: 7.0,
    shortDescription: 'Our original girl character design for display.',
    fullDescription:
      'Paired with Little Boy, this original sculpted keepsake features soft rose tones and gentle handcrafted details—made to brighten bookshelves and special gift boxes.',
    scentNotes: 'Mild Vanilla · Rosewater · Soft Honey',
    waxType: 'Sculptural Soy-Beeswax Blend',
    burnEstimate: '10–14 hours',
    idealFor: 'Keepsake shelves, celebratory gifts, paired sets',
  },
];

export const STUDIO_PILLARS = [
  {
    index: '01',
    title: 'Natural Soy Blend',
    detail: 'Clean-burning plant wax formulated for steady aroma throw.',
  },
  {
    index: '02',
    title: 'Small-Batch Poured',
    detail: 'Hand-finished in Bangladesh with careful wick and colour testing.',
  },
  {
    index: '03',
    title: 'BDT & USD Pricing',
    detail: 'Transparent local pricing in Taka alongside export rates in USD.',
  },
  {
    index: '04',
    title: 'Export Readiness',
    detail: 'Preparing local release alongside wholesale export inquiries.',
  },
] as const;

export const CARE_STEPS = [
  {
    number: '01',
    title: 'First-burn memory',
    body: 'Allow jar candles to burn for 2 to 3 hours on their very first lighting so the melted wax pool reaches the vessel edge evenly and prevents tunnelling.',
  },
  {
    number: '02',
    title: 'Trim the wick before lighting',
    body: 'Keep the cotton wick trimmed to roughly 5 mm before each use. A tidy wick produces a steady, calm flame with minimal soot.',
  },
  {
    number: '03',
    title: 'Use a heat-safe dish for sculpted pieces',
    body: 'Flower, fruit, and character candles are freestanding wax sculptures. Always place them on a flat ceramic or stone coaster before lighting to catch natural drips.',
  },
] as const;

export function formatBdt(amount: number): string {
  return `৳${amount.toLocaleString('en-US')}`;
}

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function formatCandlePrice(
  priceBdt: number,
  priceUsd: number,
  mode: CurrencyDisplay = 'both'
): string {
  if (mode === 'bdt') return formatBdt(priceBdt);
  if (mode === 'usd') return formatUsd(priceUsd);
  return `${formatBdt(priceBdt)} · ${formatUsd(priceUsd)}`;
}

export function buildWhatsAppLink(message: string): string {
  return `${BRAND_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
