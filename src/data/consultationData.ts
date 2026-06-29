import type { Material, GoldKarat, DesignLevel, DiamondType, StonePlacement, EnamelLevel, EngravingSize, PlatingType, AnodizationType, Timeline, MoldType, Arch, GrillType } from '@/store';

// ============ MATERIALS ============
export interface MaterialInfo {
  id: Material;
  name: string;
  subtitle: string;
  basePrice: number;
  image: string;
  hasDiamonds: boolean;
  hasGemstones: boolean;
  hasAnodization: boolean;
  hasPlating: boolean;
  hasEnamel: boolean;
  hasEngraving: boolean;
  description: string;
  profitMargin: string;
}

export const MATERIALS: MaterialInfo[] = [
  {
    id: 'chrome',
    name: 'Cobalt Chrome',
    subtitle: 'Technical Metal',
    basePrice: 1000,
    image: '/images/CHROME.png',
    hasDiamonds: false,
    hasGemstones: false,
    hasAnodization: false,
    hasPlating: true,
    hasEnamel: true,
    hasEngraving: true,
    description: 'Lightweight, hypoallergenic, extremely durable. Does not rust or tarnish.',
    profitMargin: 'x4.2',
  },
  {
    id: 'titanium',
    name: 'Titanium',
    subtitle: 'Bio-Compatible',
    basePrice: 2000,
    image: '/images/TITANUM.png',
    hasDiamonds: false,
    hasGemstones: false,
    hasAnodization: true,
    hasPlating: true,
    hasEnamel: true,
    hasEngraving: true,
    description: 'Lightest metal available. Medically biocompatible. Anodization gives permanent color.',
    profitMargin: 'x8.4',
  },
  {
    id: 'aluminum',
    name: 'Aluminum',
    subtitle: 'Ultra-Lightweight',
    basePrice: 1600,
    image: '/images/ALUMINUM.png',
    hasDiamonds: false,
    hasGemstones: false,
    hasAnodization: true,
    hasPlating: true,
    hasEnamel: true,
    hasEngraving: true,
    description: 'Ultra-lightweight. Best anodization color range. Precision CNC milled.',
    profitMargin: 'x3.5',
  },
  {
    id: 'silver',
    name: 'Sterling Silver 925',
    subtitle: 'Precious Metal',
    basePrice: 0, // calculated daily
    image: '/images/SILVER.png',
    hasDiamonds: true,
    hasGemstones: true,
    hasAnodization: false,
    hasPlating: true,
    hasEnamel: true,
    hasEngraving: true,
    description: 'Classic precious metal. All stone settings available. Daily price fluctuation.',
    profitMargin: 'x2.8',
  },
  {
    id: 'gold',
    name: 'Gold',
    subtitle: 'Premium Precious',
    basePrice: 0, // calculated daily
    image: '/images/GOLD.png',
    hasDiamonds: true,
    hasGemstones: true,
    hasAnodization: false,
    hasPlating: true,
    hasEnamel: true,
    hasEngraving: true,
    description: 'The ultimate luxury. All karats available. All stone settings. Daily price.',
    profitMargin: 'x2.8',
  },
];

export const GOLD_KARATS: { id: GoldKarat; name: string; purity: string; margin: number; note: string }[] = [
  { id: '10k', name: '10K', purity: '41.7%', margin: 2.5, note: 'Most durable, budget-friendly' },
  { id: '14k', name: '14K', purity: '58.3%', margin: 2.6, note: 'Best balance - most popular' },
  { id: '18k', name: '18K', purity: '75.0%', margin: 2.8, note: 'Industry standard' },
  { id: '21k', name: '21K', purity: '87.5%', margin: 3.0, note: 'Deep yellow - Middle East pref' },
  { id: '22k', name: '22K', purity: '91.7%', margin: 3.2, note: 'Premium, very pure' },
];

// ============ DESIGN COMPLEXITY ============
export interface DesignLevelInfo {
  level: DesignLevel;
  name: string;
  increase: number;
  designerFee: number;
  examples: string;
  image: string;
}

