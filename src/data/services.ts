export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  note?: string;
  iconName:
    | 'palette'
    | 'globe'
    | 'utensils'
    | 'message'
    | 'shoppingBag'
    | 'creditCard'
    | 'layoutDashboard'
    | 'rocket'
    | 'server'
    | 'wrench';
  tag: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-design',
    title: 'Website Design',
    description: 'Custom designs tailored to your brand and customers.',
    iconName: 'palette',
    tag: 'Visual Identity',
  },
  {
    id: 'business-website-dev',
    title: 'Business Website Development',
    description: 'Responsive websites for local businesses, gyms, cafés and shops.',
    iconName: 'globe',
    tag: 'Core Build',
  },
  {
    id: 'digital-menu',
    title: 'Digital Menu Websites',
    description: 'Visual food and service menus with prices and categories.',
    iconName: 'utensils',
    tag: 'Food & Hospitality',
  },
  {
    id: 'whatsapp-integration',
    title: 'WhatsApp Integration',
    description: 'Direct WhatsApp buttons for instant enquiries and orders.',
    iconName: 'message',
    tag: 'Direct Leads',
  },
  {
    id: 'online-ordering',
    title: 'Online Ordering Interfaces',
    description: 'Cart and checkout screens built around your catalog.',
    note: 'Full ordering depends on selected package.',
    iconName: 'shoppingBag',
    tag: 'E-Commerce Flow',
  },
  {
    id: 'online-payments',
    title: 'Online Payment Integration',
    description: 'Razorpay payment setup when needed.',
    note: 'Available in advanced packages; gateway fees apply separately.',
    iconName: 'creditCard',
    tag: 'Add-On / Advanced',
  },
  {
    id: 'admin-dashboard',
    title: 'Admin Dashboard Development',
    description: 'Simple dashboards to update menus, prices and orders.',
    note: 'Included per agreed package.',
    iconName: 'layoutDashboard',
    tag: 'Management',
  },
  {
    id: 'deployment',
    title: 'Website Deployment',
    description: 'End-to-end launch support so your site goes live smoothly.',
    iconName: 'rocket',
    tag: 'Launch',
  },
  {
    id: 'domain-hosting',
    title: 'Domain & Hosting Guidance',
    description: 'Clear help choosing and connecting your custom domain.',
    iconName: 'server',
    tag: 'Guidance',
  },
  {
    id: 'maintenance',
    title: 'Website Maintenance',
    description: 'Optional updates for prices, photos and seasonal offers.',
    note: 'Optional after launch.',
    iconName: 'wrench',
    tag: 'Optional Support',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  iconName: 'ear' | 'map' | 'code' | 'checkCircle' | 'send' | 'lifeBuoy';
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Understand Your Business',
    description: 'We talk about your business, customers and goals.',
    iconName: 'ear',
  },
  {
    step: '02',
    title: 'Plan the Website',
    description: 'We decide pages, menus, features and contact options.',
    iconName: 'map',
  },
  {
    step: '03',
    title: 'Design & Build',
    description: 'I build your responsive website around your brand.',
    iconName: 'code',
  },
  {
    step: '04',
    title: 'Review & Improve',
    description: 'You preview on phone and laptop and share tweaks.',
    iconName: 'checkCircle',
  },
  {
    step: '05',
    title: 'Go Live',
    description: 'Approved and deployed — ready to share everywhere.',
    iconName: 'send',
  },
  {
    step: '06',
    title: 'Support',
    description: 'Optional updates and new features as you grow.',
    iconName: 'lifeBuoy',
  },
];

export interface WhyChooseItem {
  title: string;
  description: string;
  span: string;
  iconName: 'sparkles' | 'smartphone' | 'messageCircle' | 'badgeCheck' | 'layers' | 'trendingUp';
  eyebrow: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    eyebrow: 'Tailored Craft',
    title: 'Custom, Not Generic',
    description: 'Designed around your brand instead of recycled templates.',
    span: 'md:col-span-2',
    iconName: 'sparkles',
  },
  {
    eyebrow: 'Every Screen',
    title: 'Mobile-First Experience',
    description: 'Fast and clean on phones, tablets and desktops.',
    span: 'md:col-span-1',
    iconName: 'smartphone',
  },
  {
    eyebrow: 'Instant Reach',
    title: 'Direct Customer Connection',
    description: 'WhatsApp, calling and enquiry buttons built right in.',
    span: 'md:col-span-1',
    iconName: 'messageCircle',
  },
  {
    eyebrow: 'No Guesswork',
    title: 'Clear and Transparent Pricing',
    description: 'Know every included feature upfront before work begins.',
    span: 'md:col-span-2',
    iconName: 'badgeCheck',
  },
  {
    eyebrow: 'End to End',
    title: 'From Scratch to Live',
    description: 'Design, build, testing and launch in one workflow.',
    span: 'md:col-span-1',
    iconName: 'layers',
  },
  {
    eyebrow: 'Built to Scale',
    title: 'Room to Grow',
    description: 'Start simple today; add ordering or payments anytime.',
    span: 'md:col-span-2',
    iconName: 'trendingUp',
  },
];
