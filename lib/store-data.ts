export type ProductCategory = 'Protein Bars' | 'Best Sellers' | 'Low Sugar' | 'Variety Packs';

export type ProductImageKey =
  | 'heroBar'
  | 'stackedBars'
  | 'chocoAlmond'
  | 'birthdayCake'
  | 'glazedDoughnut'
  | 'crunchHands';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  shortTitle: string;
  price: number;
  barCount: number;
  proteinGrams: number;
  sugarGrams: number;
  calories: number;
  fiberGrams: number;
  accentBg: string;
  accentGradient: string;
  badgeText?: string;
  categories: ProductCategory[];
  description: string;
  ingredients: string;
  imageKey: ProductImageKey;
  featuredInPopular?: boolean;
}

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  zip: string;
  address: string;
  hours: string;
  phone: string;
  stockStatus: 'In Stock' | 'Low Stock';
  flavorsAvailable: number;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'chocolate-almond',
    name: 'Chocolate Almond',
    subtitle: 'Chocolate Almond Bliss (12 Bars)',
    shortTitle: 'CHOCOLATE ALMOND',
    price: 40.5,
    barCount: 12,
    proteinGrams: 20,
    sugarGrams: 1,
    calories: 210,
    fiberGrams: 7,
    accentBg: '#A7C927',
    accentGradient: 'from-[#A7C927] to-[#6E8F12]',
    badgeText: 'Trainer Pick',
    categories: ['Protein Bars', 'Best Sellers', 'Low Sugar'],
    description:
      'Roasted California almonds folded into rich organic dark cocoa and 20g of grass-fed whey isolate with only 1g of sugar.',
    ingredients:
      'Grass-Fed Whey Protein Isolate, Milk Protein Isolate, Roasted Almonds, Organic Cocoa, Soluble Tapioca Fiber, Natural Vanilla.',
    imageKey: 'chocoAlmond',
    featuredInPopular: true,
  },
  {
    id: 'birthday-cake',
    name: 'Birthday Cake',
    subtitle: 'Almond Vanilla Cake (12 Bars)',
    shortTitle: 'BIRTHDAY CAKE',
    price: 40.5,
    barCount: 12,
    proteinGrams: 20,
    sugarGrams: 1,
    calories: 220,
    fiberGrams: 8,
    accentBg: '#2596E8',
    accentGradient: 'from-[#35A7FF] to-[#176FB8]',
    badgeText: '#1 Best Seller',
    categories: ['Protein Bars', 'Best Sellers', 'Low Sugar'],
    description:
      'Festive vanilla buttercream glaze topped with crunchy rainbow sprinkles and 20g of clean protein. Tastes like celebration without the sugar crash.',
    ingredients:
      'Grass-Fed Whey Protein Isolate, Almond Butter, White Cocoa Butter Coating, Chicory Root Fiber, Natural Sprinkles, Sea Salt.',
    imageKey: 'birthdayCake',
    featuredInPopular: true,
  },
  {
    id: 'glazed-doughnut',
    name: 'Glazed Doughnut',
    subtitle: 'Maple Glazed Doughnut (12 Bars)',
    shortTitle: 'GLAZED DOUGHNUT',
    price: 40.5,
    barCount: 12,
    proteinGrams: 20,
    sugarGrams: 1,
    calories: 220,
    fiberGrams: 7,
    accentBg: '#7A594B',
    accentGradient: 'from-[#9A7463] to-[#583D32]',
    badgeText: 'Fan Favorite',
    categories: ['Protein Bars', 'Best Sellers', 'Low Sugar'],
    description:
      'Warm bakery-style maple glaze over a soft cinnamon-vanilla core with roasted peanut crunch and zero palm oil.',
    ingredients:
      'Grass-Fed Whey Protein Isolate, Peanut Flour, Natural Maple Extract, Cocoa Butter, Soluble Corn Fiber, Cinnamon.',
    imageKey: 'glazedDoughnut',
    featuredInPopular: true,
  },
  {
    id: 'peanut-butter-lovers',
    name: 'Peanut Butter Lovers',
    subtitle: 'Roasted Peanut Butter Cup (12 Bars)',
    shortTitle: 'PEANUT BUTTER LOVERS',
    price: 40.5,
    barCount: 12,
    proteinGrams: 18,
    sugarGrams: 3,
    calories: 230,
    fiberGrams: 6,
    accentBg: '#FF6B00',
    accentGradient: 'from-[#FF7B1A] to-[#D94E00]',
    badgeText: 'Hero Edition',
    categories: ['Protein Bars', 'Best Sellers'],
    description:
      'Our flagship creamy roasted peanut butter center coated in decadent dark chocolate swirl with 18g–20g clean whey protein.',
    ingredients:
      'Grass-Fed Whey Isolate, Dry Roasted Peanuts, Organic Dark Chocolate, Tapioca Fiber, Sea Salt.',
    imageKey: 'heroBar',
  },
  {
    id: 'cookies-and-creme',
    name: 'Cookies & Creme',
    subtitle: 'Dark Cocoa Cookie Crunch (12 Bars)',
    shortTitle: 'COOKIES & CREME',
    price: 40.5,
    barCount: 12,
    proteinGrams: 20,
    sugarGrams: 1,
    calories: 210,
    fiberGrams: 8,
    accentBg: '#1D74C9',
    accentGradient: 'from-[#2A8CE8] to-[#135396]',
    categories: ['Protein Bars', 'Low Sugar'],
    description:
      'Crunchy dark cocoa cookie pieces layered with smooth sweet cream coating for post-workout recovery.',
    ingredients:
      'Grass-Fed Whey Protein Isolate, Dutch-Process Cocoa Cookie Bits, Milk Protein, Prebiotic Fiber, Natural Cream Flavor.',
    imageKey: 'crunchHands',
  },
  {
    id: 'variety-fuel-pack',
    name: 'All-Star Variety Pack',
    subtitle: '4-Flavor Signature Mix (12 Bars)',
    shortTitle: 'VARIETY FUEL PACK',
    price: 42.0,
    barCount: 12,
    proteinGrams: 20,
    sugarGrams: 1,
    calories: 220,
    fiberGrams: 7,
    accentBg: '#523020',
    accentGradient: 'from-[#6D412C] to-[#3B2014]',
    badgeText: 'Best Value',
    categories: ['Variety Packs', 'Best Sellers'],
    description:
      'Includes 3 bars each of Birthday Cake, Chocolate Almond, Glazed Doughnut, and Peanut Butter Lovers in one box.',
    ingredients:
      'Assorted ONE Protein Bars — Grass-Fed Whey Isolate, Roasted Nuts, Organic Cocoa, Zero Added Cane Sugar.',
    imageKey: 'stackedBars',
  },
];

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: 'nyc-soho',
    name: 'ONE Fuel Flagship — SoHo',
    city: 'New York',
    state: 'NY',
    zip: '10012',
    address: '412 Broadway, New York, NY 10012',
    hours: 'Mon–Sun: 8:00 AM – 8:00 PM',
    phone: '(212) 555-0148',
    stockStatus: 'In Stock',
    flavorsAvailable: 12,
  },
  {
    id: 'la-venice',
    name: 'Whole Nutrition & Fitness — Venice',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90291',
    address: '1320 Abbot Kinney Blvd, Venice, CA 90291',
    hours: 'Mon–Sat: 7:30 AM – 9:00 PM',
    phone: '(310) 555-0192',
    stockStatus: 'In Stock',
    flavorsAvailable: 10,
  },
  {
    id: 'austin-domain',
    name: 'Peak Pantry — The Domain',
    city: 'Austin',
    state: 'TX',
    zip: '78758',
    address: '11410 Century Oaks Terrace, Austin, TX 78758',
    hours: 'Mon–Sun: 9:00 AM – 8:00 PM',
    phone: '(512) 555-0174',
    stockStatus: 'In Stock',
    flavorsAvailable: 9,
  },
  {
    id: 'chicago-river',
    name: 'Metro Athletic Market',
    city: 'Chicago',
    state: 'IL',
    zip: '60654',
    address: '215 W Hubbard St, Chicago, IL 60654',
    hours: 'Mon–Fri: 7:00 AM – 7:00 PM',
    phone: '(312) 555-0161',
    stockStatus: 'Low Stock',
    flavorsAvailable: 6,
  },
  {
    id: 'miami-wynwood',
    name: 'Sol & Surf Nutrition',
    city: 'Miami',
    state: 'FL',
    zip: '33127',
    address: '2540 NW 2nd Ave, Miami, FL 33127',
    hours: 'Mon–Sun: 8:00 AM – 9:00 PM',
    phone: '(305) 555-0133',
    stockStatus: 'In Stock',
    flavorsAvailable: 11,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-protein',
    category: 'Nutrition',
    question: 'Where does the 20g of protein in ONE bars come from?',
    answer:
      'Every bar uses cold-filtered grass-fed whey protein isolate and milk protein isolate for complete amino acid bioavailability without chalky texture.',
  },
  {
    id: 'faq-sugar',
    category: 'Ingredients',
    question: 'How do ONE bars achieve dessert flavor with 1g–3g sugar?',
    answer:
      'We pair organic cocoa, roasted nut butters, and natural prebiotic fibers with minimal natural sweeteners—zero palm oil, zero artificial preservatives, and zero fillers.',
  },
  {
    id: 'faq-gluten',
    category: 'Dietary',
    question: 'Are ONE Protein bars gluten-free?',
    answer:
      'Yes! All flavors in our core lineup—including Birthday Cake, Chocolate Almond, Glazed Doughnut, and Peanut Butter Lovers—are certified gluten-free.',
  },
  {
    id: 'faq-shipping',
    category: 'Orders',
    question: 'How fast is shipping and when is delivery free?',
    answer:
      'Orders ship within 24 business hours via climate-controlled ground transit. Orders over $75 qualify for free express shipping automatically at checkout.',
  },
  {
    id: 'faq-storage',
    category: 'Storage',
    question: 'What is the shelf life and best way to store my bars?',
    answer:
      'Store in a cool, dry pantry away from direct heat. Each box stays fresh for up to 12 months from production.',
  },
];

export const PROTEIN_SPECS = [
  {
    title: '20g Grass-Fed Whey Isolate',
    detail: 'Fast-absorbing complete protein supporting muscle synthesis and lean recovery.',
    metric: '20g / bar',
  },
  {
    title: 'Zero Added Cane Sugar',
    detail: 'Just 1g–3g naturally occurring sugar with zero post-snack energy crashes.',
    metric: '1g–3g sugar',
  },
  {
    title: 'No Fillers & Zero Palm Oil',
    detail: 'Clean cocoa butter and roasted nut oils for authentic dessert mouthfeel.',
    metric: '100% clean fat',
  },
  {
    title: '7g+ Prebiotic Fiber',
    detail: 'Supports smooth digestion and sustained satiety between training sessions.',
    metric: '7g–8g fiber',
  },
];