export const DESIGN_LEVELS: DesignLevelInfo[] = [
  { level: 1, name: 'Basic', increase: 0, designerFee: 200, examples: 'Solid classic, plain band', image: '/images/LEVEL 1.png' },
  { level: 2, name: 'Simple', increase: 0.05, designerFee: 210, examples: 'Window cutout, open face', image: '/images/LEVEL 2.png' },
  { level: 3, name: 'Medium', increase: 0.10, designerFee: 220, examples: 'Drip, flame, wave', image: '/images/LEVEL 3.png' },
  { level: 4, name: 'Hard', increase: 0.15, designerFee: 230, examples: 'Flower, rose, skull', image: '/images/LEVEL 4.png' },
  { level: 5, name: 'Complex', increase: 0.25, designerFee: 250, examples: 'Snake, scorpion, dragon', image: '/images/LEVEL 5.png' },
  { level: 6, name: 'Master', increase: 0.40, designerFee: 280, examples: 'Mermaid, full sculpt, portrait', image: '/images/LEVEL 6.png' },
];

// ============ TEETH & ARCH ============
export const ARCH_OPTIONS = [
  { id: 'top' as Arch, name: 'Top', description: 'Upper teeth' },
  { id: 'bottom' as Arch, name: 'Bottom', description: 'Lower teeth' },
  { id: 'full' as Arch, name: 'Full Set', description: 'Top + Bottom' },
];

export const GRILL_TYPES = [
  { id: 'removable' as GrillType, name: 'Removable', description: 'Clip-on, default', modifier: 0 },
  { id: 'permanent' as GrillType, name: 'Permanent', description: 'Bonded by dentist', modifier: 0.20 },
  { id: 'open_face' as GrillType, name: 'Open Face', description: 'Window cutout (L2+)', modifier: 0 },
  { id: 'half_cap' as GrillType, name: 'Half Cap', description: 'Partial coverage', modifier: 0.10 },
];

// ============ DIAMONDS ============
export interface DiamondTypeInfo {
  id: DiamondType;
  name: string;
  description: string;
  image: string;
  costPerStone: number;
  passesTester: boolean;
  bestFor: string;
}

export const DIAMOND_TYPES: DiamondTypeInfo[] = [
  {
    id: 'cz',
    name: 'Cubic Zirconia (CZ)',
    description: 'Man-made zirconium oxide. AAAAA grade. High sparkle with rainbow fire.',
    image: '/images/CZ_ICED.png',
    costPerStone: 0.50,
    passesTester: false,
    bestFor: 'Budget clients, maximum iced look',
  },
  {
    id: 'moissanite',
    name: 'Moissanite',
    description: 'Lab-grown silicon carbide. VVS1/D grade. GRA Certified. More fire than diamond.',
    image: '/images/MOISSANITE.png',
    costPerStone: 125,
    passesTester: true,
    bestFor: 'Tester-pass guarantee, premium look',
  },
  {
    id: 'natural',
    name: 'Natural Diamond',
    description: 'Earth-mined pure carbon. Hardest natural material. Gold standard brilliance.',
    image: '/images/NATURAL_DIAMOND.png',
    costPerStone: 0, // market price
    passesTester: true,
    bestFor: 'VIP clients, investment pieces',
  },
  {
    id: 'lab_grown',
    name: 'Lab-Grown Diamond',
    description: 'Chemically identical to natural. 60-80% less cost. Must disclose to client.',
    image: '/images/NATURAL_DIAMOND.png',
    costPerStone: 0, // market price
    passesTester: true,
    bestFor: 'Real diamond with lower budget',
  },
];

export const STONE_PLACEMENTS = [
  { id: 'none' as StonePlacement, name: 'No Stones', flatPrice: 0 },
  { id: 'accent' as StonePlacement, name: 'Accent Stones', flatPrice: 0 },
  { id: 'pave' as StonePlacement, name: 'Standard Pave', flatPrice: 1000 },
  { id: 'micro_pave' as StonePlacement, name: 'Micro-Pave', flatPrice: 1200 },
  { id: 'channel' as StonePlacement, name: 'Channel Set', flatPrice: 1500 },
  { id: 'invisible' as StonePlacement, name: 'Invisible Set', flatPrice: 2500 },
];

