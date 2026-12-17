export const COMPANY = {
  name: 'Meta Caps IT Solutions',
  shortName: 'META CAPS',
  tagline: 'IT Solutions • Software Products',
  domain: 'www.metacapsitsolutions.in',
  foundedYear: 2021,
  phoneDisplay: '+91 7093937323',
  phoneRaw: '917093937323',
  telHref: 'tel:+917093937323',
  email: 'info@metacapsitsolutions.in',
  mailtoHref: 'mailto:info@metacapsitsolutions.in',
  formspreeEndpoint: 'https://formspree.io/f/xaeoondv',
  defaultWhatsappMessage:
    'Hello Meta Caps IT Solutions, I would like to discuss a project.',
  overview:
    'Founded in 2021 by a core engineering team, Meta Caps IT Solutions operates across India and the United States—delivering 100+ software, web, AI, and digital growth solutions with reliability and speed.',
  vision:
    'To empower startups and global enterprises with intelligent, accessible software products and AI-first engineering that turn bold ideas into category-leading digital businesses.',
  mission:
    'Deliver clean architecture, transparent timelines, and measurable business ROI across every web platform, mobile application, cloud deployment, and digital campaign we build.'
};

export function buildWhatsAppUrl(customMessage) {
  const message =
    customMessage && customMessage.trim().length > 0
      ? customMessage.trim()
      : COMPANY.defaultWhatsappMessage;
  return `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const VERIFIED_METRICS = [
  { value: '50+', label: 'Website Clients', detail: 'Corporate & custom web platforms' },
  { value: '100+', label: 'Digital Marketing Clients', detail: 'SEO, performance & lead growth' },
  { value: '30+', label: 'Video Editing Clients', detail: 'Motion & brand media production' },
  { value: '100+', label: 'Projects Delivered', detail: 'Across India & United States' }
];

export const OFFICES = [
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    role: 'India Headquarters',
    region: 'Telangana, India',
    address:
      'Survey No: # 54, Kondapur, Plot No: # 40, 41 & 42, Serilingampalle (M), Hyderabad, Telangana 500084'
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    role: 'Technology Hub',
    region: 'Karnataka, India',
    address:
      'Hosur Rd, Kudlu Gate, Krishna Reddy Industrial Area, H.S.R Extension, Bengaluru, Karnataka 560068'
  },
  {
    id: 'washington',
    city: 'Washington, D.C.',
    role: 'USA Office',
    region: 'United States',
    address: '1901 Pennsylvania Avenue NW, Washington, D.C. 20006, United States'
  }

];

export const ORGANIZATIONS = [
  {
    name: 'Randstad India',
    descriptor: 'Workforce & Enterprise Staffing',
    logo: '/logos/randstad.png'
  },
  {
    name: 'Tech Mahindra',
    descriptor: 'Enterprise Technology Services',
    logo: '/logos/techmahindra.png'
  },
  {
    name: 'GlobalLogic',
    descriptor: 'Digital Product Engineering',
    logo: '/logos/globallogic.png'
  },
  {
    name: 'Philips',
    descriptor: 'Global Health & Innovation',
    logo: '/logos/philips.png'
  }
];