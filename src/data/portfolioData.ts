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

export interface ProjectCaseStudy {
  id: string;
  index: string;
  name: string;
  category: string;
  browserUrl: string;
  image: string;
  uiModuleLabel: string;
  uiModuleMetrics: Array<{ label: string; value: string }>;
  businessProblem: string;
  technicalSolution: string;
  contribution: string;
  technologies: string[];
  keyFeatures: string[];
  endpointHint: string;
  githubUrl?: string;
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
  concept: 'Digital Product Architect',
  role: 'Web Developer & Backend Engineer',
  headlineTop: 'Digital Product',
  headlineBottom: 'Architect.',
  introduction:
    "I'm Abhay Patel — a Web Developer & Backend Engineer designing complete digital products, scalable Laravel and Node.js systems, seamless API integrations, and high-converting storefronts.",
  location: 'Surat, Gujarat, India',
  email: 'abhaypatel07578@gmail.com',
  phoneDisplay: '+91 9106559022',
  phoneRaw: '9106559022',
  whatsappUrl:
    'https://wa.me/919106559022?text=Hello%20Abhay,%20I%20viewed%20your%20Digital%20Product%20Architect%20portfolio.',
  githubUrl: 'https://github.com/Venom1379',
  linkedinUrl: 'https://linkedin.com',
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
    id: 'artist-management',
    index: '01',
    name: 'Artist Management Platform',
    category: 'Laravel • Registration & Approval System',
    browserUrl: 'artist-platform.internal/approvals',
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    uiModuleLabel: 'Approval Pipeline',
    uiModuleMetrics: [
      { label: 'Workflow', value: 'Multi-Stage Review' },
      { label: 'Core Engine', value: 'Laravel & MySQL' },
    ],
    businessProblem:
      'Event teams needed an organized system to onboard cultural artists, validate submissions, track reviewer decisions, and keep applicants informed.',
    technicalSolution:
      'Architected a Laravel and MySQL application featuring structured registration workflows, role-based approval stages, and automated status notifications.',
    contribution:
      'Designed the relational database schema, built registration & approval workflows, and integrated queued notifications.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'Queue Jobs', 'JavaScript'],
    keyFeatures: [
      'Structured artist onboarding & portfolio registration flow',
      'Multi-step reviewer approval system with audit history',
      'Automated applicant status notifications',
    ],
    endpointHint: 'PATCH /api/applications/{id}',
  },
  {
    id: 'theatre-booking',
    index: '02',
    name: 'Theatre Booking Platform',
    category: 'Laravel • Capacity & Waiting List Engine',
    browserUrl: 'theatre-booking.internal/showtimes',
    image:
      'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80',
    uiModuleLabel: 'Seat & Waitlist Engine',
    uiModuleMetrics: [
      { label: 'Concurrency', value: 'Locked Capacity' },
      { label: 'Fallback', value: 'Auto Waitlist' },
    ],
    businessProblem:
      'Venues required strict capacity control during concurrent ticket bookings, automatic waitlist enrollment for sold-out shows, and timely patron updates.',
    technicalSolution:
      'Built transactional seat capacity locking in Laravel and MySQL with automatic waiting-list queuing and queued booking/promotion notifications.',
    contribution:
      'Implemented capacity management transactions, waiting-list promotion logic, and asynchronous notification dispatch.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'DB Transactions', 'Queue Workers', 'JavaScript'],
    keyFeatures: [
      'Transactional seat capacity enforcement',
      'Automated waiting-list enrollment & promotion',
      'Instant booking & waitlist notification delivery',
    ],
    endpointHint: 'POST /api/showtimes/{id}/book',
  },
  {
    id: 'rmt',
    index: '03',
    name: 'Reserve My Table (RMT)',
    category: 'Laravel 10 • Australian Hospitality Booking',
    browserUrl: 'reservemytable.au/venues',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    uiModuleLabel: 'Multi-Venue Engine',
    uiModuleMetrics: [
      { label: 'Notifications', value: 'Queue Workers' },
      { label: 'Frontend', value: 'WordPress + API' },
    ],
    businessProblem:
      'Australian restaurant operators needed real-time table reservations across multiple venues with automated customer reminders that would not slow checkout.',
    technicalSolution:
      'Delivered a Laravel 10 booking backend with conflict-free slot checks, WordPress REST API integration, and async Queue workers for SMS/email alerts.',
    contribution:
      'Engineered multi-venue table availability, implemented Laravel Queue reminder jobs, and connected WordPress frontend views.',
    technologies: ['Laravel 10', 'MySQL', 'Queue Workers', 'WordPress API', 'Bootstrap', 'REST APIs'],
    keyFeatures: [
      'Real-time multi-restaurant table availability',
      'Asynchronous Laravel Queue SMS & email reminders',
      'WordPress frontend synced with Laravel REST APIs',
    ],
    endpointHint: 'POST /api/v1/reservations',
  },
  {
    id: 'tnca',
    index: '04',
    name: 'Tamil Nadu Cricket Association (TNCA)',
    category: 'CodeIgniter 4 • Enterprise Legacy Migration',
    browserUrl: 'tnca-platform.internal/camps',
    image:
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
    uiModuleLabel: 'Sports Administration',
    uiModuleMetrics: [
      { label: 'Upgrade', value: 'CI 1 -> CI 4' },
      { label: 'Database', value: 'MySQL Stored Procs' },
    ],
    businessProblem:
      'Legacy CodeIgniter 1 sports administration modules faced slow query times during player slot booking, camp scheduling, and analytical reporting.',
    technicalSolution:
      'Upgraded the platform to CodeIgniter 4 on PHP 8.x, moved heavy lookups into MySQL stored procedures, and built automated PDF/Excel report exports.',
    contribution:
      'Led CodeIgniter 1-to-4 migration, authored MySQL stored procedures, and delivered slot booking, camp ops, and reporting modules.',
    technologies: ['CodeIgniter 4', 'PHP 8.x', 'MySQL Stored Procedures', 'JavaScript', 'PDF/Excel Engine'],
    keyFeatures: [
      'Full platform migration from CodeIgniter 1 to CodeIgniter 4',
      'Player slot booking & coaching camp administration',
      'Automated PDF & Excel operational reporting',
    ],
    endpointHint: 'CALL sp_assign_player_slot()',
  },
  {
    id: 'shopify',
    index: '05',
    name: 'Shopify Storefront Development',
    category: 'Shopify Liquid • Product Catalog & Webhooks',
    browserUrl: 'shopify-build.store/collections',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    uiModuleLabel: 'Custom Commerce UI',
    uiModuleMetrics: [
      { label: 'Templating', value: 'Shopify Liquid' },
      { label: 'Sync', value: 'Admin Webhooks' },
    ],
    businessProblem:
      'Merchants needed customizable product catalog layouts, dynamic filtering, fast Ajax cart drawers, and external warehouse stock sync without app bloat.',
    technicalSolution:
      'Built schema-driven Shopify Liquid sections, ES6 JavaScript product filtering & slide-out Ajax cart, and Shopify Admin API warehouse webhooks.',
    contribution:
      'Crafted custom Liquid sections and product catalog templates, built Ajax cart UX, and wired webhook inventory sync.',
    technologies: ['Shopify', 'Liquid', 'JavaScript (ES6)', 'CSS3 / SCSS', 'Shopify Admin API'],
    keyFeatures: [
      'Modular schema-driven Liquid landing & catalog sections',
      'Dynamic product filtering & Ajax slide-out cart drawer',
      'Automated warehouse inventory sync via webhooks',
    ],
    endpointHint: 'POST /cart/add.js',
  },
  {
    id: 'shakebug',
    index: '06',
    name: 'Shakebug SDK & Chrome Extension',
    category: 'PHP / CodeIgniter 3 • OAuth & Telemetry',
    browserUrl: 'shakebug.io/telemetry',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    uiModuleLabel: 'Crash Telemetry Hub',
    uiModuleMetrics: [
      { label: 'Auth', value: 'OAuth 2.0' },
      { label: 'Sync', value: 'Jira / Slack / Monday' },
    ],
    businessProblem:
      'QA and engineering teams needed instant crash diagnostics, visual browser bug capture, and automated synchronization with external issue trackers.',
    technicalSolution:
      'Maintained the CodeIgniter 3 / Core PHP telemetry API with MySQL stored procedures, built a Chrome Extension reporter, and wired OAuth 2.0 webhooks.',
    contribution:
      'Developed bug & crash capture modules, built the Chrome Extension web reporter, and integrated Jira, Slack & Monday.com.',
    technologies: ['CodeIgniter 3', 'Core PHP', 'OAuth 2.0', 'MySQL Stored Procedures', 'Chrome Extension API'],
    keyFeatures: [
      'Real-time mobile & web crash telemetry capture',
      'Chrome Extension screenshot annotation & bug filing',
      'Bidirectional OAuth 2.0 sync with Jira, Slack & Monday.com',
    ],
    endpointHint: 'POST /webhooks/jira-sync',
    githubUrl: 'https://github.com/Venom1379',
  },
  {
    id: 'eroster',
    index: '07',
    name: 'Eroster Workforce Platform',
    category: 'React.js & Node.js • Facial Biometrics',
    browserUrl: 'eroster.internal/shifts',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    uiModuleLabel: 'Biometric Rostering',
    uiModuleMetrics: [
      { label: 'Frontend', value: 'React.js' },
      { label: 'Backend', value: 'Node.js & MySQL' },
    ],
    businessProblem:
      'Shift-based workplaces needed contactless attendance verification paired with interactive shift assignment and payroll timesheet exports.',
    technicalSolution:
      'Created a React.js scheduling interface powered by a Node.js/Express REST API, facial recognition clock-in verification, and an indexed MySQL schema.',
    contribution:
      'Built Express REST endpoints, integrated facial recognition auth APIs, and developed React shift management views.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Facial Recognition API', 'REST APIs'],
    keyFeatures: [
      'Touchless facial recognition attendance verification',
      'Interactive shift scheduling & leave approval views',
      'Multi-tier permissions & payroll attendance exports',
    ],
    endpointHint: 'POST /api/attendance/verify',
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