export const ACCENT_SETTING_PRICES = [
  { name: 'Flush/Gypsy', price: 150 },
  { name: '2-Prong', price: 175 },
  { name: '3-Prong', price: 200 },
  { name: '4-Prong', price: 200 },
  { name: '6-Prong', price: 220 },
  { name: 'Bezel (Full)', price: 250 },
  { name: 'Bezel (Half)', price: 225 },
  { name: 'Bar Setting', price: 200 },
];

// ============ ADD-ONS ============
export const ENAMEL_OPTIONS = [
  { id: 'none' as EnamelLevel, name: 'No Enamel', price: 0 },
  { id: 'single' as EnamelLevel, name: 'Single Tone', price: 200, description: '1 color' },
  { id: 'multi' as EnamelLevel, name: 'Multi-Tone', price: 350, description: '2-4 colors' },
  { id: 'master' as EnamelLevel, name: 'Master Color', price: 750, description: '4+ colors' },
];

export const ENGRAVING_OPTIONS = [
  { id: 'none' as EngravingSize, name: 'No Engraving', price: 0 },
  { id: 'small' as EngravingSize, name: 'Small', price: 200, description: 'Logo, number' },
  { id: 'medium' as EngravingSize, name: 'Medium', price: 450, description: 'Full name, drawing' },
  { id: 'large' as EngravingSize, name: 'Large', price: 700, description: 'Full texture, wrap-around' },
];

export const PLATING_OPTIONS = [
  { id: 'none' as PlatingType, name: 'No Plating', price: 0, image: '' },
  { id: 'black_gold' as PlatingType, name: 'Black Gold', price: 400, image: '/images/BLACK GOLD PLATING.png' },
  { id: 'white_gold_premium' as PlatingType, name: 'White Gold Premium', price: 400, image: '/images/WHITE GOLD PLATING.png' },
  { id: 'rose_gold' as PlatingType, name: 'Rose Gold', price: 300, image: '/images/ROSE GOLD PLATING.png' },
  { id: 'white_gold' as PlatingType, name: 'Standard White Gold', price: 300, image: '/images/WHITE GOLD PLATING.png' },
  { id: 'silver_plating' as PlatingType, name: 'Silver Plating', price: 200, image: '/images/SILVER PLATING.png' },
];

export const ANODIZATION_OPTIONS = [
  { id: 'none' as AnodizationType, name: 'No Anodization', price: 0 },
  { id: 'single' as AnodizationType, name: 'Single Color', price: 300, minTeeth: 1 },
  { id: 'dual' as AnodizationType, name: 'Dual Tone', price: 350, minTeeth: 2 },
  { id: 'multi' as AnodizationType, name: 'Multi/Rainbow', price: 450, minTeeth: 3 },
];

export const TIMELINE_OPTIONS = [
  { id: 'standard' as Timeline, name: 'Standard', description: '7-14 business days', modifier: 0 },
  { id: 'rush' as Timeline, name: 'Rush', description: '3-6 business days', modifier: 0.25 },
  { id: 'emergency' as Timeline, name: 'Emergency', description: '1-2 business days', modifier: 0.50 },
];

export const MOLD_OPTIONS = [
  { id: 'in_person' as MoldType, name: 'In-Person', description: 'At studio - FREE', price: 0 },
  { id: 'diy_kit' as MoldType, name: 'DIY Kit', description: 'Shipped to client', price: 150 },
];

// ============ QUANTITY DISCOUNTS ============
export function getQuantityDiscount(teethCount: number): number {
  if (teethCount >= 11) return 0.10;
  if (teethCount >= 7) return 0.08;
  if (teethCount >= 4) return 0.05;
  return 0;
}

// ============ COMPATIBILITY ============
export function canHaveStones(material: Material | null): boolean {
  return material === 'silver' || material === 'gold';
}

export function canHaveAnodization(material: Material | null): boolean {
  return material === 'titanium' || material === 'aluminum';
}

