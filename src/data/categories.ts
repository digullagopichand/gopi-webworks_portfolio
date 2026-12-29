export interface BusinessCategory {
  id: string;
  name: string;
  shortDesc: string;
  iconName: 'utensils' | 'coffee' | 'dumbbell' | 'shirt' | 'scissors' | 'store' | 'rocket' | 'user';
  accent: string;
}

export const BUSINESS_CATEGORIES: BusinessCategory[] = [
  {
    id: 'restaurants',
    name: 'Restaurants',
    shortDesc: 'Digital menus, food photos and WhatsApp enquiries.',
    iconName: 'utensils',
    accent: '#FF6B4A',
  },
  {
    id: 'cafes',
    name: 'Cafés & Bakeries',
    shortDesc: 'Signature treats, warm visuals and quick ordering.',
    iconName: 'coffee',
    accent: '#E8A2C8',
  },
  {
    id: 'gyms',
    name: 'Gyms & Fitness Studios',
    shortDesc: 'Plans, trainers, facilities and trial bookings.',
    iconName: 'dumbbell',
    accent: '#FF3548',
  },
  {
    id: 'clothing',
    name: 'Clothing Stores',
    shortDesc: 'Collections, lookbooks and direct item enquiries.',
    iconName: 'shirt',
    accent: '#C6A17B',
  },
  {
    id: 'salons',
    name: 'Salons & Beauty Studios',
    shortDesc: 'Rate cards, packages and easy booking requests.',
    iconName: 'scissors',
    accent: '#D49A6A',
  },
  {
    id: 'local-shops',
    name: 'Local Shops',
    shortDesc: 'Catalogs, hours, maps and one-tap calling.',
    iconName: 'store',
    accent: '#61DAFB',
  },
  {
    id: 'startups',
    name: 'Startups',
    shortDesc: 'Clean landing pages that explain your product.',
    iconName: 'rocket',
    accent: '#FF5C5C',
  },
  {
    id: 'personal-brands',
    name: 'Personal Brands',
    shortDesc: 'Sharp portfolios for creators and professionals.',
    iconName: 'user',
    accent: '#A4A7B1',
  },
];

export interface InteractivePreviewTab {
  id: 'restaurant' | 'gym' | 'cafe' | 'clothing' | 'salon';
  label: string;
  domain: string;
  brandName: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaText: string;
  isLiveDemoScreenshot: boolean;
  palette: { hex: string; name: string }[];
  features: string[];
  benefits: string[];
  accentHex: string;
  bgPreview: string;
  textPreview: string;
}

