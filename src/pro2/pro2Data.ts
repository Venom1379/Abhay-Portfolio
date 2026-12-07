export interface EnterpriseExpertiseCategory {
  id: string;
  index: string;
  title: string;
  domain: string;
  description: string;
  technologies: string[];
}

export interface EnterpriseProject {
  id: string;
  index: string;
  name: string;
  sector: string;
  urlLabel: string;
  image: string;
  overview: string;
  businessRequirements: string;
  technicalImplementation: string;
  responsibilities: string[];
  technologies: string[];
  keyFunctionality: string[];
  liveUrl?: string;
  githubUrl?: string;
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
  position: 'Web Developer | Backend Engineer',
  headline: 'Engineering Reliable Digital Solutions.',
  description:
    'I develop scalable web applications, robust backend systems and API-driven solutions that help businesses solve complex technical challenges.',
  location: 'Surat, Gujarat, India',
  email: 'abhaypatel07578@gmail.com',
  phoneDisplay: '+91 9106559022',
  phoneRaw: '9106559022',
  githubUrl: 'https://github.com/Venom1379',
  linkedinUrl: 'https://linkedin.com',
};

export const ENT_OVERVIEW = {
  lead:
    'With 2.5+ years of hands-on production experience across enterprise web platforms, SaaS tools, and e-commerce builds, I focus on engineering maintainable backend systems and responsive web applications.',
  body:
    'From modernizing legacy CodeIgniter 1 applications to CodeIgniter 4 and Laravel 10, to orchestrating OAuth 2.0 integrations, MySQL stored procedures, and event-driven n8n automation pipelines, my approach prioritizes data integrity, execution performance, and clean software architecture.',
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
      'Delivering clean, cross-device user interfaces using modern JavaScript, component frameworks, and SSR.',
    technologies: ['JavaScript', 'React.js', 'Next.js', 'HTML', 'CSS', 'Bootstrap'],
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
    id: 'tnca',
    index: '01',
    name: 'Tamil Nadu Cricket Association (TNCA)',
    sector: 'Enterprise Sports Administration • Legacy Migration',
    urlLabel: 'tnca-platform.internal / camps-and-slots',
    image:
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
    overview:
      'Enterprise sports administration platform modernized from legacy CodeIgniter 1 to CodeIgniter 4 to support player slot booking, coaching camps, and operational reporting.',
    businessRequirements:
      'Eliminate legacy framework vulnerabilities and slow database queries during peak player registration, camp scheduling, and administrative reporting.',
    technicalImplementation:
      'Upgraded core modules from CodeIgniter 1 to CodeIgniter 4 on PHP 8.x and moved complex multi-table lookups into parameterized MySQL stored procedures with automated PDF/Excel exports.',
    responsibilities: [
      'Migrated legacy application modules from CodeIgniter 1 to CodeIgniter 4.',
      'Authored MySQL stored procedures for slot booking and camp administration.',
      'Implemented automated PDF and Excel analytical report generation.',
    ],
    technologies: ['CodeIgniter 4', 'PHP 8.x', 'MySQL Stored Procedures', 'JavaScript', 'Bootstrap'],
    keyFunctionality: [
      'Player slot booking and coaching camp administration',
      'High-concurrency MySQL stored procedures',
      'Automated PDF & Excel operational reporting',
    ],
  },
  {
    id: 'rmt',
    index: '02',
    name: 'Reserve My Table (RMT)',
    sector: 'Hospitality SaaS • Multi-Venue Reservations',
    urlLabel: 'reservemytable.au / venues',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    overview:
      'Multi-restaurant table reservation platform built for Australian hospitality operators with real-time slot management and asynchronous customer alerts.',
    businessRequirements:
      'Provide diners with instant multi-venue table booking while dispatching SMS and email confirmation reminders without delaying web checkout responses.',
    technicalImplementation:
      'Engineered a Laravel 10 booking backend paired with Laravel Queue & Job workers for asynchronous notification delivery, integrated with WordPress frontend endpoints.',
    responsibilities: [
      'Built table inventory and conflict-free booking slot management.',
      'Configured Laravel Queue workers for automated SMS and email reminders.',
      'Integrated WordPress frontend views with Laravel REST APIs.',
    ],
    technologies: ['Laravel 10', 'MySQL', 'Queue & Job Workers', 'WordPress API', 'Bootstrap'],
    keyFunctionality: [
      'Real-time multi-restaurant table availability',
      'Asynchronous Laravel Queue reminder system',
      'WordPress frontend synced with Laravel REST backend',
    ],
  },
  {
    id: 'artist-platform',
    index: '03',
    name: 'Artist Management Platform',
    sector: 'Digital Operations • Registration & Approval System',
    urlLabel: 'artist-management.internal / reviews',
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    overview:
      'Centralized registration and review workflow application enabling cultural coordinators to collect artist submissions, track approvals, and automate applicant notifications.',
    businessRequirements:
      'Standardize artist onboarding, validate portfolio submissions, enforce multi-stage reviewer approvals, and ensure timely applicant communication.',
    technicalImplementation:
      'Built with Laravel and MySQL using FormRequest validation, relational artist/review schemas, transactional status transitions, and queued notifications.',
    responsibilities: [
      'Designed MySQL schemas for artist profiles, categories, and review logs.',
      'Implemented registration workflows and role-scoped approval controllers.',
      'Configured automated notification triggers on status updates.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'JavaScript'],
    keyFunctionality: [
      'Multi-step artist registration and validation workflow',
      'Structured reviewer approval system with audit history',
      'Automated applicant status notifications',
    ],
  },
  {
    id: 'theatre-booking',
    index: '04',
    name: 'Theatre Booking Platform',
    sector: 'Ticketing & Capacity • Reservations & Waiting Lists',
    urlLabel: 'theatre-booking.internal / showtimes',
    image:
      'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80',
    overview:
      'Showtime reservation platform handling seat capacity enforcement, automated waiting lists for full performances, and patron status notifications.',
    businessRequirements:
      'Prevent overbooking during simultaneous seat reservations, automatically queue waitlisted patrons when capacity is reached, and notify users upon confirmation.',
    technicalImplementation:
      'Developed transactional capacity verification in Laravel and MySQL with automated waitlist enrollment/promotion and background notification dispatch.',
    responsibilities: [
      'Implemented capacity management transactions in Laravel and MySQL.',
      'Built waiting-list enrollment and seat promotion logic.',
      'Set up queued notification delivery for bookings and waitlist updates.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'Queue Jobs', 'JavaScript'],
    keyFunctionality: [
      'Transactional seat capacity enforcement',
      'Automated waiting-list enrollment and promotion',
      'Confirmation and waitlist notification workflows',
    ],
  },
  {
    id: 'shakebug',
    index: '05',
    name: 'Shakebug SDK & Chrome Extension',
    sector: 'Developer Tooling • Bug Telemetry & OAuth Sync',
    urlLabel: 'shakebug.io / telemetry',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    overview:
      'Enterprise bug and crash reporting platform combining mobile/web telemetry capture, a Chrome Extension for visual reporting, and third-party issue tracker sync.',
    businessRequirements:
      'Allow QA and engineering teams to capture crashes and annotated browser screenshots while automatically syncing tickets to Jira, Slack, and Monday.com.',
    technicalImplementation:
      'Built on CodeIgniter 3 and Core PHP with MySQL stored procedures, Chrome Extension APIs, and OAuth 2.0 webhook integrations.',
    responsibilities: [
      'Engineered crash diagnostics and session telemetry capture modules.',
      'Built the Chrome Extension for annotated screenshot bug reporting.',
      'Implemented OAuth 2.0 webhook integrations with Jira, Slack, and Monday.com.',
    ],
    technologies: ['CodeIgniter 3', 'PHP', 'OAuth 2.0', 'MySQL Stored Procedures', 'Chrome Extension API'],
    keyFunctionality: [
      'Real-time crash telemetry ingestion',
      'Chrome Extension screenshot annotation & ticket filing',
      'Bidirectional OAuth 2.0 sync with Jira, Slack & Monday.com',
    ],
    githubUrl: 'https://github.com/Venom1379',
  },
  {
    id: 'shopify',
    index: '06',
    name: 'Custom Shopify Storefront Development',
    sector: 'E-Commerce • Liquid Architecture & Webhooks',
    urlLabel: 'shopify-store.shop / collections',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    overview:
      'Custom Shopify storefront featuring modular Liquid sections, product catalog filtering, an Ajax cart drawer, and automated warehouse inventory synchronization.',
    businessRequirements:
      'Enable non-technical teams to manage dynamic storefront sections while ensuring fast catalog filtering and accurate external warehouse stock sync.',
    technicalImplementation:
      'Authored schema-driven Liquid templates, ES6 JavaScript filtering and Ajax cart workflows, and Shopify Admin API warehouse webhooks.',
    responsibilities: [
      'Developed custom Shopify Liquid sections and product catalog templates.',
      'Built dynamic product filtering and slide-out Ajax cart interactions.',
      'Integrated Shopify Admin APIs and external warehouse webhooks.',
    ],
    technologies: ['Shopify', 'Liquid', 'JavaScript (ES6)', 'CSS3 / SCSS', 'Shopify Admin API'],
    keyFunctionality: [
      'Modular schema-driven Liquid storefront sections',
      'Dynamic product filtering & Ajax cart drawer',
      'Webhook-based warehouse inventory synchronization',
    ],
  },
  {
    id: 'eroster',
    index: '07',
    name: 'Eroster Workforce Scheduling',
    sector: 'Enterprise Workforce • Biometric Attendance',
    urlLabel: 'eroster.internal / shifts',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    overview:
      'Workforce shift scheduling and attendance application integrating contactless facial recognition verification with React scheduling views and a Node.js API.',
    businessRequirements:
      'Replace manual attendance logs with tamper-resistant biometric verification while streamlining shift planning, leave approvals, and payroll exports.',
    technicalImplementation:
      'Built a React.js scheduling frontend connected to a Node.js/Express REST API, facial recognition auth service, and indexed MySQL database.',
    responsibilities: [
      'Developed Node.js and Express REST APIs with role-based permissions.',
      'Integrated facial recognition authentication for clock-in/out verification.',
      'Built React.js shift scheduling and attendance export interfaces.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Facial Recognition API'],
    keyFunctionality: [
      'Contactless facial recognition employee attendance',
      'Interactive shift scheduling and leave workflows',
      'Attendance timesheet exports and role permissions',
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
      'Architect and deploy scalable web apps and REST APIs utilizing Laravel, Node.js, and Next.js.',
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
