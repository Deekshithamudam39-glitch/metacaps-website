export const SERVICE_PILLARS = [
  {
    id: 'ai-automation',
    index: '01',
    title: 'AI & Intelligent Automation',
    summary:
      'Production-grade AI assistants, predictive analytics, and automated operational workflows tailored to enterprise business logic.',
    highlights: [
      'Custom AI chatbots & intelligent assistants',
      'Workflow automation & LLM integration',
      'Real-time KPI & BI reporting pipelines'
    ],
    serviceIds: ['ai-ml', 'data-analytics']
  },
  {
    id: 'product-cloud',
    index: '02',
    title: 'Web, Mobile & Cloud Engineering',
    summary:
      'High-performance corporate platforms, native & cross-platform mobile apps, and resilient multi-cloud infrastructure.',
    highlights: [
      'SEO-ready React & full-stack web apps',
      'Native Android, iOS, Flutter & React Native',
      'AWS, GCP & Azure CI/CD zero-downtime hosting'
    ],
    serviceIds: ['web-dev', 'mobile-dev', 'cloud-devops', 'cybersecurity']
  },
  {
    id: 'enterprise-growth',
    index: '03',
    title: 'Enterprise Systems, Commerce & Growth',
    summary:
      'Custom ERP/CRM software, scalable digital storefronts, design systems, and measurable search & performance marketing.',
    highlights: [
      'Tailored ERP, CRM, billing & HRMS dashboards',
      'Shopify, WooCommerce, Magento & custom stores',
      'Brand design systems, SEO & lead generation'
    ],
    serviceIds: ['erp-crm', 'ecommerce', 'ui-ux', 'digital-marketing']
  }
];

export const SERVICES = [
  {
    id: 'ai-ml',
    pillarId: 'ai-automation',
    code: 'AI-01',
    name: 'AI & Machine Learning',
    shortDesc:
      'Custom AI chatbots, workflow automation, predictive models, and intelligent assistants.',
    deliverables: [
      'Conversational & support automation',
      'Predictive modeling & operational workflows',
      'API-first AI service integration'
    ],
    stack: ['Python', 'LLM APIs', 'Node.js', 'REST APIs']
  },
  {
    id: 'web-dev',
    pillarId: 'product-cloud',
    code: 'ENG-02',
    name: 'Web Development',
    shortDesc:
      'Fast, SEO-ready corporate sites, SaaS portals, and custom full-stack web apps.',
    deliverables: [
      'Corporate platforms & customer portals',
      'Custom SaaS & modular web architectures',
      'Technical SEO & Core Web Vitals optimization'
    ],
    stack: ['React', 'Node.js', 'REST APIs', 'HTML5 / CSS3']
  },
  {
    id: 'mobile-dev',
    pillarId: 'product-cloud',
    code: 'MOB-03',
    name: 'Mobile App Development',
    shortDesc:
      'Native Android, iOS, and cross-platform Flutter & React Native applications.',
    deliverables: [
      'Native Kotlin/Java Android & iOS builds',
      'Flutter & React Native cross-platform apps',
      'Firebase auth, OTP flows & Play Store releases'
    ],
    stack: ['Flutter', 'React Native', 'Kotlin / Java', 'Firebase']
  },
  {
    id: 'cloud-devops',
    pillarId: 'product-cloud',
    code: 'CLD-04',
    name: 'Cloud & DevOps',
    shortDesc:
      'AWS, Google Cloud, Azure architecture, CI/CD pipelines, and zero-downtime hosting.',
    deliverables: [
      'Cloud architecture & migration planning',
      'Automated CI/CD deployment pipelines',
      'Managed cPanel & cloud infrastructure scaling'
    ],
    stack: ['AWS', 'Google Cloud', 'Azure', 'CI/CD']
  },
  {
    id: 'cybersecurity',
    pillarId: 'product-cloud',
    code: 'SEC-05',
    name: 'Cybersecurity',
    shortDesc:
      'Application hardening, vulnerability audits, SSL/data protection, and secure auth flows.',
    deliverables: [
      'Application & endpoint security hardening',
      'Vulnerability assessment & remediation',
      'SSL encryption & resilient auth architecture'
    ],
    stack: ['OWASP Standards', 'TLS / SSL', 'Auth Flows']
  },
  {
    id: 'ecommerce',
    pillarId: 'enterprise-growth',
    code: 'COM-06',
    name: 'E-Commerce Solutions',
    shortDesc:
      'High-converting Shopify, WooCommerce, Magento, and custom marketplace stores.',
    deliverables: [
      'Custom storefront engineering & checkout UX',
      'Multi-vendor & inventory integration',
      'Payment gateway & shipping automation'
    ],
    stack: ['Shopify', 'WooCommerce', 'Magento', 'BigCommerce']
  },
  {
    id: 'erp-crm',
    pillarId: 'enterprise-growth',
    code: 'SYS-07',
    name: 'ERP & CRM Systems',
    shortDesc:
      'Tailored business dashboards, billing automation, HRMS, and inventory tools.',
    deliverables: [
      'Custom HRMS & workforce management portals',
      'Automated invoicing & billing workflows',
      'Role-based enterprise operations dashboards'
    ],
    stack: ['React', 'Node.js', 'SQL / Cloud DB']
  },
  {
    id: 'data-analytics',
    pillarId: 'ai-automation',
    code: 'DAT-08',
    name: 'Data Analytics & BI',
    shortDesc:
      'Real-time KPI dashboards, automated reporting, and actionable business intelligence.',
    deliverables: [
      'Executive KPI & telemetry dashboards',
      'Automated cross-system reporting pipelines',
      'Structured data modeling for decision speed'
    ],
    stack: ['BI Dashboards', 'Data Pipelines', 'Reporting APIs']
  },
  {
    id: 'ui-ux',
    pillarId: 'enterprise-growth',
    code: 'DES-09',
    name: 'UI/UX & Branding',
    shortDesc:
      'Brand visuals, design systems, interactive prototypes, and high-impact motion graphics.',
    deliverables: [
      'Design systems & component libraries',
      'Wireframes & interactive product prototypes',
      'Corporate identity & brand motion assets'
    ],
    stack: ['Design Systems', 'Prototyping', 'Motion Graphics']
  },
  {
    id: 'digital-marketing',
    pillarId: 'enterprise-growth',
    code: 'GRW-10',
    name: 'Digital Marketing & SEO',
    shortDesc:
      'Search Console optimization, performance ads, reels production, and lead generation.',
    deliverables: [
      'Technical & on-page Search Console SEO',
      'Google Ads & Meta Ads campaign management',
      'Video reels editing & conversion funnels'
    ],
    stack: ['Search Console', 'Google Ads', 'Meta Ads']
  }
];