export function canHavePlating(material: Material | null): boolean {
  return material !== null;
}

// ============ CONSULTATION SCRIPT ============
export const CONSULTATION_STAGES = [
  {
    title: 'Arrival & Rapport',
    duration: '2-3 min',
    questions: [
      'Have you had grillz before or is this your first time?',
      "What's the occasion? Everyday wear or something special?",
      'Do you already have something in mind or would you like to explore options?',
    ],
    tip: 'First-time clients need education. Repeat clients need efficiency.',
  },
  {
    title: 'Material Selection',
    duration: '5 min',
    questions: [
      'Do you have any metal allergies?',
      'How often will you wear this - daily, occasional, or special events?',
      'Is there a budget range you have in mind?',
    ],
    tip: 'Show physical samples. The weight of real gold vs chrome sells itself.',
  },
  {
    title: 'Teeth Count & Arch',
    duration: '2 min',
    questions: [
      'Are you looking at top, bottom, or both?',
      'How many teeth - standard 6, bigger with 8, or simple with 2-4?',
    ],
    tip: 'Look at their smile. Prominent canines or wide smile = suggest 8 teeth.',
  },
  {
    title: 'Grill Type',
    duration: '2 min',
    questions: [
      'Solid closed face or open-face window cut?',
      'Removable or permanent bond? (Permanent requires a dentist)',
    ],
    tip: 'Open face requires Level 2 complexity minimum.',
  },
  {
    title: 'Design Complexity',
    duration: '5-10 min',
    questions: [
      'Do you have a design in mind? Any reference images?',
      'Or would you like to browse our portfolio?',
    ],
    tip: 'Most start at L1-L2. Enthusiastic response to L4+ = guide them up.',
  },
  {
    title: 'Stones',
    duration: '5-10 min',
    questions: [
      'Would you like stones - diamonds or colored gemstones?',
      'Fully iced-out look or scattered accent stones?',
    ],
    tip: 'Start with CZ visually. Then show moissanite as premium, natural as VIP.',
  },
  {
    title: 'Add-ons & Finish',
    duration: '5 min',
    questions: [
      'Any color fill with enamel?',
      'Any text or artwork to engrave?',
      'Final finish - plating or natural metal color?',
    ],
    tip: 'Every choice is an upsell opportunity. Offer naturally, not pushily.',
  },
  {
    title: 'Timeline & Close',
    duration: '5 min',
    questions: [
      'When do you need this by?',
      'Does everything look good? Ready to move forward?',
    ],
    tip: 'Build quote line by line. Take 50% deposit. Sign design brief.',
  },
];

export const GOLDEN_RULES = [
  'Never mention price first. Let the client describe their vision completely.',
  'Listen more than you talk. Ask open questions.',
  "Show, don't explain. Always use reference images and samples.",
  'Build from the bottom up: material -> design -> stones -> add-ons.',
  'The upgrade is always available. Every choice is an upsell opportunity.',
  'Never apologize for your prices. State them clearly and confidently.',
  'Gold price changes daily. Quotes valid for today only.',
  'Never promise a delivery date you cannot guarantee.',
  'Get a 50% deposit before any design work begins. No exceptions.',
  'Document everything in writing. Every decision recorded and confirmed.',
];

export const OBJECTION_HANDLING = [
  {
    objection: "It's too expensive",
    response: "Let's look at where we can adjust - technical metal, fewer teeth, or simpler design. Which matters most - material or design?",
  },
  {
    objection: "I've seen it cheaper online",
    response: "What we do is fully custom to your exact teeth impression. You're paying for a one-of-a-kind piece that fits perfectly.",
  },
  {
    objection: "I need to think about it",
    response: "Because gold prices change daily, this quote is only valid for today. I can hold your spot with a small deposit.",
  },
  {
    objection: "Can you give me a discount?",
    response: "Our material costs are fixed. What I can look at is design complexity or add-ons to bring the total down.",
  },
];

