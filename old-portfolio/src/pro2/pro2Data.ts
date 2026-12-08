export interface EnterpriseExpertiseCategory {
  id: string;
  index: string;
  title: string;
  domain: string;
  description: string;
  technologies: string[];
}

export interface EnterpriseScreenshot {
  label: string;
  image: string;
  sourceUrl: string;
}

export interface EnterpriseProject {
  id: string;
  index: string;
  name: string;
  sector: string;
  stackGroup: 'Laravel' | 'CodeIgniter' | 'React / Node' | 'WordPress' | 'Shopify' | 'Core PHP';
  featured?: boolean;
  urlLabel: string;
  liveUrl: string;
  extensionUrl?: string;
  image: string;
  screenshots?: EnterpriseScreenshot[];
  overview: string;
  businessRequirements: string;
  technicalImplementation: string;
  responsibilities: string[];
  technologies: string[];
  keyFunctionality: string[];
}

export interface CorporateTimelineItem {
  id: string;
  type: 'work' | 'education';
  organization: string;
  role: string;
  duration: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export const ENT_PROFILE = {
  name: 'Abhay Patel',
  initials: 'AP',
  position: 'Web Developer',
  headline: 'Web Developer — PHP, Laravel & Full-Stack Systems.',
  description:
    'Web Developer with 2.5+ years of production experience building Laravel, CodeIgniter, Node.js, React, and MySQL web applications. Open to full-time Web Developer and Backend Engineer roles.',
  location: 'Surat, Gujarat, India',
  email: 'abhaypatel07578@gmail.com',
  phoneDisplay: '+91 9106559022',
  phoneRaw: '9106559022',
  whatsappUrl:
    'https://wa.me/919106559022?text=Hello%20Abhay,%20I%20saw%20your%20Web%20Developer%20portfolio%20and%20would%20like%20to%20connect%20regarding%20a%20role.',
};

export const ENT_OVERVIEW = {
  lead:
    'With 2.5+ years of hands-on production experience across enterprise web platforms, SaaS tools, and e-commerce builds, I am focused on contributing as a reliable Web Developer and Backend Engineer.',
  body:
    'From modernizing legacy CodeIgniter 1 applications to CodeIgniter 4 and Laravel, to building MySQL stored procedures, OAuth 2.0 integrations, React interfaces, and n8n automation workflows, I bring practical full-stack execution to engineering teams.',
  pillars: [
    {
      title: 'Scalable Backend Architecture',
      detail: 'Structured MVC engineering in PHP, Laravel, CodeIgniter 3/4, and Node.js with asynchronous queues.',
    },
    {
      title: 'API & Enterprise Integrations',
      detail: 'OAuth 2.0 authentication, RESTful services, Stripe/Razorpay gateways, and Slack/Jira/Monday sync.',
    },
    {
      title: 'Database Engineering & Tuning',
      detail: 'Normalized MySQL schemas, stored procedures, indexing strategies, and MongoDB document models.',
    },
    {
      title: 'Production Deployment & Operations',
      detail: 'Server administration and deployment across Nginx, Apache, cPanel/hPanel, and Git CI/CD workflows.',
    },
  ],
};

export const ENT_EXPERTISE: EnterpriseExpertiseCategory[] = [
  {
    id: 'backend',
    index: '01',
    title: 'Backend',
    domain: 'Server-Side Architecture & Services',
    description:
      'Building reliable business logic, framework upgrades, background queue workers, and scalable server endpoints.',
    technologies: ['PHP', 'Laravel', 'CodeIgniter 3/4', 'Node.js'],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    domain: 'Responsive Web Applications & UI',
    description:
      'Delivering clean, cross-device user interfaces using modern JavaScript, component frameworks, and responsive styling.',
    technologies: ['JavaScript', 'React.js', 'jQuery', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    id: 'database',
    index: '03',
    title: 'Database',
    domain: 'Relational & NoSQL Data Management',
    description:
      'Designing high-integrity schemas, stored procedures, indexing strategies, and analytical query pipelines.',
    technologies: ['MySQL', 'MongoDB'],
  },
  {
    id: 'api-integration',
    index: '04',
    title: 'API & Integration',
    domain: 'Connected Services & Security',
    description:
      'Architecting versioned REST APIs, OAuth 2.0 token flows, webhooks, and external SaaS/payment connectors.',
    technologies: ['REST API', 'OAuth 2.0 Authentication', 'Third-Party Integrations'],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Tools & Platforms',
    domain: 'Version Control, Commerce & Automation',
    description:
      'Managing source control, API contract testing, custom storefronts, CMS builds, and automated workflows.',
    technologies: ['Git', 'GitHub', 'Postman', 'Shopify', 'WordPress', 'n8n'],
  },
];

export const ENT_PROJECTS: EnterpriseProject[] = [
  {
    id: 'shakebug',
    index: '01',
    name: 'Shakebug SDK & Chrome Extension',
    sector: 'Developer Tooling • Telemetry & Browser Extension',
    stackGroup: 'CodeIgniter',
    featured: true,
    urlLabel: 'www.shakebug.com',
    liveUrl: 'https://www.shakebug.com/',
    extensionUrl:
      'https://chromewebstore.google.com/detail/screen-recorder-with-bug/lffelidegdlllfdjfmfklolcfgaigleb?utm_medium=cpc&utm_source=campaign1',
    image: '/screenshots/shakebug.png',
    screenshots: [
      {
        label: 'Live Platform',
        image: '/screenshots/shakebug.png',
        sourceUrl: 'https://www.shakebug.com/',
      },
      {
        label: 'Chrome Web Store Extension',
        image: '/screenshots/shakebug-extension.png',
        sourceUrl:
          'https://chromewebstore.google.com/detail/screen-recorder-with-bug/lffelidegdlllfdjfmfklolcfgaigleb?utm_medium=cpc&utm_source=campaign1',
      },
      {
        label: 'Pricing & Plans',
        image: '/screenshots/shakebug-product.png',
        sourceUrl: 'https://www.shakebug.com/pricing',
      },
    ],
    overview:
      'Bug reporting and crash observability platform powered by CodeIgniter 3, PHP, and MySQL stored procedures, paired with a Screen Recorder Chrome Extension.',
    businessRequirements:
      'Deliver new diagnostic modules, speed up high-volume MySQL telemetry queries, resolve core bugs, and launch a Chrome Extension for visual bug capture.',
    technicalImplementation:
      'Implemented CodeIgniter 3 and PHP modules, refactored database lookups into indexed MySQL stored procedures, and built the published Chrome Web Store extension.',
    responsibilities: [
      'Created new telemetry modules and fixed critical production bugs.',
      'Increased database query speed using MySQL stored procedures.',
      'Built and shipped the Screen Recorder with Bug Reports Chrome Extension.',
    ],
    technologies: ['CodeIgniter 3', 'PHP', 'JavaScript', 'Bootstrap', 'jQuery', 'MySQL', 'Stored Procedures'],
    keyFunctionality: [
      'New platform modules with faster stored-procedure queries',
      'Screen Recorder with Bug Reports Chrome Extension',
      'Cross-browser bug diagnostics and issue tracking workflows',
    ],
  },
  {
    id: 'tnca',
    index: '02',
    name: 'Tamil Nadu Cricket Association (TNCA)',
    sector: 'Enterprise Sports Administration • CI 1 to CI 4 Migration',
    stackGroup: 'CodeIgniter',
    featured: true,
    urlLabel: '15.207.253.45 / tncaodms / public',
    liveUrl: 'http://15.207.253.45/tncaodms/public/',
    image:
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
    overview:
      'Enterprise cricket administration system converted from CodeIgniter 1 to CodeIgniter 4 (removing legacy Angular code) with calendar slot bookings and coaching camp management.',
    businessRequirements:
      'Modernize the legacy CI 1 / Angular stack while delivering calendar-based slot bookings with admin status updates, user email alerts, and multi-session camp allocation.',
    technicalImplementation:
      'Migrated modules from CodeIgniter 1 to CodeIgniter 4, stripped legacy Angular code, and built MySQL stored procedures for calendar bookings and camp sessions.',
    responsibilities: [
      'Converted legacy CodeIgniter 1 codebase to CodeIgniter 4 and removed Angular code.',
      'Built calendar slot booking with admin status updates and user email notifications.',
      'Developed the camp module to allocate players/officials and manage net practice & bowling sessions.',
    ],
    technologies: ['CodeIgniter 4', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'jQuery', 'MySQL', 'Stored Procedures'],
    keyFunctionality: [
      'Calendar slot booking with admin approval & email notifications',
      'Camp creation, player/official allocation & multi-session management',
      'Complete CodeIgniter 1 to CodeIgniter 4 upgrade without Angular',
    ],
  },
  {
    id: 'rmt',
    index: '03',
    name: 'Reserve My Table (RMT)',
    sector: 'Hospitality SaaS • Online Seat Reservations',
    stackGroup: 'Laravel',
    featured: true,
    urlLabel: 'www.reservemytable.com.au',
    liveUrl: 'https://www.reservemytable.com.au/',
    image: '/screenshots/reservemytable.png',
    screenshots: [
      {
        label: 'Live Website',
        image: '/screenshots/reservemytable.png',
        sourceUrl: 'https://www.reservemytable.com.au/',
      },
    ],
    overview:
      'Australian restaurant reservation platform updated to provide customers with seamless online seat booking across venues.',
    businessRequirements:
      'Enhance the core booking modules so diners can reserve seats online reliably through ReserveMyTable.',
    technicalImplementation:
      'Updated the Laravel booking modules, MySQL availability records, and WordPress frontend integration to support online customer seat reservations.',
    responsibilities: [
      'Updated reservation modules for customer-facing online booking.',
      'Synced WordPress frontend interfaces with Laravel and MySQL backend workflows.',
      'Validated slot availability and booking confirmations.',
    ],
    technologies: ['Laravel', 'WordPress', 'HTML5', 'MySQL', 'PHP', 'REST APIs'],
    keyFunctionality: [
      'Customer online seat reservation flow via ReserveMyTable',
      'Updated Laravel booking engine & WordPress integration',
      'Reliable MySQL slot availability validation',
    ],
  },
  {
    id: 'nomadwear',
    index: '04',
    name: 'NomadWear',
    sector: 'Fashion Logistics • Laravel & n8n Automation',
    stackGroup: 'Laravel',
    featured: true,
    urlLabel: 'nomadwear.ae',
    liveUrl: 'https://nomadwear.ae/',
    image: '/screenshots/nomadwear.png',
    screenshots: [
      {
        label: 'Live Storefront',
        image: '/screenshots/nomadwear.png',
        sourceUrl: 'https://nomadwear.ae/',
      },
    ],
    overview:
      'Same-day fashion delivery platform engineered with brand agreement modules, dynamic COD/prepaid pricing, UI updates, and n8n email/WhatsApp automations.',
    businessRequirements:
      'Manage legal agreements between partner brands and NomadWear, calculate dynamic COD vs. prepaid delivery fees, and automate address updates and WhatsApp OTP verification.',
    technicalImplementation:
      'Built custom Laravel and MySQL modules for brand legal agreements and dynamic pricing, refreshed page designs, and configured n8n workflows for email and WhatsApp.',
    responsibilities: [
      'Created the Brand Agreement module documenting legal terms between brands and NomadWear.',
      'Built the dynamic delivery pricing module for COD and prepaid orders.',
      'Updated site designs and built n8n automations for email address updates and WhatsApp verification codes.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'n8n', 'WhatsApp API', 'Email Automation'],
    keyFunctionality: [
      'Partner brand legal agreement management module',
      'Dynamic COD and prepaid delivery pricing engine',
      'n8n workflows for email address updates & WhatsApp OTP codes',
    ],
  },
  {
    id: 'yallaexplore',
    index: '05',
    name: 'YallaExplore',
    sector: 'Travel Tech • AI Trip & Itinerary Engine',
    stackGroup: 'Laravel',
    featured: true,
    urlLabel: 'yallaexplore.com',
    liveUrl: 'http://yallaexplore.com/',
    image: '/screenshots/yallaexplore.png',
    screenshots: [
      {
        label: 'Live AI Trip Planner',
        image: '/screenshots/yallaexplore.png',
        sourceUrl: 'http://yallaexplore.com/',
      },
    ],
    overview:
      'AI-powered travel planning platform built with Laravel and MySQL that generates custom trips from user selections and conversational Q&A chat.',
    businessRequirements:
      'Enable travelers to generate instant trips from destination/date selections or converse with an AI assistant that converts Q&A answers into structured itineraries.',
    technicalImplementation:
      'Integrated AI generation APIs inside Laravel with MySQL persistence for selection-based trip generation and an interactive Q&A chat itinerary builder.',
    responsibilities: [
      'Integrated AI services to generate complete trips from user selections.',
      'Built interactive AI Q&A chat flow to collect traveler preferences.',
      'Converted chat responses into structured day-by-day itineraries stored in MySQL.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'AI Integration', 'JavaScript'],
    keyFunctionality: [
      'Preference-based AI trip generation',
      'Interactive Q&A chat with AI for itinerary creation',
      'Structured day-by-day travel schedule persistence',
    ],
  },
  {
    id: 'eroster',
    index: '06',
    name: 'Eroster Workforce Scheduling',
    sector: 'Workforce SaaS • Biometric Time-In & Rostering',
    stackGroup: 'React / Node',
    featured: true,
    urlLabel: 'eroster.com.au',
    liveUrl: 'https://eroster.com.au/',
    image: '/screenshots/eroster.png',
    screenshots: [
      {
        label: 'Live Platform',
        image: '/screenshots/eroster.png',
        sourceUrl: 'https://eroster.com.au/',
      },
    ],
    overview:
      'End-to-end workforce rostering application built from scratch using React, Node.js, and MySQL with facial verification and worker time-in tracking.',
    businessRequirements:
      'Create a dedicated employee scheduling and attendance system from scratch with contactless facial verification during worker clock-ins.',
    technicalImplementation:
      'Built the React frontend, Node.js REST APIs, MySQL database schema, facial verification flow, and worker time-in attendance module.',
    responsibilities: [
      'Architected and built the roster application from scratch.',
      'Integrated facial verification for worker identity validation.',
      'Developed the worker time-in and shift tracking module.',
    ],
    technologies: ['React.js', 'Node.js', 'MySQL', 'Facial Verification', 'REST APIs'],
    keyFunctionality: [
      'Full workforce rostering app built from scratch',
      'Facial verification paired with worker time-in module',
      'Real-time shift and attendance records in MySQL',
    ],
  },
  {
    id: 'peoplo',
    index: '07',
    name: 'Peoplo',
    sector: 'HR & PM SaaS • Tasks, Milestones & Marketing Site',
    stackGroup: 'Laravel',
    urlLabel: 'peoplo.io',
    liveUrl: 'http://peoplo.io/',
    image: '/screenshots/peoplo.png',
    screenshots: [
      {
        label: 'Marketing Homepage',
        image: '/screenshots/peoplo.png',
        sourceUrl: 'http://peoplo.io/',
      },
      {
        label: 'Pricing & Features',
        image: '/screenshots/peoplo-pricing.png',
        sourceUrl: 'https://peoplo.io/pricing',
      },
    ],
    overview:
      'Workforce and project management platform combining Laravel/React project task & milestone modules with a speed-optimized WordPress marketing website.',
    businessRequirements:
      'Add project task and milestone management modules while launching a new marketing site design with fast page load performance.',
    technicalImplementation:
      'Engineered task and milestone tracking modules in Laravel, React, and MySQL; built and maintained the WordPress marketing site and optimized page speed.',
    responsibilities: [
      'Created project modules for managing tasks and project milestones.',
      'Designed and built the Peoplo marketing website and handled maintenance.',
      'Improved marketing site page speed and frontend performance.',
    ],
    technologies: ['Laravel', 'WordPress', 'React.js', 'MySQL', 'Page Speed Optimization'],
    keyFunctionality: [
      'Project task and milestone management modules',
      'Custom Peoplo marketing site design & ongoing maintenance',
      'Optimized marketing site page load performance',
    ],
  },
  {
    id: 'tgdtculture',
    index: '08',
    name: 'TGDT Culture (Telangana Artist Portal)',
    sector: 'Government Portal • Artist Event Registration',
    stackGroup: 'Laravel',
    urlLabel: 'tgdtculture.com',
    liveUrl: 'https://tgdtculture.com/',
    image: '/screenshots/tgdtculture.png',
    screenshots: [
      {
        label: 'Live Government Portal',
        image: '/screenshots/tgdtculture.png',
        sourceUrl: 'https://tgdtculture.com/',
      },
    ],
    overview:
      'Official Telangana artist registration portal built from scratch in Laravel and MySQL for cultural event participants.',
    businessRequirements:
      'Provide Telangana artists with a reliable online portal to register profiles and enroll as participants in cultural programs.',
    technicalImplementation:
      'Developed the complete Laravel application and relational MySQL database from scratch with structured registration forms and admin tracking.',
    responsibilities: [
      'Built the complete artist registration portal from scratch.',
      'Structured MySQL schemas for Telangana artist profiles and event participation.',
      'Implemented registration validation and administrative views.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    keyFunctionality: [
      'Telangana artist online registration portal built from scratch',
      'Event participant enrollment and artform categorization',
      'Centralized admin review and MySQL data management',
    ],
  },
  {
    id: 'ravindrabharathi',
    index: '09',
    name: 'Ravindrabharathi Auditorium',
    sector: 'Event Venue Operations • Slot Booking & Reporting',
    stackGroup: 'Laravel',
    urlLabel: 'ravindrabharathi.online',
    liveUrl: 'https://ravindrabharathi.online/',
    image:
      'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80',
    overview:
      'Complete event slot booking platform built from scratch in Laravel with booking status tracking, manual payment reconciliation, and reporting.',
    businessRequirements:
      'Digitize auditorium slot reservations, track booking approval stages, support manual payment verification, and generate operational reports.',
    technicalImplementation:
      'Built the entire Laravel web application from scratch with slot calendars, status workflows, manual payment records, and report generation.',
    responsibilities: [
      'Created the full event booking website from scratch in Laravel.',
      'Implemented booking status tracking and manual payment verification.',
      'Built administrative reporting tools for venue operations.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'Reporting'],
    keyFunctionality: [
      'Online event slot booking system built from scratch',
      'Real-time booking status tracking and manual payment handling',
      'Operational and financial booking reports',
    ],
  },
  {
    id: 'clickbidtravel',
    index: '10',
    name: 'ClickBidTravel',
    sector: 'Travel Marketplace • Maps, Check-In & Payouts',
    stackGroup: 'Core PHP',
    urlLabel: 'clickbidtravel.com',
    liveUrl: 'http://clickbidtravel.com/',
    image: '/screenshots/clickbidtravel.png',
    screenshots: [
      {
        label: 'Live Marketplace',
        image: '/screenshots/clickbidtravel.png',
        sourceUrl: 'http://clickbidtravel.com/',
      },
    ],
    overview:
      'Vacation rental marketplace enhanced with new Core PHP page designs, map integration, and multi-role reservation, check-in, and payout workflows.',
    businessRequirements:
      'Modernize marketplace pages, add interactive map search, and support reservation, check-in, and payout flows for property owners, guests, and admins.',
    technicalImplementation:
      'Built new responsive pages in Core PHP, integrated interactive maps, and engineered end-to-end reservation, check-in, and payout modules.',
    responsibilities: [
      'Created redesigned marketplace pages in Core PHP.',
      'Integrated interactive property maps for discovery.',
      'Implemented reservation, check-in, and payout functionality for owner, guest, and admin roles.',
    ],
    technologies: ['Core PHP', 'MySQL', 'JavaScript', 'Maps Integration', 'HTML5', 'CSS3'],
    keyFunctionality: [
      'New marketplace UI pages and interactive map integration',
      'Reservation and guest check-in workflows',
      'Payout processing for property owners, guests, and admins',
    ],
  },
  {
    id: 'vdac',
    index: '11',
    name: 'VDAC — Vietnam Digital Arrival Card',
    sector: 'Travel Tech • Digital Arrival Declaration',
    stackGroup: 'React / Node',
    urlLabel: 'vdac-portal-frontend.vercel.app',
    liveUrl: 'https://vdac-portal-frontend.vercel.app/',
    image: '/screenshots/vdac.png',
    screenshots: [
      {
        label: 'Live Arrival Form Portal',
        image: '/screenshots/vdac.png',
        sourceUrl: 'https://vdac-portal-frontend.vercel.app/',
      },
    ],
    overview:
      'Travel arrival declaration portal built from scratch with React, Core PHP, and MySQL for visitors arriving in Vietnam.',
    businessRequirements:
      'Provide arriving travelers with a clean, validated digital form to submit personal and arrival information online.',
    technicalImplementation:
      'Developed the React frontend form flows connected to Core PHP REST endpoints and MySQL persistence.',
    responsibilities: [
      'Built the React frontend and arrival card form flows from scratch.',
      'Created Core PHP endpoints and MySQL schema for traveler submissions.',
      'Implemented multi-field validation for accurate arrival records.',
    ],
    technologies: ['React.js', 'Core PHP', 'MySQL', 'REST APIs'],
    keyFunctionality: [
      'Digital Vietnam arrival declaration portal built from scratch',
      'Validated multi-step traveler information form',
      'Core PHP & MySQL submission backend',
    ],
  },
  {
    id: 'pccvisas',
    index: '12',
    name: 'PCCVisas',
    sector: 'Immigration Services • Laravel & Dynamic SEO',
    stackGroup: 'Laravel',
    urlLabel: 'www.pccvisas.com',
    liveUrl: 'https://www.pccvisas.com/',
    image: '/screenshots/pccvisas.png',
    screenshots: [
      {
        label: 'Live Website',
        image: '/screenshots/pccvisas.png',
        sourceUrl: 'https://www.pccvisas.com/',
      },
    ],
    overview:
      'Visa consultancy platform updated in Laravel with refreshed UI design, content updates, and fully dynamic SEO meta titles and descriptions.',
    businessRequirements:
      'Modernize the website design and service content while making meta tags and descriptions dynamically configurable across all pages.',
    technicalImplementation:
      'Updated Laravel Blade views, Bootstrap components, and MySQL content tables to inject dynamic page-level meta titles and descriptions.',
    responsibilities: [
      'Updated Laravel UI design and visa service content.',
      'Built dynamic meta title and description management across all pages.',
      'Maintained MySQL, HTML, Bootstrap, and JS components.',
    ],
    technologies: ['Laravel', 'MySQL', 'HTML5', 'Bootstrap', 'JavaScript'],
    keyFunctionality: [
      'Updated visa consultancy UI and content',
      'Fully dynamic SEO meta titles and descriptions across all pages',
      'Responsive Bootstrap & Laravel frontend',
    ],
  },
  {
    id: 'beautifulschools',
    index: '13',
    name: 'Beautiful Schools UK',
    sector: 'UK Venue Directory • WordPress Upgrades & CPT Blocks',
    stackGroup: 'WordPress',
    urlLabel: 'beautifulschools.co.uk',
    liveUrl: 'http://beautifulschools.co.uk/',
    image: '/screenshots/beautifulschools.png',
    screenshots: [
      {
        label: 'Live Venue Directory',
        image: '/screenshots/beautifulschools.png',
        sourceUrl: 'http://beautifulschools.co.uk/',
      },
    ],
    overview:
      'UK school venue directory upgraded across PHP and MySQL versions with custom WordPress blocks for Custom Post Types (CPT) and input validations.',
    businessRequirements:
      'Upgrade outdated PHP/MySQL runtime versions, build custom WordPress blocks for CPT listings, and enforce data validations.',
    technicalImplementation:
      'Executed PHP and MySQL version upgrades, authored custom WordPress blocks bound to Custom Post Types, and added validation logic.',
    responsibilities: [
      'Upgraded WordPress production PHP and MySQL versions safely.',
      'Built custom WordPress blocks for Custom Post Types (CPT).',
      'Added validation rules across forms and listing workflows.',
    ],
    technologies: ['WordPress', 'PHP', 'MySQL', 'Custom Post Types', 'Custom Blocks'],
    keyFunctionality: [
      'PHP and MySQL version modernization',
      'Custom WordPress blocks for CPT management',
      'Form and listing validation enhancements',
    ],
  },
  {
    id: 'careplus',
    index: '14',
    name: 'CarePlus Services',
    sector: 'Healthcare & Services • Custom WordPress Build',
    stackGroup: 'WordPress',
    urlLabel: 'careplusservices.in',
    liveUrl: 'https://careplusservices.in/',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    overview:
      'Complete corporate services website designed and built from scratch using WordPress and MySQL.',
    businessRequirements:
      'Launch a full service website from scratch with clean navigation, service descriptions, and customer contact capabilities.',
    technicalImplementation:
      'Built the full WordPress theme layout, page hierarchy, and MySQL-backed content structure from scratch.',
    responsibilities: [
      'Created the entire website from scratch on WordPress and MySQL.',
      'Configured responsive layouts and service enquiry pages.',
    ],
    technologies: ['WordPress', 'MySQL', 'PHP', 'HTML5', 'CSS3'],
    keyFunctionality: [
      'Complete website built from scratch',
      'Responsive WordPress service pages',
      'MySQL-backed content management',
    ],
  },
  {
    id: 'doshcapital',
    index: '15',
    name: 'Dosh Capital',
    sector: 'Financial Services • Responsive Design & Speed',
    stackGroup: 'WordPress',
    urlLabel: 'doshcapital.com.au',
    liveUrl: 'http://doshcapital.com.au/',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    overview:
      'Australian capital advisory WordPress site enhanced with new page designs, layout updates, mobile responsiveness fixes, and page speed optimization.',
    businessRequirements:
      'Refresh visual page designs, fix responsive layout issues across viewports, and accelerate site loading performance.',
    technicalImplementation:
      'Designed and updated WordPress templates, refined responsive CSS breakpoints, and tuned asset delivery for faster load times.',
    responsibilities: [
      'Created new page designs and updated existing page layouts.',
      'Improved mobile and tablet responsiveness across templates.',
      'Executed WordPress page speed optimizations.',
    ],
    technologies: ['WordPress', 'MySQL', 'Responsive Design', 'Page Speed Optimization'],
    keyFunctionality: [
      'Custom page design creation and visual updates',
      'Cross-device responsive layout engineering',
      'Improved Core Web Vitals and load speed',
    ],
  },
  {
    id: 'regrowhaircentre',
    index: '16',
    name: 'Regrow Hair Centre',
    sector: 'E-Commerce • Shopify Speed & Storefront UX',
    stackGroup: 'Shopify',
    urlLabel: 'shop.regrowhaircentre.com',
    liveUrl: 'https://shop.regrowhaircentre.com/',
    image: '/screenshots/regrowhaircentre.png',
    screenshots: [
      {
        label: 'Live Shopify Store',
        image: '/screenshots/regrowhaircentre.png',
        sourceUrl: 'https://shop.regrowhaircentre.com/',
      },
    ],
    overview:
      'Shopify e-commerce storefront optimized for page speed, enhanced navigation menus/subscriptions, and clean visual presentation.',
    businessRequirements:
      'Improve storefront speed scores and refine navigation menus, subscription sections, and product presentation.',
    technicalImplementation:
      'Streamlined Shopify Liquid templates and asset loading while customizing menu structures, subscription blocks, and theme styling.',
    responsibilities: [
      'Optimized Shopify storefront page speed and asset delivery.',
      'Worked on navigation menus, subscription sections, and storefront design.',
    ],
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS3', 'Speed Optimization'],
    keyFunctionality: [
      'Faster Shopify page load performance',
      'Enhanced navigation menus and subscription UX',
      'Refined storefront theme design',
    ],
  },
  {
    id: 'naturcontact',
    index: '17',
    name: 'NaturContact Barefoot Shoes',
    sector: 'E-Commerce • Shopify Filtering & Design',
    stackGroup: 'Shopify',
    urlLabel: 'naturcontact.com',
    liveUrl: 'https://naturcontact.com/',
    image: '/screenshots/naturcontact-catalog.png',
    screenshots: [
      {
        label: 'Collection Filter View',
        image: '/screenshots/naturcontact-catalog.png',
        sourceUrl: 'https://naturcontact.com/collections/all',
      },
      {
        label: 'Storefront Home',
        image: '/screenshots/naturcontact.png',
        sourceUrl: 'https://naturcontact.com/',
      },
    ],
    overview:
      'Barefoot footwear Shopify storefront enhanced with collection product filtering and storefront UI design improvements.',
    businessRequirements:
      'Help customers quickly filter barefoot shoe collections by attributes while elevating the visual storefront design.',
    technicalImplementation:
      'Customized Shopify collection filtering logic and refined product catalog and storefront UI styling.',
    responsibilities: [
      'Implemented and refined product collection filtering on Shopify.',
      'Delivered storefront and catalog UI design enhancements.',
    ],
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS3', 'Product Filtering'],
    keyFunctionality: [
      'Interactive Shopify product collection filtering',
      'Refined catalog card and storefront UI design',
      'Responsive shopping experience',
    ],
  },
];

export const ENT_EXPERIENCE: CorporateTimelineItem[] = [
  {
    id: 'codelink',
    type: 'work',
    organization: 'Codelink Infotech',
    role: 'Web Developer',
    duration: '2025 — Present',
    location: 'Surat, Gujarat',
    summary:
      'Architecting full-stack web applications, REST APIs, n8n workflow automations, and custom Shopify/WordPress e-commerce platforms.',
    responsibilities: [
      'Architect and deploy scalable web apps and REST APIs utilizing Laravel, Node.js, and React.',
      'Engineered automated workflows with n8n and integrated AI APIs for intelligent data processing.',
      'Developed bespoke Shopify and WordPress storefronts with custom Liquid/PHP and Payment Gateways.',
      'Optimized MySQL & MongoDB operations and managed deployments on Nginx, Apache, and cPanel/hPanel.',
    ],
    technologies: ['Laravel', 'Node.js', 'React.js', 'n8n', 'Shopify', 'WordPress', 'MySQL', 'MongoDB'],
  },
  {
    id: 'softnoesis',
    type: 'work',
    organization: 'Softnoesis Private Limited',
    role: 'Web Developer',
    duration: '2024 — 2025',
    location: 'Surat, Gujarat',
    summary:
      'Modernized enterprise platforms to CodeIgniter 4 and Laravel while delivering OAuth 2.0 integrations, queue workers, and MySQL stored procedures.',
    responsibilities: [
      'Modernized enterprise platforms to CodeIgniter 4 and Laravel, streamlining database queries and load speed.',
      'Built secure RESTful APIs with OAuth 2.0 and webhook synchronization for Slack, Jira, and Monday.com.',
      'Implemented asynchronous Laravel queue workers and background jobs for real-time transactional alerts.',
      'Designed high-concurrency MySQL stored procedures, complex query tuning, and automated analytical reports.',
    ],
    technologies: ['CodeIgniter 4', 'Laravel', 'PHP', 'MySQL Stored Procedures', 'OAuth 2.0', 'React.js'],
  },
  {
    id: 'mca',
    type: 'education',
    organization: 'Gujarat Technological University (GTU)',
    role: 'Master of Computer Application (MCA)',
    duration: '2022 — 2024',
    location: 'Gujarat, India',
    summary:
      'Advanced specialization in software architecture, modern web frameworks, database engineering, and scalable systems.',
    responsibilities: [
      'Completed postgraduate degree focusing on software architecture, Laravel, JavaScript, and database systems.',
    ],
    technologies: ['Software Architecture', 'Laravel', 'JavaScript', 'Database Engineering'],
  },
  {
    id: 'bca',
    type: 'education',
    organization: 'Veer Narmad South Gujarat University (VNSGU)',
    role: 'Bachelor of Computer Application (BCA)',
    duration: '2019 — 2022',
    location: 'Surat, Gujarat',
    summary:
      'Core foundation in Object-Oriented PHP, data structures, relational databases, algorithms, and web programming.',
    responsibilities: [
      'Established foundational expertise in OOP PHP, relational DBMS, data structures, and web standards.',
    ],
    technologies: ['OOP PHP', 'MySQL', 'Data Structures', 'Algorithms'],
  },
];
