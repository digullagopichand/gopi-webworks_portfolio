export type ProjectFilter = 'All Projects' | 'Restaurants' | 'Cafés' | 'Fitness' | 'Other Businesses';

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  filterGroup: Exclude<ProjectFilter, 'All Projects'>;
  statusLabel: 'Demo Project' | 'Design Concept' | 'Coming Soon';
  businessType: string;
  liveDemoUrl?: string;
  screenshot?: string;
  conceptImage?: string;
  shortDescription: string;
  problem: string;
  solution: string;
  designApproach: string;
  features: string[];
  accentColor: string;
  secondaryColor: string;
  surfaceTint: string;
  highlights: string[];
  featured: boolean;
  mobileMockupSummary: {
    brand: string;
    tagline: string;
    cta: string;
    pills: string[];
    theme: 'dark-red' | 'pastel-pink' | 'warm-gold' | 'stone-bronze' | 'dark-amber';
  };
}

export const PROJECT_FILTERS: ProjectFilter[] = [
  'All Projects',
  'Restaurants',
  'Cafés',
  'Fitness',
  'Other Businesses',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ironpulse-fitness-club',
    name: 'IronPulse Fitness Club',
    category: 'Gym & Fitness Website',
    filterGroup: 'Fitness',
    statusLabel: 'Demo Project',
    businessType: 'Local Gym & Strength Training Studio',
    liveDemoUrl: 'https://ironpulse-fitness-club.vercel.app',
    screenshot: '/images/ironpulse-desktop.jpg',
    shortDescription:
      'Modern gym website showcasing programs, plans, facilities, trainers and trial booking.',
    problem:
      'Members struggle to find plans, facilities and trial options across scattered posts.',
    solution:
      'One bold mobile-friendly site for programs, trainers, plans and free trial booking.',
    designApproach:
      'Obsidian dark theme, electric red accents and sharp athletic typography.',
    features: [
      'Fitness-focused dark branding',
      'Strength, cardio & personal training programs',
      'Membership plans overview',
      'Trainer profile spotlight',
      'Gym equipment & facility showcase',
      'Trial booking interface',
      'Reviews showcase section',
      'Mobile-responsive layout',
    ],
    accentColor: '#FF3548',
    secondaryColor: '#1B1D24',
    surfaceTint: 'rgba(255, 53, 72, 0.12)',
    highlights: ['Membership Plans', 'Trial Booking', 'Mobile Ready'],
    featured: true,
    mobileMockupSummary: {
      brand: 'IRONPULSE',
      tagline: 'Transform yourself with strength, muscle & conditioning.',
      cta: 'Book Free Trial',
      pills: ['Strength', 'Cardio', 'Personal Training'],
      theme: 'dark-red',
    },
  },
  {
    id: 'sweet-cravings',
    name: 'Sweet Cravings',
    category: 'Dessert Café Website',
    filterGroup: 'Cafés',
    statusLabel: 'Demo Project',
    businessType: 'Artisan Dessert Café & Bakery',
    liveDemoUrl: 'https://sweet-cravings-eta.vercel.app',
    screenshot: '/images/sweet-cravings-desktop.jpg',
    shortDescription:
      'Visual dessert storefront for waffles, brownies, cakes, milkshakes and gelato.',
    problem:
      'Scattered posts make full dessert menus and ordering hard to browse.',
    solution:
      'Rich dessert cards and an interactive cart built for quick phone browsing.',
    designApproach:
      'Soft pastel pink and cream canvas paired with rich cocoa-brown typography.',
    features: [
      'Luxury dessert café branding',
      'Interactive dessert product menu',
      'High-impact food photography',
      'Add-to-cart shopping bag interface',
      'Category & dessert highlights',
      'Freshly crafted story section',
      'Quick Order Now actions',
      'Mobile-friendly storefront experience',
    ],
    accentColor: '#C47FB2',
    secondaryColor: '#4A2C2A',
    surfaceTint: 'rgba(232, 162, 200, 0.16)',
    highlights: ['Digital Menu', 'Cart Interface', 'Café Aesthetic'],
    featured: true,
    mobileMockupSummary: {
      brand: 'SWEET CRAVINGS',
      tagline: 'Warm Belgian waffles, gelato, molten brownies & cakes.',
      cta: 'Explore Desserts',
      pills: ['Waffles', 'Gelato', 'Brownies'],
      theme: 'pastel-pink',
    },
  },
  {
    id: 'the-spice-courtyard',
    name: 'The Spice Courtyard',
    category: 'Restaurant Website',
    filterGroup: 'Restaurants',
    statusLabel: 'Demo Project',
    businessType: 'Hyderabad-Inspired Family Dining Restaurant',
    liveDemoUrl: 'https://spice-courtyard-demo1.vercel.app/',
    screenshot: '/images/spice-courtyard-desktop.jpg',
    shortDescription:
      'Restaurant concept bringing menus, dining info and customer contact into one place.',
    problem:
      'Families often struggle to find updated menus, hours or table enquiries.',
    solution:
      'Categorized food menu, order tray summary and table reservation in one link.',
    designApproach:
      'Deep warm charcoal with spice gold accents and editorial serif headlines.',
    features: [
      'Digital category-based menu',
      'Warm restaurant visual branding',
      'Food gallery showcase',
      'Live order tray summary concept',
      'Table reservation action',
      'WhatsApp enquiry concept',
      'Restaurant story & dining info',
      'Responsive phone-first layout',
    ],
    accentColor: '#E8B86D',
    secondaryColor: '#19201C',
    surfaceTint: 'rgba(232, 184, 109, 0.14)',
    highlights: ['Category Menu', 'Table Booking', 'Order Summary'],
    featured: true,
    mobileMockupSummary: {
      brand: 'The Spice Courtyard',
      tagline: 'Slow-cooked flavours, fragrant spices & family dining.',
      cta: 'Explore Our Menu',
      pills: ['Starters', 'Main Course', 'Beverages'],
      theme: 'warm-gold',
    },
  },
  {
    id: 'fashion-clothing-concept',
    name: 'Kora Atelier',
    category: 'Clothing & Fashion Store',
    filterGroup: 'Other Businesses',
    statusLabel: 'Design Concept',
    businessType: 'Boutique Apparel & Menswear/Womenswear Store',
    conceptImage: '/images/fashion-concept.jpg',
    shortDescription:
      'Editorial clothing store concept for seasonal collections and WhatsApp enquiries.',
    problem:
      'Older outfits get buried online, causing repeated DMs for sizes and prices.',
    solution:
      'Clean lookbook organized by collection with one-tap WhatsApp enquiry.',
    designApproach:
      'Warm stone, ivory, obsidian black and brushed bronze minimalist palette.',
    features: [
      'Seasonal collection lookbooks',
      'Outfit showcase cards with sizing info',
      'Category & occasion browsing',
      'Direct WhatsApp enquiry per product',
      'Store location & timings section',
      'Mobile-optimized browsing grid',
    ],
    accentColor: '#C6A17B',
    secondaryColor: '#1F1B18',
    surfaceTint: 'rgba(198, 161, 123, 0.14)',
    highlights: ['Lookbook Grid', 'Size Details', 'WhatsApp Enquiry'],
    featured: false,
    mobileMockupSummary: {
      brand: 'KORA ATELIER',
      tagline: 'Curated linen essentials and structured silhouettes.',
      cta: 'View Collection',
      pills: ['New Arrivals', 'Linen Edit', 'Festive'],
      theme: 'stone-bronze',
    },
  },
  {
    id: 'salon-beauty-concept',
    name: 'Aura Studio',
    category: 'Salon & Beauty Studio',
    filterGroup: 'Other Businesses',
    statusLabel: 'Design Concept',
    businessType: 'Modern Hair Salon & Beauty Lounge',
    conceptImage: '/images/salon-concept.jpg',
    shortDescription:
      'Salon concept for hair & beauty menus, clear rate cards and booking requests.',
    problem:
      'Clients keep calling for rate cards and slots while staff are busy.',
    solution:
      'Organized service menu, bridal packages and one-tap WhatsApp booking.',
    designApproach:
      'Warm fluted walnut, soft amber glow and calm minimalist typography.',
    features: [
      'Organized service & rate card',
      'Bridal & grooming package highlights',
      'Studio gallery & stylist profiles',
      'One-tap WhatsApp appointment request',
      'Google Maps studio directions',
      'Mobile-first quick booking bar',
    ],
    accentColor: '#D49A6A',
    secondaryColor: '#1D1815',
    surfaceTint: 'rgba(212, 154, 106, 0.14)',
    highlights: ['Rate Card', 'Appointment Flow', 'Warm Editorial'],
    featured: false,
    mobileMockupSummary: {
      brand: 'AURA STUDIO',
      tagline: 'Precision hair, skincare & bridal beauty experiences.',
      cta: 'Book Appointment',
      pills: ['Hair', 'Skin Care', 'Bridal'],
      theme: 'dark-amber',
    },
  },
];