export const ECOMMERCE_PLATFORMS = [
  { name: 'Shopify', scope: 'Custom themes, apps & headless storefronts' },
  { name: 'WooCommerce', scope: 'WordPress commerce & plugin engineering' },
  { name: 'Magento', scope: 'Enterprise catalog & B2B commerce' },
  { name: 'BigCommerce', scope: 'Scalable SaaS retail architecture' },
  { name: 'OpenCart', scope: 'Lightweight modular storefront builds' },
  { name: 'PrestaShop', scope: 'International multi-currency stores' }
];

export const UPCOMING_PRODUCTS = [
  {
    id: 'whatsapp-bulk-sms',
    name: 'WhatsApp Bulk SMS Software',
    status: 'Upcoming Product',
    launchWindow: 'Launching Dec 2026',
    category: 'Business Messaging Platform',
    description:
      'Automated, secure, and high-performance WhatsApp campaign and customer engagement web platform built for growing businesses.'
  },
  {
    id: 'android-news-app',
    name: 'Meta Caps Android News App',
    status: 'Upcoming Product',
    launchWindow: 'Launching Jan 2027',
    category: 'Mobile Media & AI Summaries',
    description:
      'Lightning-fast hyperlocal and regional news mobile experience featuring smart AI summaries and instant push alerts.'
  }
];

export const TECH_STACK_GROUPS = [
  {
    category: 'Frontend & Product UI',
    items: ['React', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'Design Systems']
  },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'REST APIs', 'Role-Based Auth', 'Billing & ERP Engines']
  },
  {
    category: 'Mobile Engineering',
    items: ['Flutter', 'React Native', 'Kotlin / Java (Android)', 'iOS Native', 'Firebase / OTP']
  },
  {
    category: 'Cloud, Security & Commerce',
    items: ['AWS', 'Google Cloud', 'Azure', 'CI/CD Pipelines', 'Shopify / WooCommerce / Magento']
  }
];