// ============ DIAMOND REFERENCE DATA ============
export const DIAMOND_COLOR_SCALE = [
  { grade: 'D', category: 'Colorless', description: 'Absolutely colorless - rarest' },
  { grade: 'E', category: 'Colorless', description: 'Essentially colorless' },
  { grade: 'F', category: 'Colorless', description: 'Colorless - traces detectable by expert only' },
  { grade: 'G', category: 'Near Colorless', description: 'Very slight warmth - undetectable to untrained eye' },
  { grade: 'H', category: 'Near Colorless', description: 'Slight warmth - excellent value' },
  { grade: 'I', category: 'Near Colorless', description: 'Very slight yellow' },
  { grade: 'J', category: 'Near Colorless', description: 'Faint yellow detectable to trained eye' },
  { grade: 'K', category: 'Faint', description: 'Faint yellow - visible to naked eye' },
];

export const DIAMOND_CLARITY_SCALE = [
  { grade: 'FL', name: 'Flawless', description: 'No inclusions at 10x magnification' },
  { grade: 'IF', name: 'Internally Flawless', description: 'No internal inclusions' },
  { grade: 'VVS1', name: 'Very Very Slightly Included 1', description: 'Extremely difficult to see at 10x' },
  { grade: 'VVS2', name: 'Very Very Slightly Included 2', description: 'Extremely difficult at 10x' },
  { grade: 'VS1', name: 'Very Slightly Included 1', description: 'Minor inclusions - difficult at 10x' },
  { grade: 'VS2', name: 'Very Slightly Included 2', description: 'Minor inclusions - somewhat easier at 10x' },
  { grade: 'SI1', name: 'Slightly Included 1', description: 'Noticeable at 10x, usually eye-clean' },
  { grade: 'SI2', name: 'Slightly Included 2', description: 'May be slightly eye-visible' },
];

export const DIAMOND_SHAPES = [
  'Round Brilliant', 'Princess', 'Cushion', 'Oval', 'Radiant', 'Asscher',
  'Emerald', 'Pear', 'Marquise', 'Heart', 'Trillion', 'Baguette',
];

export const GEMSTONE_CATEGORIES = [
  {
    name: 'Precious',
    stones: [
      { name: 'Ruby', color: 'Red', hardness: 9 },
      { name: 'Sapphire (Blue)', color: 'Blue', hardness: 9 },
      { name: 'Sapphire (Pink)', color: 'Pink', hardness: 9 },
      { name: 'Sapphire (Yellow)', color: 'Yellow', hardness: 9 },
      { name: 'Emerald', color: 'Green', hardness: 7.5 },
    ],
  },
  {
    name: 'Semi-Precious',
    stones: [
      { name: 'Amethyst', color: 'Purple', hardness: 7 },
      { name: 'Aquamarine', color: 'Blue', hardness: 7.5 },
      { name: 'Citrine', color: 'Yellow', hardness: 7 },
      { name: 'Garnet', color: 'Red', hardness: 6.5 },
      { name: 'Topaz', color: 'Blue', hardness: 8 },
      { name: 'Tourmaline', color: 'Multi', hardness: 7 },
      { name: 'Opal', color: 'Multi', hardness: 5.5 },
      { name: 'Onyx', color: 'Black', hardness: 7 },
      { name: 'Peridot', color: 'Green', hardness: 6.5 },
      { name: 'Tanzanite', color: 'Blue-Violet', hardness: 6.5 },
    ],
  },
];

export const CLOSING_CHECKLIST = [
  'Full name + phone number',
  'Photo of client teeth (front and side)',
  'Completed design brief signed',
  'Reference images signed off',
  'Mold taken OR kit dispatched',
  'Quoted price confirmed in writing',
  '50% deposit received',
  'Delivery date agreed',
  'Care instructions given',
];

export const CARE_INSTRUCTIONS = [
  'Remove grillz before eating or drinking (except water)',
  'Never sleep in grillz',
  'Clean with soft toothbrush and mild soap - no toothpaste',
  'Store in provided case, away from other metals',
  'Keep away from harsh chemicals (bleach, chlorine)',
  'Soft stones (opal, pearl) need extra care - no heat, no perfume',
  'If enamel cracks or stones loosen - bring back immediately',
  'Plating can wear over time - replating service available',
];
