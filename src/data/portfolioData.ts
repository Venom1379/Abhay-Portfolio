export interface ProductFlow {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  endpointHint: string;
  layers: Array<{
    stage: string;
    name: string;
    detail: string;
    status: string;
  }>;
}

export interface ProjectScreenshot {
  label: string;
  image: string;
  sourceUrl: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  name: string;
  category: string;
  stackGroup: 'Laravel' | 'CodeIgniter' | 'React / Node' | 'WordPress' | 'Shopify' | 'Core PHP';
  featured?: boolean;
  browserUrl: string;
  liveUrl: string;
  extensionUrl?: string;
  image: string;
  screenshots?: ProjectScreenshot[];
  uiModuleLabel: string;
  uiModuleMetrics: Array<{ label: string; value: string }>;
  businessProblem: string;
  technicalSolution: string;
  contribution: string;
  technologies: string[];
  keyFeatures: string[];
  endpointHint: string;
}

export interface CapabilityPillar {
  id: string;
  index: string;
  title: string;
  microTag: string;
  summary: string;
  skills: Array<{ name: string; role: string }>;
}

export interface ExperienceItem {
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

export const PROFILE = {
  name: 'Abhay Patel',
  initials: 'AP',
  concept: 'Web Developer',
  role: 'PHP, Laravel & Full-Stack Engineer',
  headlineTop: 'Abhay Patel',
  headlineBottom: 'Web Developer.',
  introduction:
    "I'm Abhay Patel — a Web Developer with 2.5+ years of production experience building scalable PHP, Laravel, CodeIgniter 3 & 4, Node.js, React, and MySQL web applications. Open to full-time Web Developer and Backend Engineer roles.",
  location: 'Surat, Gujarat, India',
  email: 'abhaypatel07578@gmail.com',
  phoneDisplay: '+91 9106559022',
  phoneRaw: '9106559022',
  whatsappUrl:
    'https://wa.me/919106559022?text=Hello%20Abhay,%20I%20saw%20your%20Web%20Developer%20portfolio%20and%20would%20like%20to%20connect%20regarding%20a%20role.',
  coreFocus: [
    'PHP & Laravel',
    'CodeIgniter 3 & 4',
    'Node.js',
    'React & Next.js',
    'MySQL & MongoDB',
    'REST APIs & OAuth 2.0',
    'Shopify & Liquid',
    'n8n Automation',
  ],
};

export const PRODUCT_FLOWS: ProductFlow[] = [
  {
    id: 'booking-system',
    index: '01',
    label: 'Booking & Waitlist',
    title: 'Capacity-Locked Reservation Flow',
    description:
      'Connects responsive booking interfaces directly to transactional MySQL locks, automatic waiting-list queueing, and asynchronous notification workers.',
    endpointHint: 'POST /api/bookings -> 201',
    layers: [
      {
        stage: 'Interface Layer',
        name: 'Booking Storefront',
        detail: 'Live slot selection, seat count & instant status feedback',
        status: 'Web UI',
      },
      {
        stage: 'Application & API',
        name: 'Laravel Booking Engine',
        detail: 'FormRequest validation & capacity verification under lock',
        status: 'Validated',
      },
      {
        stage: 'Database Layer',
        name: 'MySQL Transaction',
        detail: 'Atomic seat deduction or automatic waiting-list entry',
        status: 'ACID Safe',
      },
      {
        stage: 'Background Jobs',
        name: 'Queue & Notification',
        detail: 'Async email & SMS confirmation or promotion alerts',
        status: 'Dispatched',
      },
    ],
  },
  {
    id: 'artist-workflow',
    index: '02',
    label: 'Artist Approval',
    title: 'Registration & Multi-Stage Review',
    description:
      'Guides applicants from registration through structured portfolio screening, reviewer approvals, and automated status updates.',
    endpointHint: 'PATCH /api/applications/{id} -> 200',
    layers: [
      {
        stage: 'Onboarding UI',
        name: 'Registration Portal',
        detail: 'Structured artist profile, category & portfolio submission',
        status: 'Submitted',
      },
      {
        stage: 'Review Engine',
        name: 'Laravel Approval Workflow',
        detail: 'Role-based reviewer screening & decision state transitions',
        status: 'Reviewed',
      },
      {
        stage: 'Data Integrity',
        name: 'Relational MySQL Schema',
        detail: 'Linked artist profiles, categories & audit review history',
        status: 'Persisted',
      },
      {
        stage: 'Communications',
        name: 'Status Notification',
        detail: 'Automated approval & feedback notifications to applicants',
        status: 'Delivered',
      },
    ],
  },
  {
    id: 'shopify-sync',
    index: '03',
    label: 'Shopify & Automation',
    title: 'Storefront to Warehouse Sync',
    description:
      'Bridges bespoke Shopify Liquid storefronts with external warehouse inventory and CRM pipelines via Shopify Admin APIs and n8n webhooks.',
    endpointHint: 'POST /webhooks/orders-create -> 202',
    layers: [
      {
        stage: 'Storefront UI',
        name: 'Shopify Liquid Theme',
        detail: 'Custom catalog sections, dynamic filtering & Ajax cart',
        status: 'Storefront',
      },
      {
        stage: 'Event Trigger',
        name: 'Shopify Webhook',
        detail: 'Signed order & inventory event payload emitted',
        status: 'HMAC OK',
      },
      {
        stage: 'Orchestration',
        name: 'n8n Workflow Hub',
        detail: 'JSON normalization, routing & retry-safe error alerting',
        status: 'Automated',
      },
      {
        stage: 'External Systems',
        name: 'Warehouse & CRM',
        detail: 'Live stock reconciliation & Slack operational alerts',
        status: 'Synced',
      },
    ],
  },
  {
    id: 'telemetry-oauth',
    index: '04',
    label: 'API & OAuth Sync',
    title: 'Telemetry & Issue Tracker Bridge',
    description:
      'Captures web and mobile bug diagnostics via SDK and Chrome Extension, then dispatches tickets into Jira, Slack, and Monday.com.',
    endpointHint: 'POST /api/telemetry/dispatch -> 200',
    layers: [
      {
        stage: 'Capture Layer',
        name: 'SDK & Chrome Extension',
        detail: 'Annotated screenshot capture & crash session metadata',
        status: 'Captured',
      },
      {
        stage: 'Auth & Security',
        name: 'OAuth 2.0 Token Vault',
        detail: 'Scoped workspace access & automatic token refresh',
        status: 'Authorized',
      },
      {
        stage: 'Database Layer',
        name: 'MySQL Stored Procedures',
        detail: 'High-volume telemetry indexing & fast lookup queries',
        status: 'Indexed',
      },
      {
        stage: 'Integrations',
        name: 'Jira, Slack & Monday',
        detail: 'Bidirectional ticket creation & team channel updates',
        status: 'Connected',
      },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'shakebug',
    index: '01',
    name: 'Shakebug SDK & Chrome Extension',
    category: 'CodeIgniter 3 & PHP • Bug Telemetry & Extension',
    stackGroup: 'CodeIgniter',
    featured: true,
    browserUrl: 'www.shakebug.com',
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
        label: 'SaaS Pricing & Plans',
        image: '/screenshots/shakebug-product.png',
        sourceUrl: 'https://www.shakebug.com/pricing',
      },
    ],
    uiModuleLabel: 'Crash Telemetry & Extension',
    uiModuleMetrics: [
      { label: 'Database', value: 'Stored Procs' },
      { label: 'Extension', value: 'Chrome Store' },
    ],
    businessProblem:
      'Engineering and QA teams needed faster crash telemetry queries, bug fixes across core dashboard modules, and a browser-based screen recorder to capture visual bug reports directly from web apps.',
    technicalSolution:
      'Built new feature modules in CodeIgniter 3 and PHP, optimized slow MySQL queries with stored procedures, resolved production bugs, and engineered the Screen Recorder with Bug Reports Google Chrome Extension.',
    contribution:
      'Created new telemetry modules, boosted query execution speed via MySQL stored procedures, fixed critical platform bugs, and built the published Chrome Extension.',
    technologies: [
      'CodeIgniter 3',
      'PHP',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'jQuery',
      'MySQL',
      'Stored Procedures',
    ],
    keyFeatures: [
      'Built new platform modules & resolved core production bugs',
      'Accelerated analytics and crash lookups using MySQL stored procedures',
      'Developed Screen Recorder with Bug Reports Chrome Extension on Chrome Web Store',
    ],
    endpointHint: 'CALL sp_fetch_bug_telemetry()',
  },
  {
    id: 'tnca',
    index: '02',
    name: 'Tamil Nadu Cricket Association (TNCA)',
    category: 'CodeIgniter 4 • Booking, Camps & Migration',
    stackGroup: 'CodeIgniter',
    featured: true,
    browserUrl: '15.207.253.45/tncaodms/public',
    liveUrl: 'http://15.207.253.45/tncaodms/public/',
    image:
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
    uiModuleLabel: 'Slots & Camp Management',
    uiModuleMetrics: [
      { label: 'Upgrade', value: 'CI 1 -> CI 4' },
      { label: 'Database', value: 'MySQL Stored Procs' },
    ],
    businessProblem:
      'The association relied on legacy CodeIgniter 1 and Angular code that slowed down calendar slot booking, admin status updates, and multi-session coaching camp coordination.',
    technicalSolution:
      'Converted the platform from CodeIgniter 1 to CodeIgniter 4 and removed legacy Angular code, delivering calendar slot bookings with automated emails and a multi-session camp allocation module backed by MySQL stored procedures.',
    contribution:
      'Led the CI 1-to-CI 4 migration, removed Angular dependencies, and built the calendar booking, email notification, and camp session allocation modules.',
    technologies: [
      'CodeIgniter 4',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'jQuery',
      'MySQL',
      'Stored Procedures',
    ],
    keyFeatures: [
      'Calendar slot booking with admin status updates & automated user email alerts',
      'Camp module to allocate players/officials and manage net practice & bowling sessions',
      'Full migration from CodeIgniter 1 to CodeIgniter 4 with Angular code removed',
    ],
    endpointHint: 'CALL sp_manage_camp_slots()',
  },
  {
    id: 'rmt',
    index: '03',
    name: 'Reserve My Table (RMT)',
    category: 'Laravel & WordPress • Restaurant Seat Booking',
    stackGroup: 'Laravel',
    featured: true,
    browserUrl: 'www.reservemytable.com.au',
    liveUrl: 'https://www.reservemytable.com.au/',
    image: '/screenshots/reservemytable.png',
    screenshots: [
      {
        label: 'Live Website',
        image: '/screenshots/reservemytable.png',
        sourceUrl: 'https://www.reservemytable.com.au/',
      },
    ],
    uiModuleLabel: 'Seat Reservation Engine',
    uiModuleMetrics: [
      { label: 'Backend', value: 'Laravel + MySQL' },
      { label: 'Frontend', value: 'WordPress' },
    ],
    businessProblem:
      'Hospitality venues needed a smoother customer-facing reservation flow so diners could reliably book seats online across partner restaurants.',
    technicalSolution:
      'Updated core reservation modules and online seat-booking workflows across the Laravel backend, MySQL database, and WordPress storefront integration.',
    contribution:
      'Updated the reservation module and customer booking workflow enabling real-time online seat reservations through ReserveMyTable.',
    technologies: ['Laravel', 'WordPress', 'HTML5', 'MySQL', 'PHP', 'REST APIs'],
    keyFeatures: [
      'Customer online seat reservation flow across partner restaurants',
      'Updated Laravel booking module synced with WordPress views',
      'Conflict-free table and time-slot validation in MySQL',
    ],
    endpointHint: 'POST /api/reservations/book',
  },
  {
    id: 'nomadwear',
    index: '04',
    name: 'NomadWear',
    category: 'Laravel & n8n • Fashion Delivery & Pricing',
    stackGroup: 'Laravel',
    featured: true,
    browserUrl: 'nomadwear.ae',
    liveUrl: 'https://nomadwear.ae/',
    image: '/screenshots/nomadwear.png',
    screenshots: [
      {
        label: 'Live Storefront',
        image: '/screenshots/nomadwear.png',
        sourceUrl: 'https://nomadwear.ae/',
      },
    ],
    uiModuleLabel: 'Delivery & n8n Automation',
    uiModuleMetrics: [
      { label: 'Pricing', value: 'COD / Prepaid' },
      { label: 'Workflows', value: 'n8n + WhatsApp' },
    ],
    businessProblem:
      'Same-day fashion delivery operations required formal brand-to-Nomad legal agreements, flexible COD/prepaid delivery pricing, and automated customer address and OTP verification.',
    technicalSolution:
      'Built Laravel legal agreement and dynamic delivery pricing modules alongside refreshed UI designs and n8n automations for email address updates and WhatsApp verification codes.',
    contribution:
      'Developed the Brand Agreement and dynamic COD/Prepaid pricing modules, updated designs, and engineered n8n workflows for email & WhatsApp verification.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'n8n', 'WhatsApp API', 'Email Workflows'],
    keyFeatures: [
      'Brand & Nomad legal agreement management module',
      'Dynamic delivery pricing engine for COD and prepaid orders',
      'n8n automation for email address updates & WhatsApp verification codes',
    ],
    endpointHint: 'POST /webhooks/n8n/whatsapp-otp',
  },
  {
    id: 'yallaexplore',
    index: '05',
    name: 'YallaExplore',
    category: 'Laravel & AI • Conversational Trip Planner',
    stackGroup: 'Laravel',
    featured: true,
    browserUrl: 'yallaexplore.com',
    liveUrl: 'http://yallaexplore.com/',
    image: '/screenshots/yallaexplore.png',
    screenshots: [
      {
        label: 'Live AI Trip Planner',
        image: '/screenshots/yallaexplore.png',
        sourceUrl: 'http://yallaexplore.com/',
      },
    ],
    uiModuleLabel: 'AI Itinerary Engine',
    uiModuleMetrics: [
      { label: 'Core', value: 'Laravel + MySQL' },
      { label: 'AI Flow', value: 'Chat Q&A' },
    ],
    businessProblem:
      'Travelers wanted personalized, day-by-day trip itineraries generated automatically from quick preferences or interactive conversations rather than static travel packages.',
    technicalSolution:
      'Integrated AI trip generation pipelines in Laravel and MySQL supporting both selection-based trip creation and interactive AI Q&A chat that compiles custom itineraries.',
    contribution:
      'Implemented AI integration for preference-based trip generation and built the conversational Q&A itinerary builder.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'AI APIs', 'JavaScript'],
    keyFeatures: [
      'AI trip generation driven by user destination, date, and traveler selections',
      'Interactive Q&A AI chat that builds tailored itineraries from answers',
      'Persisted trip plans and user itinerary management in MySQL',
    ],
    endpointHint: 'POST /api/ai/generate-itinerary',
  },
  {
    id: 'eroster',
    index: '06',
    name: 'Eroster Workforce Platform',
    category: 'React & Node.js • Facial Attendance & Shifts',
    stackGroup: 'React / Node',
    featured: true,
    browserUrl: 'eroster.com.au',
    liveUrl: 'https://eroster.com.au/',
    image: '/screenshots/eroster.png',
    screenshots: [
      {
        label: 'Live Platform',
        image: '/screenshots/eroster.png',
        sourceUrl: 'https://eroster.com.au/',
      },
    ],
    uiModuleLabel: 'Biometric Rostering',
    uiModuleMetrics: [
      { label: 'Stack', value: 'React + Node.js' },
      { label: 'Auth', value: 'Face Verify' },
    ],
    businessProblem:
      'Shift-driven businesses needed a single rostering system built from scratch with verifiable worker time-in tracking to prevent buddy punching.',
    technicalSolution:
      'Engineered a full-stack React, Node.js, and MySQL rostering application from scratch featuring shift scheduling, facial verification, and a worker time-in attendance module.',
    contribution:
      'Built the roster application from the ground up including React scheduling views, Node.js APIs, facial verification, and time-in tracking.',
    technologies: ['React.js', 'Node.js', 'MySQL', 'Facial Verification', 'REST APIs'],
    keyFeatures: [
      'End-to-end workforce rostering platform built from scratch',
      'Facial verification integrated with worker time-in attendance module',
      'Real-time shift tracking backed by Node.js and MySQL',
    ],
    endpointHint: 'POST /api/attendance/time-in',
  },
  {
    id: 'peoplo',
    index: '07',
    name: 'Peoplo',
    category: 'Laravel, React & WordPress • PM & Marketing',
    stackGroup: 'Laravel',
    browserUrl: 'peoplo.io',
    liveUrl: 'http://peoplo.io/',
    image: '/screenshots/peoplo.png',
    screenshots: [
      {
        label: 'Marketing Homepage',
        image: '/screenshots/peoplo.png',
        sourceUrl: 'http://peoplo.io/',
      },
      {
        label: 'Pricing & Modules',
        image: '/screenshots/peoplo-pricing.png',
        sourceUrl: 'https://peoplo.io/pricing',
      },
    ],
    uiModuleLabel: 'Tasks & Marketing Speed',
    uiModuleMetrics: [
      { label: 'Modules', value: 'Tasks & Milestones' },
      { label: 'Optimization', value: 'Page Speed' },
    ],
    businessProblem:
      'Peoplo needed structured project task and milestone management modules inside its product alongside a fast, redesigned marketing presence.',
    technicalSolution:
      'Built project task and milestone modules across Laravel, React, and MySQL while designing, maintaining, and speed-optimizing the WordPress marketing site.',
    contribution:
      'Developed project task/milestone modules, created the Peoplo marketing site design, maintained production, and improved marketing page speed.',
    technologies: ['Laravel', 'WordPress', 'React.js', 'MySQL', 'Page Speed Optimization'],
    keyFeatures: [
      'Project management modules for tasks and milestone tracking',
      'Custom Peoplo marketing website design and ongoing maintenance',
      'Marketing site page speed and asset performance optimization',
    ],
    endpointHint: 'POST /api/projects/{id}/milestones',
  },
  {
    id: 'tgdtculture',
    index: '08',
    name: 'TGDT Culture (Telangana Artist Portal)',
    category: 'Laravel • Government Artist Registration',
    stackGroup: 'Laravel',
    browserUrl: 'tgdtculture.com',
    liveUrl: 'https://tgdtculture.com/',
    image: '/screenshots/tgdtculture.png',
    screenshots: [
      {
        label: 'Live Government Portal',
        image: '/screenshots/tgdtculture.png',
        sourceUrl: 'https://tgdtculture.com/',
      },
    ],
    uiModuleLabel: 'Artist Onboarding Portal',
    uiModuleMetrics: [
      { label: 'Build', value: 'From Scratch' },
      { label: 'Stack', value: 'Laravel + MySQL' },
    ],
    businessProblem:
      'Cultural administrators needed a dedicated digital portal for Telangana artists to register online, submit artform details, and participate in official cultural events.',
    technicalSolution:
      'Built the complete Laravel and MySQL registration portal from scratch with artist onboarding forms, artform categorization, and event participant management.',
    contribution:
      'Architected and built the entire website from scratch for Telangana artist registration and event participation.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    keyFeatures: [
      'Complete Telangana artist registration portal built from scratch',
      'Event participant onboarding and artform classification',
      'Admin verification and structured MySQL records',
    ],
    endpointHint: 'POST /api/artists/register',
  },
  {
    id: 'ravindrabharathi',
    index: '09',
    name: 'Ravindrabharathi Auditorium',
    category: 'Laravel • Event Slot Booking & Reporting',
    stackGroup: 'Laravel',
    browserUrl: 'ravindrabharathi.online',
    liveUrl: 'https://ravindrabharathi.online/',
    image:
      'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80',
    uiModuleLabel: 'Venue Slot & Payments',
    uiModuleMetrics: [
      { label: 'Build', value: 'From Scratch' },
      { label: 'Payments', value: 'Manual Verify' },
    ],
    businessProblem:
      'Event organizers and venue admins needed an online portal to book auditorium event slots, monitor approval statuses, reconcile manual payments, and export reports.',
    technicalSolution:
      'Built the complete Laravel booking platform from scratch featuring event slot scheduling, real-time status tracking, manual payment workflows, and reporting tools.',
    contribution:
      'Built the entire website from scratch covering slot booking, status tracking, manual payment verification, and operational reports.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'Reports'],
    keyFeatures: [
      'End-to-end event slot booking and availability calendar',
      'Live booking status tracking for organizers and admins',
      'Manual payment verification workflow and downloadable reports',
    ],
    endpointHint: 'POST /api/events/slots/book',
  },
  {
    id: 'clickbidtravel',
    index: '10',
    name: 'ClickBidTravel',
    category: 'Core PHP • Vacation Rental Marketplace',
    stackGroup: 'Core PHP',
    browserUrl: 'clickbidtravel.com',
    liveUrl: 'http://clickbidtravel.com/',
    image: '/screenshots/clickbidtravel.png',
    screenshots: [
      {
        label: 'Live Marketplace',
        image: '/screenshots/clickbidtravel.png',
        sourceUrl: 'http://clickbidtravel.com/',
      },
    ],
    uiModuleLabel: 'Maps, Check-in & Payouts',
    uiModuleMetrics: [
      { label: 'Roles', value: 'Owner / Guest / Admin' },
      { label: 'Stack', value: 'Core PHP' },
    ],
    businessProblem:
      'A vacation rental marketplace needed redesigned pages, map-based discovery, and unified reservation, check-in, and payout workflows for property owners, guests, and admins.',
    technicalSolution:
      'Designed new frontend pages in Core PHP, integrated interactive location maps, and built reservation, check-in, and payout management flows across all three user roles.',
    contribution:
      'Created new design pages, integrated interactive maps, and built reservation, check-in, and payout features for owners, guests, and admins.',
    technologies: ['Core PHP', 'MySQL', 'JavaScript', 'Maps API', 'HTML5', 'CSS3'],
    keyFeatures: [
      'New marketplace UI pages with interactive property map integration',
      'Complete reservation and guest check-in workflow',
      'Role-based payout management for property owners and admins',
    ],
    endpointHint: 'POST /reservations/checkin.php',
  },
  {
    id: 'vdac',
    index: '11',
    name: 'VDAC — Vietnam Digital Arrival Card',
    category: 'React & Core PHP • Travel Arrival Portal',
    stackGroup: 'React / Node',
    browserUrl: 'vdac-portal-frontend.vercel.app',
    liveUrl: 'https://vdac-portal-frontend.vercel.app/',
    image: '/screenshots/vdac.png',
    screenshots: [
      {
        label: 'Live Arrival Form Portal',
        image: '/screenshots/vdac.png',
        sourceUrl: 'https://vdac-portal-frontend.vercel.app/',
      },
    ],
    uiModuleLabel: 'Travel Declaration UI',
    uiModuleMetrics: [
      { label: 'Frontend', value: 'React.js' },
      { label: 'Backend', value: 'Core PHP + MySQL' },
    ],
    businessProblem:
      'International travelers arriving in Vietnam needed a fast, guided digital arrival form to submit personal and travel details before immigration.',
    technicalSolution:
      'Created a multi-step React travel declaration portal from scratch backed by Core PHP APIs and MySQL storage for structured arrival submissions.',
    contribution:
      'Built the full travel arrival card website from scratch using React, Core PHP, and MySQL.',
    technologies: ['React.js', 'Core PHP', 'MySQL', 'REST APIs', 'Form Validation'],
    keyFeatures: [
      'Guided multi-step digital arrival card form built from scratch',
      'Strict field validation for passport, phone, and traveler metadata',
      'Core PHP & MySQL backend storing verified arrival submissions',
    ],
    endpointHint: 'POST /api/arrival-card/submit.php',
  },
  {
    id: 'pccvisas',
    index: '12',
    name: 'PCCVisas',
    category: 'Laravel • Visa Portal & Dynamic SEO',
    stackGroup: 'Laravel',
    browserUrl: 'www.pccvisas.com',
    liveUrl: 'https://www.pccvisas.com/',
    image: '/screenshots/pccvisas.png',
    screenshots: [
      {
        label: 'Live Website',
        image: '/screenshots/pccvisas.png',
        sourceUrl: 'https://www.pccvisas.com/',
      },
    ],
    uiModuleLabel: 'Dynamic SEO & Content',
    uiModuleMetrics: [
      { label: 'Framework', value: 'Laravel + MySQL' },
      { label: 'SEO', value: 'Dynamic Meta' },
    ],
    businessProblem:
      'The visa consultancy portal needed a modernized UI, updated service content, and database-driven SEO meta titles and descriptions across every country and service page.',
    technicalSolution:
      'Refreshed the Laravel and Bootstrap templates, updated site content, and implemented dynamic meta tag and description rendering backed by MySQL.',
    contribution:
      'Updated the Laravel UI design and content and made meta titles and descriptions dynamic across the entire platform.',
    technologies: ['Laravel', 'MySQL', 'HTML5', 'Bootstrap', 'JavaScript'],
    keyFeatures: [
      'Redesigned responsive visa service & country search pages',
      'Dynamic database-driven meta titles and SEO descriptions across all routes',
      'CMS-managed visa checklists and news updates in MySQL',
    ],
    endpointHint: 'GET /visas/{country} -> Dynamic Meta',
  },
  {
    id: 'beautifulschools',
    index: '13',
    name: 'Beautiful Schools UK',
    category: 'WordPress • Upgrades, CPT Blocks & Validation',
    stackGroup: 'WordPress',
    browserUrl: 'beautifulschools.co.uk',
    liveUrl: 'http://beautifulschools.co.uk/',
    image: '/screenshots/beautifulschools.png',
    screenshots: [
      {
        label: 'Live Venue Directory',
        image: '/screenshots/beautifulschools.png',
        sourceUrl: 'http://beautifulschools.co.uk/',
      },
    ],
    uiModuleLabel: 'CPT Blocks & Upgrades',
    uiModuleMetrics: [
      { label: 'Platform', value: 'PHP & MySQL Upgrade' },
      { label: 'Editor', value: 'Custom CPT Blocks' },
    ],
    businessProblem:
      'The UK venue directory ran on outdated PHP/MySQL versions and lacked structured Custom Post Type Gutenberg blocks and enquiry input validations.',
    technicalSolution:
      'Upgraded the WordPress environment to modern PHP and MySQL versions, developed custom WordPress blocks tailored for CPTs, and added client/server validations.',
    contribution:
      'Upgraded PHP & MySQL versions, built custom WordPress CPT blocks, and implemented strict form and listing validations.',
    technologies: ['WordPress', 'PHP', 'MySQL', 'Custom Post Types', 'Gutenberg Blocks'],
    keyFeatures: [
      'Safe PHP & MySQL server version upgrade for WordPress production',
      'Custom WordPress blocks built specifically for school venue CPTs',
      'Enhanced enquiry and listing validation rules',
    ],
    endpointHint: 'register_block_type( "bs/school-cpt" )',
  },
  {
    id: 'careplus',
    index: '14',
    name: 'CarePlus Services',
    category: 'WordPress • Full Custom Website',
    stackGroup: 'WordPress',
    browserUrl: 'careplusservices.in',
    liveUrl: 'https://careplusservices.in/',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    uiModuleLabel: 'Scratch WordPress Build',
    uiModuleMetrics: [
      { label: 'Build', value: 'From Scratch' },
      { label: 'CMS', value: 'WordPress + MySQL' },
    ],
    businessProblem:
      'CarePlus Services needed a complete, trustworthy web presence built from scratch to showcase healthcare and support offerings and capture client enquiries.',
    technicalSolution:
      'Designed and developed the entire responsive WordPress and MySQL website from scratch with structured service pages and contact workflows.',
    contribution:
      'Built the entire website from scratch on WordPress and MySQL.',
    technologies: ['WordPress', 'MySQL', 'PHP', 'HTML5', 'CSS3'],
    keyFeatures: [
      'Complete custom WordPress website built from scratch',
      'Responsive service presentation & enquiry capture',
      'Structured MySQL content architecture',
    ],
    endpointHint: 'wp-json/wp/v2/pages',
  },
  {
    id: 'doshcapital',
    index: '15',
    name: 'Dosh Capital',
    category: 'WordPress • UI Design, Responsive & Speed',
    stackGroup: 'WordPress',
    browserUrl: 'doshcapital.com.au',
    liveUrl: 'http://doshcapital.com.au/',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    uiModuleLabel: 'Responsive & Speed Tuning',
    uiModuleMetrics: [
      { label: 'Design', value: 'Page Redesign' },
      { label: 'Metrics', value: 'Mobile + Speed' },
    ],
    businessProblem:
      'Australian financial services pages needed modern page layouts, consistent mobile responsiveness, and faster load times.',
    technicalSolution:
      'Created and updated WordPress page designs, resolved responsive layout breakpoints across devices, and optimized assets and caching for speed.',
    contribution:
      'Designed new pages, updated existing UI, fixed mobile responsiveness, and improved overall WordPress page load speed.',
    technologies: ['WordPress', 'MySQL', 'CSS3', 'Responsive Design', 'Speed Optimization'],
    keyFeatures: [
      'New landing page designs and updated brand layouts',
      'Cross-device responsive breakpoint polish',
      'Asset minification and page speed optimization',
    ],
    endpointHint: 'Core Web Vitals Optimization',
  },
  {
    id: 'regrowhaircentre',
    index: '16',
    name: 'Regrow Hair Centre',
    category: 'Shopify • Speed, Navigation & Storefront UI',
    stackGroup: 'Shopify',
    browserUrl: 'shop.regrowhaircentre.com',
    liveUrl: 'https://shop.regrowhaircentre.com/',
    image: '/screenshots/regrowhaircentre.png',
    screenshots: [
      {
        label: 'Live Shopify Store',
        image: '/screenshots/regrowhaircentre.png',
        sourceUrl: 'https://shop.regrowhaircentre.com/',
      },
    ],
    uiModuleLabel: 'Shopify Speed & UX',
    uiModuleMetrics: [
      { label: 'Platform', value: 'Shopify Liquid' },
      { label: 'Focus', value: 'Speed & Menus' },
    ],
    businessProblem:
      'The clinical haircare Shopify store needed faster page load speeds, cleaner mega-menu/subscription UX, and visual storefront refinements.',
    technicalSolution:
      'Optimized Liquid templates, script loading, and images for storefront speed while enhancing navigation menus, subscription flows, and theme styling.',
    contribution:
      'Improved Shopify page load speed and delivered custom menu, subscription, and storefront UI enhancements.',
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS3', 'Page Speed Optimization'],
    keyFeatures: [
      'Shopify storefront speed and render-blocking asset optimization',
      'Custom navigation menu and subscription section refinements',
      'Responsive e-commerce UI enhancements',
    ],
    endpointHint: 'GET /collections/best-sellers',
  },
  {
    id: 'naturcontact',
    index: '17',
    name: 'NaturContact Barefoot Shoes',
    category: 'Shopify • Product Filtering & Design',
    stackGroup: 'Shopify',
    browserUrl: 'naturcontact.com',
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
    uiModuleLabel: 'Catalog Filters & UI',
    uiModuleMetrics: [
      { label: 'Platform', value: 'Shopify Liquid' },
      { label: 'Feature', value: 'Dynamic Filters' },
    ],
    businessProblem:
      'Shoppers browsing 40+ barefoot footwear styles needed intuitive attribute filtering and cleaner storefront design across collection pages.',
    technicalSolution:
      'Implemented and refined Shopify collection filtering interactions and upgraded product grid and storefront design elements.',
    contribution:
      'Worked on Shopify collection filtering functionality and storefront UI design refinements.',
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS3', 'Collection Filters'],
    keyFeatures: [
      'Dynamic Shopify collection filtering for footwear attributes',
      'Enhanced product card & swatch presentation',
      'Responsive storefront design polish',
    ],
    endpointHint: 'GET /collections/all?filter',
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'backend',
    index: '01',
    title: 'Backend Engineering',
    microTag: 'MVC • Queues • Auth',
    summary:
      'Building maintainable server-side architectures, asynchronous job pipelines, and legacy-to-modern migrations.',
    skills: [
      { name: 'PHP (Core & OOP)', role: 'Strict MVC & service architecture' },
      { name: 'Laravel', role: 'Eloquent, FormRequests, Queues & Jobs' },
      { name: 'CodeIgniter 3 & 4', role: 'Legacy migrations & fast APIs' },
      { name: 'Node.js & Express', role: 'Async REST services & middleware' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend & Commerce',
    microTag: 'UI • SSR • Liquid',
    summary:
      'Translating product workflows into responsive web applications and tailored e-commerce storefronts.',
    skills: [
      { name: 'React.js & Next.js', role: 'Component UI, SSR & App Router' },
      { name: 'JavaScript (ES6+)', role: 'Async fetch, state & DOM UX' },
      { name: 'Shopify & Liquid', role: 'Custom themes, catalogs & Ajax cart' },
      { name: 'HTML5, CSS3 & Bootstrap', role: 'Responsive & accessible interfaces' },
    ],
  },
  {
    id: 'data-api',
    index: '03',
    title: 'Databases & APIs',
    microTag: 'SQL • NoSQL • OAuth',
    summary:
      'Designing normalized schemas, stored procedures, and secure API contracts built for concurrency.',
    skills: [
      { name: 'MySQL', role: 'Stored procedures, indexing & joins' },
      { name: 'MongoDB', role: 'Document schemas & aggregations' },
      { name: 'REST APIs & OAuth 2.0', role: 'Token lifecycles & clean contracts' },
      { name: 'Payment Gateways', role: 'Stripe, Razorpay & webhook verification' },
    ],
  },
  {
    id: 'automation-ops',
    index: '04',
    title: 'Automation & Delivery',
    microTag: 'n8n • CMS • Servers',
    summary:
      'Connecting business tools through event-driven automation and managing reliable production hosting.',
    skills: [
      { name: 'n8n & AI APIs', role: 'Webhook workflows & JSON ETL' },
      { name: 'WordPress', role: 'Custom themes, plugins & REST bridges' },
      { name: 'Git, GitHub & Postman', role: 'Version control & API testing' },
      { name: 'Nginx, Apache & cPanel', role: 'SSL, DNS & server deployment' },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'codelink',
    type: 'work',
    organization: 'Codelink Infotech',
    role: 'Web Developer',
    duration: '2025 — Present',
    location: 'Surat, Gujarat',
    summary:
      'Architecting scalable web applications, REST APIs, automated n8n workflows, and bespoke Shopify/WordPress storefronts.',
    responsibilities: [
      'Architect and deploy scalable web apps and REST APIs using Laravel, Node.js, and Next.js.',
      'Engineered automated workflows with n8n and integrated AI APIs for intelligent data processing.',
      'Developed bespoke Shopify and WordPress storefronts with custom Liquid/PHP and Payment Gateways.',
      'Optimized MySQL & MongoDB operations and managed deployments on Nginx, Apache, and cPanel/hPanel.',
    ],
    technologies: ['Laravel', 'Node.js', 'Next.js', 'n8n', 'Shopify', 'WordPress', 'MySQL', 'MongoDB'],
  },
  {
    id: 'softnoesis',
    type: 'work',
    organization: 'Softnoesis Private Limited',
    role: 'Web Developer',
    duration: '2024 — 2025',
    location: 'Surat, Gujarat',
    summary:
      'Modernized enterprise systems to CodeIgniter 4 and Laravel while building OAuth 2.0 integrations and high-concurrency MySQL procedures.',
    responsibilities: [
      'Modernized legacy PHP applications to CodeIgniter 4 and Laravel, streamlining query performance.',
      'Built secure RESTful APIs with OAuth 2.0 and webhook synchronization for Slack, Jira, and Monday.com.',
      'Implemented asynchronous Laravel queue workers and background jobs for real-time transactional alerts.',
      'Designed high-concurrency MySQL stored procedures, query tuning, and automated analytical reports.',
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
      'Postgraduate specialization in software architecture, modern web frameworks, database engineering, and scalable systems.',
    responsibilities: [
      'Focused on software architecture, JavaScript, modern PHP frameworks, Laravel, and database optimization.',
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
      'Undergraduate foundation in Object-Oriented PHP, data structures, relational databases, algorithms, and web programming.',
    responsibilities: [
      'Established core engineering foundations in OOP PHP, relational DBMS, algorithms, and web standards.',
    ],
    technologies: ['OOP PHP', 'Relational DBMS', 'Data Structures', 'Web Standards'],
  },
];
