export const SITE_CONFIG = {
  brandName: 'GOPI WEBWORKS',
  founderName: 'Gopichand Digulla',
  founderShortName: 'Gopichand',
  role: 'Freelance Web Developer & Full Stack Builder',
  location: 'Kandlakoya, Medchal, Hyderabad, Telangana, India',
  shortLocation: 'Hyderabad, Telangana',
  phones: [
    {
      display: '+91 95735 88750',
      href: 'tel:+919573588750',
      whatsapp: '919573588750',
      label: 'Primary & WhatsApp',
    },
    {
      display: '+91 93924 58296',
      href: 'tel:+919392458296',
      whatsapp: '919392458296',
      label: 'Alternate',
    },
  ],
  instagramHandle: '@go_with__gopi',
  instagramUrl: 'https://www.instagram.com/go_with__gopi/',
  githubHandle: 'digullagopichand',
  githubUrl: 'https://github.com/digullagopichand',
  startingPrice: '₹3,000',
  defaultWhatsAppMessage:
    "Hi Gopi, I saw GOPI WEBWORKS and I'm interested in getting a website for my business.",
  availabilityText: 'Open for New Projects',
  images: {
    founderHero: '/images/founder-hero.jpg',
    founderAbout: '/images/founder-about.jpg',
    founderOriginal: '/images/founder-original.jpg',
  },
} as const;

export function buildWhatsAppUrl(message: string = SITE_CONFIG.defaultWhatsAppMessage, phoneNumber?: string) {
  const number = phoneNumber ?? SITE_CONFIG.phones[0].whatsapp;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'process', label: 'How It Works', href: '#process' },
  { id: 'pricing', label: 'Pricing', href: '#pricing' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;
