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
    'Founded in 2021, Meta Caps IT Solutions has delivered 100+ software, web and digital marketing projects from India and the United States.',
  vision:
    'To make useful, reliable software accessible to startups and enterprises.',
  mission:
    'We plan clearly, share progress often and support what we build.'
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