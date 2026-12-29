export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  pricePrefix: string;
  idealFor: string;
  features: string[];
  ctaLabel: string;
  recommended?: boolean;
  requirementPreset: string;
  budgetPreset: string;
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'basic',
    name: 'Basic Business Website',
    pricePrefix: 'Starting from',
    price: '₹3,000',
    idealFor: 'For small businesses needing a clean online presence.',
    features: [
      'Custom responsive website',
      'Business introduction',
      'Services or menu presentation',
      'Photo gallery',
      'Contact section',
      'Click-to-call option',
      'WhatsApp enquiry button',
      'Google Maps link',
      'Social media links',
      'Deployment support',
    ],
    ctaLabel: 'Enquire About Basic',
    requirementPreset: 'Basic Business Website (Starting from ₹3,000)',
    budgetPreset: 'Below ₹5,000',
  },
  {
    id: 'business-plus',
    name: 'Business Plus Website',
    pricePrefix: 'Starting from',
    price: '₹6,999',
    idealFor: 'For growing businesses wanting richer customer interaction.',
    features: [
      'Everything in Basic',
      'Interactive product or menu browsing',
      'Search and category filters',
      'Shopping cart or order interface',
      'Customer enquiry forms',
      'Dynamic data features where agreed',
      'Basic management interface where included',
      'Order status management if included',
      'Custom business branding',
    ],
    ctaLabel: 'Enquire About Business Plus',
    recommended: true,
    requirementPreset: 'Business Plus Website (Starting from ₹6,999)',
    budgetPreset: '₹5,000–₹10,000',
  },
  {
    id: 'advanced',
    name: 'Advanced Business Website',
    pricePrefix: 'Starting from',
    price: '₹12,999',
    idealFor: 'For businesses needing online ordering and payments.',
    features: [
      'Everything in Business Plus',
      'Online ordering workflow',
      'Razorpay payment integration',
      'Secure server-side payment verification',
      'Order management dashboard',
      'Payment and order records',
      'Customer order status',
      'Basic manual delivery assignment for restaurant projects, if agreed',
      'Additional testing and deployment support',
    ],
    ctaLabel: 'Enquire About Advanced',
    requirementPreset: 'Advanced Business Website (Starting from ₹12,999)',
    budgetPreset: '₹10,000–₹15,000',
  },
];

export const PRICING_NOTE =
  'Final pricing depends on your requirements. Domains, hosting, payment gateway charges and custom add-ons may cost extra.';