export const INTERACTIVE_PREVIEWS: InteractivePreviewTab[] = [
  {
    id: 'restaurant',
    label: 'Restaurant',
    domain: 'yourrestaurant.in',
    brandName: 'The Spice Courtyard',
    headline: 'Show your menu, food photos and offers in one place.',
    description: 'Easy browsing, clear pricing and instant WhatsApp enquiries.',
    image: '/images/spice-courtyard-desktop.jpg',
    imageAlt: 'The Spice Courtyard restaurant website mockup showing warm gold dining design',
    ctaText: 'Explore Menu',
    isLiveDemoScreenshot: true,
    palette: [
      { hex: '#141B17', name: 'Deep Moss' },
      { hex: '#E8B86D', name: 'Spice Gold' },
      { hex: '#F7F3EB', name: 'Warm Ivory' },
    ],
    features: ['Categorized digital menu', 'Signature dish photography', 'Table enquiry button', 'WhatsApp ordering option'],
    benefits: ['Customers find prices instantly', 'Easy to share link on Google Maps', 'Highlights weekend specials & offers'],
    accentHex: '#E8B86D',
    bgPreview: '#121815',
    textPreview: '#F7F3EB',
  },
  {
    id: 'gym',
    label: 'Gym',
    domain: 'yourfitnessclub.in',
    brandName: 'IronPulse Fitness Club',
    headline: 'Present programs, plans, facilities and trial bookings.',
    description: 'Build confidence before visitors even step inside your gym.',
    image: '/images/ironpulse-desktop.jpg',
    imageAlt: 'IronPulse Fitness Club website mockup showing dark athletic design',
    ctaText: 'Book Free Trial',
    isLiveDemoScreenshot: true,
    palette: [
      { hex: '#0D0E12', name: 'Obsidian' },
      { hex: '#FF3548', name: 'Pulse Red' },
      { hex: '#F5F6F8', name: 'Clean White' },
    ],
    features: ['Training programs grid', 'Membership pricing cards', 'Trainer profile showcase', 'Trial session booking CTA'],
    benefits: ['Reduces repetitive DM questions', 'Builds confidence in your facility', 'Captures serious local trial leads'],
    accentHex: '#FF3548',
    bgPreview: '#0E1015',
    textPreview: '#F8F8FA',
  },
  {
    id: 'cafe',
    label: 'Café',
    domain: 'yourdessertcafe.in',
    brandName: 'Sweet Cravings',
    headline: 'Showcase waffles, cakes and treats in a warm storefront.',
    description: 'Clean dessert photography paired with smooth cart browsing.',
    image: '/images/sweet-cravings-desktop.jpg',
    imageAlt: 'Sweet Cravings dessert café website mockup showing pastel pink storefront',
    ctaText: 'Order Desserts',
    isLiveDemoScreenshot: true,
    palette: [
      { hex: '#FCEAF2', name: 'Soft Blush' },
      { hex: '#4A2C2A', name: 'Cocoa Brown' },
      { hex: '#C47FB2', name: 'Berry Glaze' },
    ],
    features: ['Visual dessert cards', 'Cart & item tray interface', 'Freshly baked highlights', 'Direct location & timings'],
    benefits: ['Brings your signature items front and center', 'Simple menu sharing for parties & events', 'Distinct memorable café identity'],
    accentHex: '#E091C1',
    bgPreview: '#FBF0F5',
    textPreview: '#3D2220',
  },
  {
    id: 'clothing',
    label: 'Clothing Store',
    domain: 'yourfashionlabel.in',
    brandName: 'Kora Atelier',
    headline: 'Showcase collections and simplify customer enquiries.',
    description: 'A boutique lookbook where shoppers browse calmly and message you.',
    image: '/images/fashion-concept.jpg',
    imageAlt: 'Minimalist luxury clothing boutique interior concept photograph',
    ctaText: 'Shop Collection',
    isLiveDemoScreenshot: false,
    palette: [
      { hex: '#141210', name: 'Charcoal Ink' },
      { hex: '#C6A17B', name: 'Warm Bronze' },
      { hex: '#F2EDE6', name: 'Raw Linen' },
    ],
    features: ['Seasonal lookbook sections', 'Collection & occasion filters', 'Sizing & fabric details', 'WhatsApp item enquiry'],
    benefits: ['Older collections never get buried', 'Shoppers inquire with exact outfit details', 'Elevates perception of your boutique'],
    accentHex: '#C6A17B',
    bgPreview: '#171411',
    textPreview: '#F2EDE6',
  },
  {
    id: 'salon',
    label: 'Salon',
    domain: 'yoursalonstudio.in',
    brandName: 'Aura Studio',
    headline: 'Display services, prices and appointment requests.',
    description: 'Clean rate cards and one-tap booking that save staff time.',
    image: '/images/salon-concept.jpg',
    imageAlt: 'Warm luxury minimalist hair salon and beauty studio concept photograph',
    ctaText: 'Book Appointment',
    isLiveDemoScreenshot: false,
    palette: [
      { hex: '#15110E', name: 'Espresso' },
      { hex: '#D49A6A', name: 'Amber Glow' },
      { hex: '#F5EFE8', name: 'Soft Cream' },
    ],
    features: ['Clean service & rate card', 'Bridal & grooming packages', 'Studio ambience gallery', 'One-tap appointment chat'],
    benefits: ['Clients know pricing before visiting', 'Saves staff time answering basic calls', 'Creates a premium first impression'],
    accentHex: '#D49A6A',
    bgPreview: '#161210',
    textPreview: '#F5EFE8',
  },
];
