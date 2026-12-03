// Writing format (matches LinkedIn): one-line summary → Role → bullets → Stack.
// Only numbers that appear on the resume are used.

export interface IProject {
  slug: string;
  name: string;
  tagline: string;
  /** One-line key result, shown before the project is expanded. */
  highlight: string;
  summary: string;
  role: string;
  /** Short label shown as a badge, e.g. "Sole developer". */
  badge?: string;
  bullets: string[];
  stack: string[];
  status?: string;
  featured?: boolean;
}

const ProjectsData: IProject[] = [
  {
    slug: 'friday',
    highlight:
      '22,000 orders synced in 16 minutes, down from over 1 hour for 10,000.',
    name: 'Friday',
    tagline: 'Multi-tenant SaaS for food and retail chains',
    summary:
      'An in-house SaaS platform that lets food and retail chains run their stores, menus and POS terminals from one account.',
    role: 'Technical Lead & Product Manager (since Sep 2026). Full-Stack Engineer before that.',
    badge: 'Leading an 11-person team',
    bullets: [
      'Runs as a Docker setup on a private VM behind a VPN, with RabbitMQ and Redis queues and scripted pre-prod deployments.',
      'Lead the 11-person engineering and QA team (9 developers, 2 QA) on V3: architecture and module-level decisions, code review, and hands-on work when no developer is free.',
      'Split the platform into modules across all applications, assigned ownership to teams, and report progress to senior management.',
      'Sped up POS-to-back-office order sync from over 1 hour for 10,000 orders to 22,000 orders in 16 minutes with batching, polling, parallel processing, database indexing and fewer database round trips.',
      'Fixed "app not responding" freezes in the Electron POS by splitting it into two threads: one for the UI and backend, one for database and sync work.',
      'Added OpenAI, Gemini and Grok fallback with retries and timeouts to the LLM module, and extended it to read menus supplied as images, PDFs or websites.',
      'Extended Grafana to cover container health for the database, queue and AI module, AI token consumption, and slow-responding APIs.',
      'Built the shared email-template and notification system used by the admin console and the tenant back-office app.',
      'Brought 3 junior engineers from internship to owning modules end to end.',
    ],
    stack: [
      'Next.js',
      'React',
      'Electron',
      'Node.js',
      'RabbitMQ',
      'Redis',
      'Docker',
      'Grafana',
      'OpenAI',
      'Gemini',
      'Grok',
    ],
    status:
      'V3 is in customer trial with 2 tenants, and about 8 existing tenants are to migrate.',
    featured: true,
  },
  {
    slug: 'tickato',
    highlight:
      'A separate database and storage per tenant, live with 2 production tenants.',
    name: 'Tickato',
    tagline: 'Multi-tenant ticketing platform',
    summary:
      'A white-label ticketing SaaS where each client gets its own data, storage and branding.',
    role: 'Full-Stack Engineer on a 5-engineer team. Owned the multi-tenancy admin console and white-label email templates.',
    badge: '2 production tenants',
    bullets: [
      'Designed tenant isolation with a separate PostgreSQL database and Azure storage per tenant.',
      'Built OAuth-secured APIs documented with Swagger/OpenAPI.',
      'Built the white-label email templates and an editor so clients can manage transactional emails themselves.',
      'Built a ticket editor for per-event layouts, fields and branding.',
      'Shipped to 2 production tenants.',
    ],
    stack: ['Next.js', 'React', 'NestJS', 'PostgreSQL', 'Azure', 'TypeScript'],
    featured: true,
  },
  {
    slug: 'vanir-volcano',
    highlight:
      'Replaced Excel-based estimation with one ERP, built end to end.',
    name: 'Vanir Volcano',
    tagline: 'Construction ERP',
    summary:
      'An internal ERP that replaced Excel-based estimation for a construction business: vendors, builders, community planning, elevations and takeoffs in one system.',
    role: 'Sole developer. Owned delivery end to end, including client communication, demos and QA guidelines.',
    badge: 'Sole developer',
    bullets: [
      'Designed the architecture and built the full stack, from requirements to a Dockerized production deployment.',
      'Built JWT-based role-based access for Admin, Estimator and Viewer roles.',
      'Built a SKU-based pricing engine that compares costs across vendors for estimates.',
      'Indexed the main query paths in PostgreSQL.',
    ],
    stack: [
      'Next.js',
      'NextAuth',
      'NestJS',
      'TypeORM',
      'PostgreSQL',
      'Docker',
      'Tailwind CSS',
    ],
    featured: true,
  },
  {
    slug: 'ag-grid-engine',
    highlight:
      'Server-side search, filter, sort and pivot without an Enterprise license.',
    name: 'Server-side grid engine',
    tagline: 'AG Grid for large datasets',
    summary:
      'A reusable server-side engine for AG Grid, built instead of buying an AG Grid Enterprise license.',
    role: 'Full-Stack Engineer.',
    badge: 'No Enterprise license needed',
    bullets: [
      'Moved search, filtering, pagination and sorting for large datasets to the server.',
      'Added pivoting, aggregation, and CSV and Excel export.',
      'Packaged it as configurable utilities reused across internal applications.',
    ],
    stack: ['React', 'AG Grid', 'Node.js', 'TypeScript', 'shadcn/ui'],
    featured: true,
  },
  {
    slug: 'racepark',
    highlight: 'Live scores and leaderboards pushed over WebSockets.',
    name: 'Racepark',
    tagline: 'Real-time racing statistics',
    summary:
      'A real-time scoring and statistics portal for racing venues, with live leaderboards.',
    role: 'Backend engineer. Built the backend; a teammate built the frontend.',
    bullets: [
      'Built an event-driven backend that processes live race events.',
      'Built a configurable scoring engine whose rules admins can change.',
      'Broadcast live score and leaderboard updates over WebSockets.',
      'Integrated a third-party API.',
    ],
    stack: ['NestJS', 'WebSockets', 'MongoDB', 'Mongoose', 'Node.js'],
    featured: true,
  },
  {
    slug: 'trading-simulator',
    highlight:
      'Instructors run live market sessions while students trade in sandboxes.',
    name: 'Trading simulator',
    tagline: 'Electron desktop app for instructor-led training',
    summary:
      'A cross-platform desktop trading simulation that lets instructors run market workflows with students, with no real money involved.',
    role: 'Sole developer.',
    badge: 'Sole developer',
    bullets: [
      'Built the desktop shell and trading interface with Electron and React.',
      'Built a market simulation with order books, price ticks and portfolio tracking.',
      'Instructors control sessions while students trade in separate sandboxes.',
      'Added an instructor dashboard to review student decisions after a session.',
    ],
    stack: ['Electron', 'React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    featured: true,
  },
  {
    slug: 'nutricare',
    highlight: 'Client management used by 100+ nutritionists.',
    name: 'Nutricare',
    tagline: 'Client management for nutritionists',
    summary: 'A client management system used by 100+ nutritionists.',
    role: 'Full-Stack Engineer.',
    badge: '100+ nutritionists',
    bullets: [
      'Built a reusable component library for the frontend.',
      'Set up NextAuth authentication against a NestJS backend.',
    ],
    stack: ['Next.js', 'NextAuth', 'NestJS', 'TypeScript'],
  },
  {
    slug: 'accred',
    highlight: 'One CSV upload replaces manual staff entry.',
    name: 'Accred',
    tagline: 'Staff onboarding for large events',
    summary:
      'Event operations software for stadiums and media teams. I built a CSV bulk staff-onboarding tool that replaced manual entry.',
    role: 'Full-Stack Engineer. Built the bulk-onboarding tool on my own.',
    bullets: [
      'Event managers import and assign staff in one CSV upload.',
      'Validates every row and reports errors before anything is saved.',
      'Role-specific access for stadium staff, media teams and administrators.',
    ],
    stack: ['React', 'NestJS', 'PostgreSQL', 'TypeScript'],
  },
  {
    slug: 'purecs',
    highlight: 'Rule-based ingestion of CSV and XLS lab reports.',
    name: 'PureCS',
    tagline: 'Lab report automation',
    summary:
      'An intranet healthcare system that processes patient lab reports from CSV and XLS files using rule-based validation.',
    role: 'Full-Stack Engineer on an existing product.',
    bullets: [
      'Implemented rule-based processing for CSV and XLS lab report ingestion.',
      'Built REST APIs for the statistics dashboards.',
      'Fixed slow queries and other backend bottlenecks.',
    ],
    stack: ['Next.js', 'NestJS', 'TypeORM', 'PostgreSQL'],
  },
  {
    slug: 'csv-management',
    highlight: 'GraphQL data transformation and visualization.',
    name: 'CSV Management',
    tagline: 'Data transformation and visualization',
    summary:
      'A platform for transforming uploaded data and visualizing the results.',
    role: 'Architect and Full-Stack Engineer.',
    bullets: ['Architected the GraphQL API and data transformation layer.'],
    stack: ['GraphQL', 'NestJS', 'Next.js'],
  },
  {
    slug: 'mma',
    highlight: 'Kept a production scheduling app running for its client.',
    name: 'MMA Healthcare',
    tagline: 'Patient scheduling',
    summary:
      'A scheduling app for a healthcare provider, already in production.',
    role: 'Backend maintenance.',
    bullets: [
      'Resolved client-reported issues in the scheduling app.',
      'Worked on appointment reminders and notifications.',
    ],
    stack: ['Node.js', 'Express', 'MySQL'],
  },
];

export const SIDE_PROJECT = {
  name: 'Expenso',
  tagline: 'Personal finance, built in public',
  summary:
    'A free personal-finance tracker with a read-only AI assistant that answers questions about your spending but never changes your data.',
  role: 'Side project. Design, build and writing.',
};

export default ProjectsData;
