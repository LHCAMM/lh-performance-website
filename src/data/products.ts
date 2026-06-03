export type ProductCategory = 'apparel' | 'gear' | 'digital' | 'training';

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  tagline: string;
  description: string;
  customization: string[];
  /** Visual key used by the mockup component to render a stylized SVG illustration */
  mockup:
    | 'tee'
    | 'shorts'
    | 'hoodie'
    | 'hat'
    | 'straps'
    | 'wraps'
    | 'bands'
    | 'shaker'
    | 'towel'
    | 'bag'
    | 'slides'
    | 'guide'
    | 'plan'
    | 'baseball'
    | 'program';
}

export const products: Product[] = [
  {
    slug: 'training-tee',
    name: 'LH Performance Training Tee',
    shortName: 'Training Tee',
    category: 'apparel',
    tagline: 'Everyday training shirt for the gym, field, and team rotation.',
    description:
      'A clean everyday training tee built for gym sessions, team wear, and LH Performance branded packages. Quote-based pricing scales with quantity, size run, and print or embroidery requests.',
    customization: ['Size run (XS–3XL)', 'Color (black / white / heather)', 'LH logo placement', 'Custom team print or names'],
    mockup: 'tee',
  },
  {
    slug: 'performance-shorts',
    name: 'LH Performance Performance Shorts',
    shortName: 'Performance Shorts',
    category: 'apparel',
    tagline: 'Lightweight, mobile, built for lifting and field work.',
    description:
      'Performance-cut training shorts designed for athletes who want simple, durable gear that fits the training environment. Custom invoice built around quantity and team needs.',
    customization: ['Inseam length', 'Color match to team', 'Pocket / no-pocket option', 'Bulk team pricing'],
    mockup: 'shorts',
  },
  {
    slug: 'premium-hoodie',
    name: 'LH Performance Premium Hoodie',
    shortName: 'Premium Hoodie',
    category: 'apparel',
    tagline: 'Heavyweight feel. Off-season uniform.',
    description:
      'Premium-weight hoodie for off-season training, travel days, and team apparel drops. Quote-based — pricing varies with quantity, fabric weight, and decoration.',
    customization: ['Fabric weight', 'Print or embroidery', 'Team name / number', 'Custom color matching'],
    mockup: 'hoodie',
  },
  {
    slug: 'logo-hat',
    name: 'LH Performance Logo Hat / Beanie',
    shortName: 'Logo Hat / Beanie',
    category: 'apparel',
    tagline: 'Clean headwear. Embroidered LH mark.',
    description:
      'Structured caps and ribbed beanies finished with an embroidered LH Performance mark. Built for athletes who want simple, durable gear that fits the training environment.',
    customization: ['Cap or beanie', 'Snapback / flexfit', 'Thread color', 'Bulk team order'],
    mockup: 'hat',
  },
  {
    slug: 'lifting-straps',
    name: 'LH Performance Lifting Straps',
    shortName: 'Lifting Straps',
    category: 'gear',
    tagline: 'Heavy-day grip support.',
    description:
      'Reinforced cotton lifting straps designed for deadlifts, rows, and grip-limited pulling. Quote-based pricing for individual orders, gyms, and team packages.',
    customization: ['Length', 'Color', 'Logo print', 'Quantity / team pricing'],
    mockup: 'straps',
  },
  {
    slug: 'wrist-wraps',
    name: 'LH Performance Wrist Wraps',
    shortName: 'Wrist Wraps',
    category: 'gear',
    tagline: 'Lockdown wrist support for pressing.',
    description:
      'Stiff, supportive wrist wraps built for benching, overhead work, and heavy training days. Custom invoice options for athletes, gyms, and teams.',
    customization: ['Length (18" / 24")', 'Stiffness', 'Color', 'Bulk order'],
    mockup: 'wraps',
  },
  {
    slug: 'mobility-band-set',
    name: 'LH Performance Mobility Band Set',
    shortName: 'Mobility Band Set',
    category: 'gear',
    tagline: 'Warm-ups, activation, accessory work.',
    description:
      'Resistance band set engineered for warm-ups, glute / shoulder activation, and accessory training. Built around your athlete, team, or training goals.',
    customization: ['Resistance levels', 'Set count', 'Travel pouch', 'Team / facility orders'],
    mockup: 'bands',
  },
  {
    slug: 'shaker-bottle',
    name: 'LH Performance Shaker Bottle',
    shortName: 'Shaker Bottle',
    category: 'gear',
    tagline: 'Branded recovery shaker.',
    description:
      'Branded performance shaker for protein, intra-workout, and hydration. Quote-based pricing scales with quantity and customization.',
    customization: ['Color', 'Print style', 'Quantity / team pricing', 'Logo placement'],
    mockup: 'shaker',
  },
  {
    slug: 'training-towel',
    name: 'LH Performance Training Towel',
    shortName: 'Training Towel',
    category: 'gear',
    tagline: 'Gym bag essential.',
    description:
      'Durable gym towel with a clean embroidered LH mark. A quote-based gear option customized around size, quantity, and color.',
    customization: ['Size', 'Color', 'Embroidery placement', 'Bulk order'],
    mockup: 'towel',
  },
  {
    slug: 'gym-bag',
    name: 'LH Performance Gym Bag',
    shortName: 'Gym Bag',
    category: 'gear',
    tagline: 'Drawstring / duffel options.',
    description:
      'Drawstring and duffel options for gym, field, and travel days. Built for athletes who want simple, durable gear that fits the training environment.',
    customization: ['Drawstring or duffel', 'Color', 'Logo placement', 'Team / facility order'],
    mockup: 'bag',
  },
  {
    slug: 'recovery-slides',
    name: 'LH Performance Recovery Slides',
    shortName: 'Recovery Slides',
    category: 'gear',
    tagline: 'Post-training recovery footwear.',
    description:
      'Cushioned slides for post-training recovery, locker rooms, and travel. Custom pricing based on quantity, size run, and team package details.',
    customization: ['Size run', 'Color', 'Strap embroidery', 'Team order'],
    mockup: 'slides',
  },
  {
    slug: 'training-guide',
    name: 'LH Performance Training Guide',
    shortName: 'Training Guide',
    category: 'digital',
    tagline: 'Digital training guide PDF.',
    description:
      'A structured digital training guide covering programming principles, warm-ups, lifting blocks, and recovery. Invoice built around scope and athlete level.',
    customization: ['Athlete level', 'Sport focus', 'Add-on mobility block', 'Bundle with plan'],
    mockup: 'guide',
  },
  {
    slug: 'custom-performance-plan',
    name: 'Custom Performance Plan',
    shortName: 'Custom Performance Plan',
    category: 'digital',
    tagline: 'Custom training + nutrition PDF.',
    description:
      'A custom training and nutrition PDF built around your sport, training history, schedule, and goals. Quote-based — pricing scales with plan length and detail.',
    customization: ['Plan length (4 / 8 / 12 wk)', 'Training + nutrition combo', 'Sport-specific focus', 'Check-in cadence'],
    mockup: 'plan',
  },
  {
    slug: 'baseball-performance-session',
    name: 'Baseball Performance Session',
    shortName: 'Baseball Session',
    category: 'training',
    tagline: 'In-person baseball performance lesson.',
    description:
      'One-on-one or small group baseball performance session focused on hitting, throwing, and athletic development. Quote-based pricing around session count and athlete focus.',
    customization: ['Single / package', 'Athlete focus area', 'Group size', 'Schedule preference'],
    mockup: 'baseball',
  },
  {
    slug: '4-week-athlete-program',
    name: '4-Week Athlete Performance Program',
    shortName: '4-Week Athlete Program',
    category: 'training',
    tagline: 'Structured 4-week development block.',
    description:
      'A four-week structured performance block for athletes building strength, speed, and on-field readiness. Custom invoice built around athlete level and sport.',
    customization: ['Sport-specific focus', 'In-person or remote', 'Add-on nutrition plan', 'Athlete level'],
    mockup: 'program',
  },
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
