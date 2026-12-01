import type { FaqEntry } from './EditorialPrimitives';

export interface DemoStage {
  id: string;
  short: string;
  title: string;
  desc: string;
  tags: string[];
}

export interface CapabilityTab {
  id: string;
  label: string;
  tag: string;
  iconImg: string;
  title: string;
  desc: string;
  deliverables: string[];
}

export interface EditorialServiceConfig {
  slug: string;
  kicker: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroLead: string;
  lottieSrc: string;
  lottieLabel: string;
  techs: string[];
  demoHeading: string;
  demoBadge: string;
  demoStages: DemoStage[];
  problemKicker: string;
  problemHeading: string;
  problemLead: string;
  painPoints: { title: string; desc: string }[];
  capabilitiesHeading: string;
  capabilitiesLead: string;
  capabilities: CapabilityTab[];
  exampleKicker: string;
  exampleHeading: string;
  exampleCategory: string;
  exampleTitle: string;
  exampleSummary: string;
  exampleTags: string[];
  exampleImage?: string;
  exampleHref?: string;
  deliverySteps: { num: string; title: string; desc: string }[];
  faqs: FaqEntry[];
  ctaHeading: string;
  ctaLead: string;
}

export const editorialConfigs: Record<string, EditorialServiceConfig> = {
  'ai-automation-agents': {
    slug: 'ai-automation-agents',
    kicker: 'AI AUTOMATION & AGENTS',
    heroTitlePrefix: 'Automate repetitive work with ',
    heroTitleHighlight: 'reliable AI workflows.',
    heroLead:
      'Replace manual lead follow-ups, booking coordination, and multi-app data entry with deterministic workflows and custom AI agents.',
    lottieSrc: '/lottie/automation-gears.json',
    lottieLabel: 'Automated workflow gears animation',
    techs: ['Python', 'OpenAI', 'Node.js', 'Zapier'],
    demoHeading: 'Before & After Workflow',
    demoBadge: 'Interactive Comparison',
    demoStages: [
      {
        id: 'before',
        short: 'Before: Manual',
        title: 'Disconnected Inbox & Slow Lead Replies',
        desc: 'Inquiries arrive on WhatsApp, web forms, and email. Staff copy details into spreadsheets manually, delaying replies and losing leads.',
        tags: ['Manual Copy-Paste', 'Missed Follow-Ups', 'No Audit Trail'],
      },
      {
        id: 'capture',
        short: 'After: Capture',
        title: 'Instant AI Triage & Qualification',
        desc: 'Incoming messages are parsed, qualified against your rules, and answered within seconds on WhatsApp or web chat with clear human handoff.',
        tags: ['24/7 Intake', 'WhatsApp & Web', 'Context Handoff'],
      },
      {
        id: 'sync',
        short: 'After: Sync',
        title: 'Automated CRM, Calendar & Alerts',
        desc: 'Qualified leads book directly into your calendar, create structured CRM records, and notify the right team member in Slack or email.',
        tags: ['CRM Sync', 'Auto Booking', 'Error Retries'],
      },
    ],
    problemKicker: 'WHERE TEAMS LOSE TIME',
    problemHeading: 'Manual handoffs silently tax every department.',
    problemLead:
      'Growing teams spend hours every day moving the same customer, booking, and billing data between tools that do not talk to each other.',
    painPoints: [
      {
        title: 'Slow lead response times',
        desc: 'Prospects message after hours or between meetings and move on before anyone replies manually.',
      },
      {
        title: 'Fragile copy-paste workflows',
        desc: 'Staff transfer form entries into CRMs, calendars, and invoices by hand—causing missed steps and duplicate records.',
      },
      {
        title: 'Zero visibility when something breaks',
        desc: 'Ad-hoc scripts fail silently without logging, retries, or clear fallbacks for edge cases.',
      },
    ],
    capabilitiesHeading: 'Automation built for real operations.',
    capabilitiesLead: 'Inspect the core automation systems we design, test, and deploy.',
    capabilities: [
      {
        id: 'receptionist',
        label: 'AI Chatbots & WhatsApp Flows',
        tag: 'Lead Capture',
        iconImg: '/icons/icon-support-agent.png',
        title: 'Conversational Intake & Booking Agents',
        desc: 'Handle FAQs, qualify inquiries, collect intake details, and book appointments automatically with clean escalation to staff.',
        deliverables: [
          'WhatsApp Business & web widget',
          'Qualification & intake scripts',
          'Calendar & booking integration',
          'Instant human escalation rules',
        ],
      },
      {
        id: 'crm-workflows',
        label: 'CRM & Pipeline Automation',
        tag: 'Revenue Ops',
        iconImg: '/icons/icon-automation-gear.png',
        title: 'End-to-End Lead & Follow-Up Pipelines',
        desc: 'Route leads, update deal stages, send reminders, and generate weekly pipeline summaries automatically.',
        deliverables: [
          'Zoho, HubSpot & custom CRM sync',
          'Automated follow-up sequences',
          'Duplicate detection & enrichment',
          'Slack & email notifications',
        ],
      },
      {
        id: 'middleware',
        label: 'Custom APIs & Middleware',
        tag: 'System Sync',
        iconImg: '/icons/icon-api-plug.png',
        title: 'Reliable Cross-App Integration',
        desc: 'Connect legacy software, spreadsheets, webhooks, and third-party APIs with proper error handling and monitoring.',
        deliverables: [
          'Python & Node.js workers',
          'n8n / Make orchestration',
          'Dead-letter queues & alerts',
          'Team training & runbooks',
        ],
      },
    ],
    exampleKicker: 'SHIPPED AUTOMATION EXAMPLE',
    exampleHeading: 'Clinic booking & patient intake automation.',
    exampleCategory: 'Healthcare Operations',
    exampleTitle: 'The Aesthetics Place — Automated Booking & Clinic Platform',
    exampleSummary:
      'Integrated appointment capture, patient intake workflows, and staff scheduling into one connected system—eliminating manual WhatsApp and spreadsheet coordination.',
    exampleTags: ['Python', 'Next.js', 'Booking Automation', 'Staff Handoff'],
    exampleImage: '/images/aesthetics-clinic.png',
    exampleHref: '/projects/aesthetics-clinic-platform',
    deliverySteps: [
      {
        num: '01',
        title: 'Workflow Audit',
        desc: 'Map every manual step, edge case, and API touchpoint before automating.',
      },
      {
        num: '02',
        title: 'Build & Guardrails',
        desc: 'Implement deterministic workflows with validation, logging, and safe human fallbacks.',
      },
      {
        num: '03',
        title: 'Handoff & Monitoring',
        desc: 'Deploy to production with alerts, documentation, and team walkthroughs.',
      },
    ],
    faqs: [
      {
        q: 'Can you automate legacy systems without modern APIs?',
        a: 'Yes. We combine official APIs, webhooks, custom middleware, and controlled browser or database integrations to connect older tools safely.',
      },
      {
        q: 'What tools and stack do you use?',
        a: 'We choose the right tool per workflow—typically Python, Node.js, OpenAI/LLM APIs, n8n, Zapier, Make, and direct REST/webhook integrations.',
      },
      {
        q: 'How do you prevent AI agents from giving wrong answers?',
        a: 'We constrain agent actions with structured schemas, retrieval over your approved docs, validation checks, and automatic human handoff on low confidence.',
      },
      {
        q: 'Is team training and documentation included?',
        a: 'Yes. Every delivery includes runbooks, architecture notes, and a live handoff session for your operators.',
      },
    ],
    ctaHeading: 'Ready to eliminate manual busywork?',
    ctaLead: 'Book a quick workflow audit to identify your highest-leverage automation targets.',
  },

  'ai-saas-mvp-development': {
    slug: 'ai-saas-mvp-development',
    kicker: 'AI SAAS & MVP DEVELOPMENT',
    heroTitlePrefix: 'Turn your AI product idea into a ',
    heroTitleHighlight: 'launch-ready MVP.',
    heroLead:
      'Go from concept to a live, paying SaaS product with authentication, relational databases, Stripe billing, AI features, and admin controls.',
    lottieSrc: '/lottie/ai-brain.json',
    lottieLabel: 'AI SaaS intelligence animation',
    techs: ['Next.js', 'TypeScript', 'OpenAI', 'PostgreSQL', 'Stripe'],
    demoHeading: 'Prototype-to-Product Path',
    demoBadge: 'Interactive Roadmap',
    demoStages: [
      {
        id: 'scope',
        short: 'Week 1: Core',
        title: 'Product Scope, UX & Database Schema',
        desc: 'Lock the smallest lovable feature set, user flows, and PostgreSQL data model so engineering starts without ambiguity.',
        tags: ['Core User Flow', 'DB Schema', 'Auth Setup'],
      },
      {
        id: 'build',
        short: 'Week 2–4: AI & App',
        title: 'AI Workflows, Dashboards & Billing',
        desc: 'Build the Next.js product UI, integrate LLM/RAG pipelines with token controls, and wire Stripe subscriptions.',
        tags: ['Next.js App', 'AI Integration', 'Stripe Billing'],
      },
      {
        id: 'launch',
        short: 'Week 5+: Launch',
        title: 'Admin Controls, QA & Production Release',
        desc: 'Ship to Vercel/AWS with analytics, error tracking, and 100% source code transferred to your GitHub.',
        tags: ['Admin Panel', 'Analytics', 'Full IP Transfer'],
      },
    ],
    problemKicker: 'WHY MVPS STALL',
    problemHeading: 'Most founders burn months before shipping to their first user.',
    problemLead:
      'Over-engineered architectures, scattered freelancers, and unpolished AI demos delay real market validation.',
    painPoints: [
      {
        title: 'Building features users never asked for',
        desc: 'Without strict MVP scoping, budgets disappear into edge cases before the core value proposition is tested.',
      },
      {
        title: 'Fragile AI wrappers with no guardrails',
        desc: 'Prompt-only prototypes fail in production without streaming UX, rate limits, cost tracking, and structured outputs.',
      },
      {
        title: 'Missing SaaS fundamentals',
        desc: 'Auth, multi-tenant permissions, billing webhooks, and admin visibility are often bolted on too late.',
      },
    ],
    capabilitiesHeading: 'Everything required to launch and charge users.',
    capabilitiesLead: 'Select a product layer to see what ships in your MVP.',
    capabilities: [
      {
        id: 'saas-core',
        label: 'Auth, Billing & Multi-Tenancy',
        tag: 'SaaS Foundation',
        iconImg: '/icons/icon-security-badge.png',
        title: 'Production SaaS Infrastructure',
        desc: 'User onboarding, role-based workspaces, Stripe subscriptions/webhooks, and customer account management out of the box.',
        deliverables: [
          'NextAuth / OAuth & email auth',
          'Stripe subscriptions & webhooks',
          'Team & role permissions',
          'Transactional email flows',
        ],
      },
      {
        id: 'ai-engine',
        label: 'AI Features & RAG Pipelines',
        tag: 'Applied AI',
        iconImg: '/service-icons/ai-saas-mvp.png',
        title: 'Reliable LLM & Knowledge Workflows',
        desc: 'Streaming responses, document indexing, structured JSON extraction, and usage metering built for real users.',
        deliverables: [
          'OpenAI / Anthropic / Gemini APIs',
          'Vector search & document RAG',
          'Token & usage quota controls',
          'Prompt versioning & evals',
        ],
      },
      {
        id: 'admin-ops',
        label: 'Admin Dashboard & Analytics',
        tag: 'Operator Control',
        iconImg: '/icons/icon-analytics-dashboard.png',
        title: 'Founder & Admin Visibility',
        desc: 'Monitor active users, subscription status, AI usage, and support flags from one clean internal console.',
        deliverables: [
          'User & subscription management',
          'Usage & cost monitoring',
          'Audit logs & feature flags',
          'Production CI/CD pipeline',
        ],
      },
    ],
    exampleKicker: 'SHIPPED PLATFORM EXAMPLE',
    exampleHeading: 'High-traffic web product built to scale.',
    exampleCategory: 'Full-Stack Web Platform',
    exampleTitle: 'CampusAxis — University Student Platform',
    exampleSummary:
      'Architected and launched a multi-module student platform with structured academic tools, content moderation, and real-time analytics.',
    exampleTags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Admin Console'],
    exampleImage: '/images/campusaxis.png',
    exampleHref: '/projects/campusaxis-university-portal',
    deliverySteps: [
      {
        num: '01',
        title: 'MVP Scoping Sprint',
        desc: 'Define the core user journey, data model, and fixed-price launch milestone.',
      },
      {
        num: '02',
        title: 'Weekly Live Builds',
        desc: 'Test working software every week on staging as auth, AI, and billing come together.',
      },
      {
        num: '03',
        title: 'Launch & Handover',
        desc: 'Deploy to production with full documentation and 100% repository ownership.',
      },
    ],
    faqs: [
      {
        q: 'How fast can you launch an AI SaaS MVP?',
        a: 'Focused validation MVPs ship in 3–4 weeks; full multi-tenant SaaS products with billing and admin dashboards ship in 5–8 weeks.',
      },
      {
        q: 'Do non-technical founders need to write specs first?',
        a: 'No. We help translate your product vision into clear user stories, wireframes, and a technical roadmap during scoping.',
      },
      {
        q: 'Who owns the codebase and AI prompts?',
        a: 'You own 100% of the source code, database schema, prompts, and cloud infrastructure from day one.',
      },
      {
        q: 'Can we scale the MVP into a full product later?',
        a: 'Yes. We build on Next.js, TypeScript, and PostgreSQL so you never have to throw away the MVP and rebuild.',
      },
    ],
    ctaHeading: 'Ready to ship your AI SaaS MVP?',
    ctaLead: 'Discuss your product scope and get a clear timeline and fixed-milestone plan.',
  },

  'ui-ux-design': {
    slug: 'ui-ux-design',
    kicker: 'UI/UX PRODUCT DESIGN',
    heroTitlePrefix: 'Interfaces users ',
    heroTitleHighlight: 'understand and trust.',
    heroLead:
      'Conversion-focused UX research, wireframing, and scalable Figma design systems for SaaS products, AI tools, and business platforms.',
    lottieSrc: '/lottie/design-ux.json',
    lottieLabel: 'UI/UX product design animation',
    techs: ['Figma', 'React', 'Next.js', 'TypeScript'],
    demoHeading: 'Design Comparison',
    demoBadge: 'Interactive Before / After',
    demoStages: [
      {
        id: 'clutter',
        short: 'Before: Cluttered',
        title: 'Dense Screens & Unclear Next Steps',
        desc: 'Users face competing buttons, inconsistent spacing, and buried actions—leading to high drop-off during onboarding and checkout.',
        tags: ['High Cognitive Load', 'Weak Hierarchy', 'Inconsistent UI'],
      },
      {
        id: 'system',
        short: 'After: Structured',
        title: 'Clear Hierarchy & Reusable Components',
        desc: 'Intentional typography, progressive disclosure, and token-based Figma components guide users effortlessly to their goal.',
        tags: ['Clear Visual Flow', 'Design Tokens', 'WCAG AA Contrast'],
      },
      {
        id: 'handoff',
        short: 'Dev Handoff',
        title: 'Engineering-Ready Prototypes & Specs',
        desc: 'Interactive Figma prototypes, responsive breakpoints, and documented component states eliminate guesswork in development.',
        tags: ['Figma Tokens', 'Responsive Specs', 'Component States'],
      },
    ],
    problemKicker: 'WHY PRODUCTS UNDERPERFORM',
    problemHeading: 'Good engineering fails when the interface creates friction.',
    problemLead:
      'Users decide whether they trust your software within seconds. Confusing flows silently hurt activation and retention.',
    painPoints: [
      {
        title: 'Onboarding drop-off',
        desc: 'New users abandon sign-up or setup because screens ask for too much without showing clear value.',
      },
      {
        title: 'Inconsistent UI across features',
        desc: 'Without a shared component system, every new screen looks slightly different and slows down engineering.',
      },
      {
        title: 'Designs that break on mobile or in code',
        desc: 'Static mockups ignore real edge cases—empty states, long text, loading states, and keyboard accessibility.',
      },
    ],
    capabilitiesHeading: 'Design built for real shipping teams.',
    capabilitiesLead: 'Explore our core UX research, interface, and design system deliverables.',
    capabilities: [
      {
        id: 'ux-flows',
        label: 'UX Audits & User Flows',
        tag: 'Research & Structure',
        iconImg: '/icons/icon-target-goal.png',
        title: 'Journey Mapping & Friction Audits',
        desc: 'Identify where users hesitate, simplify multi-step flows, and restructure information architecture around user intent.',
        deliverables: [
          'Heuristic & conversion audit',
          'User flow & IA diagrams',
          'Low-fidelity wireframes',
          'Edge-case state mapping',
        ],
      },
      {
        id: 'ui-systems',
        label: 'Figma Design Systems',
        tag: 'Scalable UI',
        iconImg: '/icons/icon-wireframe-ui.png',
        title: 'Tokenized Component Libraries',
        desc: 'Build a unified Figma system with typography scales, light/dark color tokens, and reusable interactive components.',
        deliverables: [
          'Color & typography tokens',
          'Light & dark mode variants',
          'Interactive component states',
          'Responsive grid guidelines',
        ],
      },
      {
        id: 'prototypes',
        label: 'Interactive Prototypes',
        tag: 'Validation',
        iconImg: '/service-icons/ui-ux.png',
        title: 'Clickable High-Fidelity Prototypes',
        desc: 'Test realistic user journeys with stakeholders and customers before writing a single line of frontend code.',
        deliverables: [
          'Clickable Figma prototypes',
          'Micro-interaction specs',
          'Developer handoff annotations',
          'Accessibility contrast checks',
        ],
      },
    ],
    exampleKicker: 'SHIPPED DESIGN SYSTEM',
    exampleHeading: 'Conversion-focused web experience.',
    exampleCategory: 'Growth & Conversion Design',
    exampleTitle: 'Wajdan Digital Alchemy — Conversion Architecture',
    exampleSummary:
      'Designed an editorial persuasion flow with clear hierarchy, transparent system breakdowns, and frictionless audit booking.',
    exampleTags: ['Figma', 'Design System', 'Mobile-First', 'Conversion UX'],
    exampleImage: '/images/wajdan.png',
    exampleHref: '/projects/wajdan-growth-system-website',
    deliverySteps: [
      {
        num: '01',
        title: 'Discovery & Flow Mapping',
        desc: 'Align on user goals, friction points, and core screens before opening visual design.',
      },
      {
        num: '02',
        title: 'Wireframes & Visual System',
        desc: 'Iterate rapidly on structure, then apply typography, spacing, and brand tokens.',
      },
      {
        num: '03',
        title: 'Prototype & Dev Handoff',
        desc: 'Deliver clean, annotated Figma files ready for Next.js/React implementation.',
      },
    ],
    faqs: [
      {
        q: 'Can you redesign an existing product without rebuilding everything?',
        a: 'Yes. We can audit your highest-impact flows (onboarding, dashboard, checkout) and deliver incremental UI upgrades.',
      },
      {
        q: 'Do you design for both desktop and mobile?',
        a: 'Yes. Every layout includes responsive desktop, tablet, and mobile breakpoints plus touch-friendly targets.',
      },
      {
        q: 'What format do we receive at handoff?',
        a: 'Organized Figma files with auto-layout, variables/tokens, component variants, and interactive prototypes.',
      },
      {
        q: 'Can Megicode also implement the designs in React/Next.js?',
        a: 'Yes. Our design and engineering teams work together so nothing gets lost in translation.',
      },
    ],
    ctaHeading: 'Want an interface your users actually enjoy using?',
    ctaLead: 'Share your product or idea and we will propose a focused UX/UI sprint.',
  },

  'cloud-devops': {
    slug: 'cloud-devops',
    kicker: 'CLOUD INFRASTRUCTURE & DEVOPS',
    heroTitlePrefix: 'Ship faster with ',
    heroTitleHighlight: 'resilient cloud infrastructure.',
    heroLead:
      'Automated CI/CD pipelines, containerized deployments, zero-downtime releases, and observability on AWS, Vercel, and Docker.',
    lottieSrc: '/lottie/cloud-devops.json',
    lottieLabel: 'Cloud infrastructure and DevOps animation',
    techs: ['AWS', 'Docker', 'Terraform', 'PostgreSQL'],
    demoHeading: 'Deployment Pipeline',
    demoBadge: 'Interactive CI/CD Flow',
    demoStages: [
      {
        id: 'commit',
        short: '1. Commit',
        title: 'Automated Lint, Type-Check & Tests',
        desc: 'Every pull request runs automated type checks, unit/integration tests, and security scans before merging.',
        tags: ['GitHub Actions', 'Type Safety', 'PR Previews'],
      },
      {
        id: 'build',
        short: '2. Containerize',
        title: 'Reproducible Docker & IaC Builds',
        desc: 'Applications package into immutable containers with Terraform-managed cloud resources and secret injection.',
        tags: ['Docker', 'Terraform', 'Secrets Manager'],
      },
      {
        id: 'deploy',
        short: '3. Rollout',
        title: 'Zero-Downtime Release & Observability',
        desc: 'Health-checked rollouts with instant rollback, structured logs, uptime alerts, and automated database backups.',
        tags: ['Zero Downtime', 'Auto Backups', 'Live Alerts'],
      },
    ],
    problemKicker: 'INFRASTRUCTURE FRICTION',
    problemHeading: 'Manual deployments and fragile servers slow every release.',
    problemLead:
      'When deployments depend on SSHing into a server, every Friday release becomes a risk.',
    painPoints: [
      {
        title: 'Risky manual deployments',
        desc: 'Inconsistent environment variables and manual build steps cause "works on my machine" production outages.',
      },
      {
        title: 'No visibility into errors or bottlenecks',
        desc: 'Teams learn about downtime from angry customers instead of automated health checks and structured logs.',
      },
      {
        title: 'Runaway cloud bills',
        desc: 'Over-provisioned instances and unmonitored databases inflate monthly AWS/cloud spend unnecessarily.',
      },
    ],
    capabilitiesHeading: 'Production DevOps without enterprise bloat.',
    capabilitiesLead: 'Inspect the cloud and automation layers we configure for your team.',
    capabilities: [
      {
        id: 'cicd',
        label: 'CI/CD & Release Pipelines',
        tag: 'Automation',
        iconImg: '/icons/icon-rocket-launch.png',
        title: 'Automated Build, Test & Deploy',
        desc: 'GitHub Actions pipelines with preview environments, automated checks, and one-click production rollbacks.',
        deliverables: [
          'GitHub Actions workflows',
          'Staging & preview environments',
          'Zero-downtime deployment',
          'Automated rollback hooks',
        ],
      },
      {
        id: 'containers',
        label: 'AWS, Docker & IaC',
        tag: 'Cloud Architecture',
        iconImg: '/icons/icon-cloud-server.png',
        title: 'Scalable, Reproducible Infrastructure',
        desc: 'Clean AWS, ECS/EC2, RDS, S3, and Vercel setups defined in code so environments are repeatable and auditable.',
        deliverables: [
          'Docker & multi-stage builds',
          'Terraform / IaC templates',
          'Managed PostgreSQL & backups',
          'SSL, CDN & edge caching',
        ],
      },
      {
        id: 'security-obs',
        label: 'Security & Monitoring',
        tag: 'Reliability',
        iconImg: '/icons/icon-shield-check.png',
        title: 'Observability, Backups & Hardening',
        desc: 'Least-privilege IAM, secret management, uptime alerts, and automated backup verification.',
        deliverables: [
          'Centralized error & log tracking',
          'Uptime & latency alerting',
          'IAM & firewall hardening',
          'Encrypted automated backups',
        ],
      },
    ],
    exampleKicker: 'ARCHITECTURE STANDARD',
    exampleHeading: 'Modern cloud-native deployment stack.',
    exampleCategory: 'Production Readiness',
    exampleTitle: 'Multi-Environment Next.js + PostgreSQL Cloud Pipeline',
    exampleSummary:
      'Standardized staging-to-production workflow with automated type-checking, encrypted secret management, and daily database snapshots.',
    exampleTags: ['AWS', 'Docker', 'GitHub Actions', 'PostgreSQL'],
    deliverySteps: [
      {
        num: '01',
        title: 'Infrastructure Audit',
        desc: 'Review your current hosting, deployment bottlenecks, security posture, and cloud spend.',
      },
      {
        num: '02',
        title: 'Pipeline & IaC Setup',
        desc: 'Containerize services, automate CI/CD, and configure staging/production parity.',
      },
      {
        num: '03',
        title: 'Monitoring & Runbooks',
        desc: 'Enable alerts, backup verification, and clear operational documentation.',
      },
    ],
    faqs: [
      {
        q: 'Which cloud providers do you work with?',
        a: 'Primarily AWS, Vercel, DigitalOcean, Cloudflare, and managed PostgreSQL providers like Neon, Supabase, and RDS.',
      },
      {
        q: 'Can you fix slow or failing deployments without downtime?',
        a: 'Yes. We build parallel staging pipelines and cut over DNS/load balancers cleanly with zero service interruption.',
      },
      {
        q: 'Do you help reduce existing AWS costs?',
        a: 'Yes. Right-sizing compute, adding CDN caching, and cleaning up unused resources typically cuts waste immediately.',
      },
      {
        q: 'Do we retain full control of our cloud accounts?',
        a: 'Always. Everything is deployed inside your own AWS/Vercel/GitHub accounts with full admin ownership.',
      },
    ],
    ctaHeading: 'Need reliable deployments and calmer releases?',
    ctaLead: 'Book an infrastructure review to streamline your CI/CD and cloud setup.',
  },

  'data-analytics': {
    slug: 'data-analytics',
    kicker: 'DATA ANALYTICS & BI',
    heroTitlePrefix: 'Turn scattered data into ',
    heroTitleHighlight: 'clear decisions.',
    heroLead:
      'Unified ETL pipelines, clean data warehouses, and executive dashboards that give your team one reliable source of truth.',
    lottieSrc: '/lottie/analytics-data.json',
    lottieLabel: 'Data analytics and dashboard animation',
    techs: ['Python', 'PostgreSQL', 'Google Analytics', 'React'],
    demoHeading: 'Sample Analytics Views',
    demoBadge: 'Interactive Sample Demo',
    demoStages: [
      {
        id: 'exec',
        short: 'Executive KPIs',
        title: 'Sample View: Revenue & Margin Overview',
        desc: 'Track net revenue, customer acquisition cost, and cohort retention in one automated daily view—eliminating manual Friday reports.',
        tags: ['Sample Demo Data', 'Daily Refresh', 'Cohort Tracking'],
      },
      {
        id: 'funnel',
        short: 'Conversion Funnel',
        title: 'Sample View: Lead-to-Close Bottlenecks',
        desc: 'See exact drop-off between website inquiry, qualified call, proposal, and closed deal across channels.',
        tags: ['Sample Demo Data', 'Attribution', 'CRM Sync'],
      },
      {
        id: 'ops',
        short: 'Ops Throughput',
        title: 'Sample View: Delivery & SLA Metrics',
        desc: 'Monitor turnaround times, backlog volume, and team capacity across departments in real time.',
        tags: ['Sample Demo Data', 'SLA Alerts', 'Exportable'],
      },
    ],
    problemKicker: 'DATA FRAGMENTATION',
    problemHeading: 'Decisions stall when numbers disagree across spreadsheets.',
    problemLead:
      'Marketing, sales, and finance often pull conflicting exports from separate tools—wasting hours reconciling basics.',
    painPoints: [
      {
        title: 'Hours lost to manual CSV exports',
        desc: 'Analysts or founders spend every Monday morning merging spreadsheets instead of acting on insights.',
      },
      {
        title: 'Conflicting definitions across teams',
        desc: 'Revenue, active users, and churn mean different things in different dashboards without a shared data layer.',
      },
      {
        title: 'Dashboards nobody opens',
        desc: 'Bloated BI tools show dozens of vanity charts instead of the 5–6 metrics operators actually need.',
      },
    ],
    capabilitiesHeading: 'Clean pipelines from raw sources to clear visuals.',
    capabilitiesLead: 'Select a data layer to inspect what we build.',
    capabilities: [
      {
        id: 'etl',
        label: 'ETL Pipelines & Warehousing',
        tag: 'Data Engineering',
        iconImg: '/icons/icon-database.png',
        title: 'Automated Data Ingestion & Modeling',
        desc: 'Extract data from CRMs, Stripe, GA4, and databases into clean, tested PostgreSQL or BigQuery models.',
        deliverables: [
          'Scheduled Python / SQL pipelines',
          'Deduplication & schema validation',
          'PostgreSQL / BigQuery modeling',
          'Failure alerts & audit logs',
        ],
      },
      {
        id: 'bi',
        label: 'Custom BI & Executive Dashboards',
        tag: 'Decision Support',
        iconImg: '/icons/icon-analytics-dashboard.png',
        title: 'Role-Specific Analytics Interfaces',
        desc: 'Fast, interactive dashboards tailored for founders, operations leads, or client-facing reporting portals.',
        deliverables: [
          'Custom React / Next.js charts',
          'Power BI / Looker Studio builds',
          'Date-range & segment filters',
          'Scheduled PDF / CSV reports',
        ],
      },
      {
        id: 'tracking',
        label: 'Event & Funnel Instrumentation',
        tag: 'Measurement',
        iconImg: '/icons/icon-growth-chart.png',
        title: 'Accurate Product & Web Analytics',
        desc: 'Clean event schemas across web apps and marketing sites so conversion data is trustworthy.',
        deliverables: [
          'GA4 & server-side tracking',
          'Funnel & retention events',
          'UTM & source attribution',
          'Data quality verification',
        ],
      },
    ],
    exampleKicker: 'SHIPPED ANALYTICS PROOF',
    exampleHeading: 'Real-time student & platform analytics in production.',
    exampleCategory: 'Live Product Analytics',
    exampleTitle: 'CampusAxis — Integrated Platform Analytics',
    exampleSummary:
      'Built unified traffic, engagement, and resource-usage tracking to guide product decisions across thousands of active student sessions.',
    exampleTags: ['PostgreSQL', 'Event Tracking', 'Custom Dashboards', 'Web Vitals'],
    exampleImage: '/projects/campusaxis-analytics-proof.webp',
    exampleHref: '/projects/campusaxis-university-portal',
    deliverySteps: [
      {
        num: '01',
        title: 'Metric & Source Audit',
        desc: 'Define the exact KPIs you need and map where each source of truth lives.',
      },
      {
        num: '02',
        title: 'Pipeline & Warehouse Build',
        desc: 'Automate ingestion, cleaning, and metric definitions in SQL/Python.',
      },
      {
        num: '03',
        title: 'Dashboard & Team Rollout',
        desc: 'Deliver clean views with filters, exports, and automated refresh schedules.',
      },
    ],
    faqs: [
      {
        q: 'Can you pull data from multiple tools like Stripe, Zoho, and Google Analytics?',
        a: 'Yes. We build automated connectors that unify billing, CRM, product database, and marketing data into one warehouse.',
      },
      {
        q: 'Do you build custom web dashboards or use Power BI / Looker?',
        a: 'Both. We use Power BI/Looker Studio for internal speed, or build custom React/Next.js dashboards when you need client-facing portals.',
      },
      {
        q: 'How do you ensure data accuracy?',
        a: 'We add automated schema checks, row-count reconciliation, and clear metric definitions so numbers match your accounting/CRM.',
      },
      {
        q: 'Who owns the pipelines and queries?',
        a: 'You own 100% of the SQL models, Python scripts, and dashboard configurations.',
      },
    ],
    ctaHeading: 'Ready for one reliable source of truth?',
    ctaLead: 'Tell us what data sources you use and what decisions you need to make faster.',
  },

  'mobile-app-development': {
    slug: 'mobile-app-development',
    kicker: 'MOBILE APP DEVELOPMENT',
    heroTitlePrefix: 'Native-feel iOS & Android apps ',
    heroTitleHighlight: 'from one codebase.',
    heroLead:
      'Cross-platform React Native and Flutter applications engineered for offline resilience, push notifications, and smooth App Store delivery.',
    lottieSrc: '/lottie/mobile-app.json',
    lottieLabel: 'Mobile application interface animation',
    techs: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL'],
    demoHeading: 'Mobile Architecture',
    demoBadge: 'Interactive Layer View',
    demoStages: [
      {
        id: 'ui',
        short: '1. iOS & Android',
        title: '60fps Cross-Platform UI',
        desc: 'Shared TypeScript business logic with platform-native navigation gestures, safe areas, and responsive layouts.',
        tags: ['React Native / Expo', 'Native Gestures', 'iOS & Android'],
      },
      {
        id: 'offline',
        short: '2. Offline & Sync',
        title: 'Local Cache, Push & Biometrics',
        desc: 'Handle spotty mobile networks gracefully with local storage, background sync, push alerts, and FaceID/fingerprint auth.',
        tags: ['Offline Queue', 'Push Notifications', 'Biometric Auth'],
      },
      {
        id: 'store',
        short: '3. Store Release',
        title: 'App Store & Play Store Compliance',
        desc: 'Automated EAS/Fastlane builds, TestFlight beta distribution, and review-ready store submissions.',
        tags: ['App Store', 'Google Play', 'OTA Updates'],
      },
    ],
    problemKicker: 'MOBILE PITFALLS',
    problemHeading: 'Building two separate native apps doubles your cost and maintenance.',
    problemLead:
      'Maintaining separate Swift and Kotlin teams slows feature parity and creates inconsistent user experiences.',
    painPoints: [
      {
        title: 'Slow, buggy hybrid wrappers',
        desc: 'Cheap web-view wrappers feel sluggish, fail Apple review guidelines, and frustrate mobile users.',
      },
      {
        title: 'Broken offline & network states',
        desc: 'Mobile users lose signal in elevators and transit—apps without local caching lose user input.',
      },
      {
        title: 'Painful App Store rejections',
        desc: 'Missing privacy manifests, permission strings, or payment compliance rules delay launches by weeks.',
      },
    ],
    capabilitiesHeading: 'Mobile engineering built for real-world usage.',
    capabilitiesLead: 'Explore the mobile capabilities we deliver.',
    capabilities: [
      {
        id: 'cross-platform',
        label: 'React Native & Flutter Apps',
        tag: 'Core Engineering',
        iconImg: '/service-icons/mobile-app.png',
        title: 'Single-Codebase iOS & Android Apps',
        desc: 'Ship simultaneously to both app stores with shared logic, native modules, and crisp animations.',
        deliverables: [
          'React Native / Expo or Flutter',
          'TypeScript API client',
          'Deep linking & universal links',
          'Light & dark theme support',
        ],
      },
      {
        id: 'device-features',
        label: 'Push, Maps, Camera & Auth',
        tag: 'Device APIs',
        iconImg: '/icons/icon-cloud-network.png',
        title: 'Native Hardware & Cloud Integration',
        desc: 'Seamless integration with push notifications, geolocation, camera uploads, and secure token storage.',
        deliverables: [
          'FCM / APNs push notifications',
          'Biometric & OAuth login',
          'Camera, QR & file uploads',
          'Offline-first local sync',
        ],
      },
      {
        id: 'release-ops',
        label: 'Store Submission & Analytics',
        tag: 'Launch Ops',
        iconImg: '/icons/icon-rocket-launch.png',
        title: 'End-to-End Store Release Management',
        desc: 'Handle TestFlight, Play Console tracks, crash reporting, and over-the-air JS updates.',
        deliverables: [
          'App Store & Play Store setup',
          'Sentry crash & performance',
          'OTA bugfix deployments',
          'Full source code handover',
        ],
      },
    ],
    exampleKicker: 'CONNECTED PLATFORM EXPERIENCE',
    exampleHeading: 'Extending web platforms cleanly to mobile.',
    exampleCategory: 'Cross-Platform Delivery',
    exampleTitle: 'Shared API & Portal Architecture',
    exampleSummary:
      'Our mobile apps share typed APIs, authentication, and real-time notifications with your web platform—so data stays synchronized everywhere.',
    exampleTags: ['React Native', 'Expo', 'TypeScript', 'REST / GraphQL'],
    deliverySteps: [
      {
        num: '01',
        title: 'Flow & Prototype',
        desc: 'Design mobile-first screens, navigation, and offline edge cases before coding.',
      },
      {
        num: '02',
        title: 'TestFlight & Beta Builds',
        desc: 'Install weekly beta builds directly on your iOS and Android devices.',
      },
      {
        num: '03',
        title: 'Store Approval & Launch',
        desc: 'Complete store compliance, metadata, and production release.',
      },
    ],
    faqs: [
      {
        q: 'Should we choose React Native or native Swift/Kotlin?',
        a: 'For 95% of business, SaaS, and marketplace apps, React Native delivers native performance at roughly half the cost and time.',
      },
      {
        q: 'Can you connect the mobile app to our existing web backend?',
        a: 'Yes. We integrate directly with your existing REST/GraphQL APIs, authentication, and database.',
      },
      {
        q: 'Do you handle Apple App Store and Google Play submission?',
        a: 'Yes. We prepare store builds, privacy disclosures, and guide your accounts through approval.',
      },
      {
        q: 'Do we get the full source code?',
        a: 'Yes, 100% of the mobile repository and build configuration belongs to you.',
      },
    ],
    ctaHeading: 'Ready to put your product in your users’ pockets?',
    ctaLead: 'Share your mobile app scope and target launch timeline.',
  },

  'technical-consulting': {
    slug: 'technical-consulting',
    kicker: 'TECHNICAL CONSULTING & CTO ADVISORY',
    heroTitlePrefix: 'Make the right architecture calls ',
    heroTitleHighlight: 'before you build.',
    heroLead:
      'Fractional CTO guidance, system architecture audits, vendor code reviews, and technical roadmaps for founders and growing teams.',
    lottieSrc: '/lottie/security-it.json',
    lottieLabel: 'Technical consulting and security architecture animation',
    techs: ['Next.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
    demoHeading: 'Diagnostic Workflow',
    demoBadge: 'Interactive Advisory',
    demoStages: [
      {
        id: 'audit',
        short: '1. System Audit',
        title: 'Codebase, Security & Bottleneck Review',
        desc: 'Deep inspection of your repository, database queries, cloud costs, and deployment risks with a prioritized fix list.',
        tags: ['Architecture Audit', 'Security Check', 'Performance'],
      },
      {
        id: 'roadmap',
        short: '2. Roadmap',
        title: 'Build-vs-Buy & Stack Decisions',
        desc: 'Clear technical blueprint, milestone estimates, and realistic team sizing so you never overbuild or pick the wrong vendor.',
        tags: ['Stack Selection', 'Scope Blueprint', 'Budget Clarity'],
      },
      {
        id: 'enable',
        short: '3. Enablement',
        title: 'Engineering Standards & Rescue Execution',
        desc: 'Unblock stuck teams, establish PR/CI standards, or transition smoothly into a Megicode delivery sprint.',
        tags: ['Team Unblocking', 'CI Standards', 'Vendor Review'],
      },
    ],
    problemKicker: 'COSTLY TECHNICAL MISTAKES',
    problemHeading: 'One wrong architecture decision costs months of rework.',
    problemLead:
      'Non-technical founders and busy product leaders often have no independent engineer to sanity-check agency quotes or legacy code.',
    painPoints: [
      {
        title: 'Opaque agency estimates and timelines',
        desc: 'Proposals vary by 5x in price without explaining what is actually being built or why.',
      },
      {
        title: 'Slow, brittle legacy codebases',
        desc: 'Every small feature breaks something else because technical debt and missing tests were ignored.',
      },
      {
        title: 'Unclear AI feasibility',
        desc: 'Teams struggle to separate genuine AI leverage from expensive hype before committing budget.',
      },
    ],
    capabilitiesHeading: 'Senior engineering judgment on demand.',
    capabilitiesLead: 'Select an advisory track to see what you receive.',
    capabilities: [
      {
        id: 'roadmap-scoping',
        label: 'Product & Architecture Blueprint',
        tag: 'Pre-Build Clarity',
        iconImg: '/icons/icon-lightbulb.png',
        title: 'Technical Scoping Before You Spend',
        desc: 'Get a complete system architecture, database plan, third-party API breakdown, and realistic build estimate.',
        deliverables: [
          'System & database diagram',
          'Build-vs-buy recommendations',
          'Milestone & budget breakdown',
          'RFP / vendor evaluation',
        ],
      },
      {
        id: 'code-audit',
        label: 'Codebase & Security Audit',
        tag: 'Rescue & Due Diligence',
        iconImg: '/icons/icon-security-badge.png',
        title: 'Independent Code & Risk Assessment',
        desc: 'Audit an existing product for performance bottlenecks, security gaps, and maintainability before scaling or investing.',
        deliverables: [
          'Repository & dependency audit',
          'Query & latency profiling',
          'Auth & data security review',
          'Prioritized remediation plan',
        ],
      },
      {
        id: 'fractional-cto',
        label: 'Fractional CTO Advisory',
        tag: 'Ongoing Guidance',
        iconImg: '/service-icons/consulting.png',
        title: 'Weekly Principal-Level Leadership',
        desc: 'Ongoing architecture reviews, hiring support, sprint planning, and technical decision support.',
        deliverables: [
          'Weekly leadership check-ins',
          'PR & architecture reviews',
          'Developer hiring interviews',
          'Investor tech due diligence',
        ],
      },
    ],
    exampleKicker: 'ADVISORY DELIVERABLE',
    exampleHeading: 'Concrete technical clarity in days, not months.',
    exampleCategory: 'Architecture & Rescue',
    exampleTitle: 'Actionable Blueprints & Prioritized Fix Roadmaps',
    exampleSummary:
      'Every consulting engagement ends with concrete written artifacts—architecture diagrams, prioritized issue lists, and clear next steps.',
    exampleTags: ['System Design', 'Code Audit', 'Tech Due Diligence', 'AI Feasibility'],
    deliverySteps: [
      {
        num: '01',
        title: 'Context & Access',
        desc: 'Share your goals, repository, or vendor proposals under NDA.',
      },
      {
        num: '02',
        title: 'Deep Technical Review',
        desc: 'Our principal engineers evaluate architecture, security, cost, and feasibility.',
      },
      {
        num: '03',
        title: 'Blueprint & Walkthrough',
        desc: 'Receive a written roadmap and walk through every recommendation live.',
      },
    ],
    faqs: [
      {
        q: 'Can we hire Megicode just for a roadmap or code audit before committing to a build?',
        a: 'Yes. Many clients start with a 1–2 week technical blueprint or audit and use it either with us or their internal team.',
      },
      {
        q: 'Do you sign NDAs before reviewing our codebase or idea?',
        a: 'Yes. Mutual NDAs are standard before any repository or business document access.',
      },
      {
        q: 'Can you help evaluate or rescue a stalled project from another agency?',
        a: 'Yes. We audit what is salvageable, stabilize deployments, and lay out a clean recovery plan.',
      },
      {
        q: 'Who conducts the consulting sessions?',
        a: 'Senior principal architects and founders—never junior account managers.',
      },
    ],
    ctaHeading: 'Need an honest second opinion on your tech?',
    ctaLead: 'Book a technical advisory call to review your architecture, code, or roadmap.',
  },

  'growth-marketing-seo': {
    slug: 'growth-marketing-seo',
    kicker: 'GROWTH MARKETING & TECHNICAL SEO',
    heroTitlePrefix: 'Turn search intent into ',
    heroTitleHighlight: 'qualified pipeline.',
    heroLead:
      'Technical SEO, Core Web Vitals optimization, high-intent landing pages, and conversion tracking built for SaaS and B2B service teams.',
    lottieSrc: '/lottie/growth-seo.json',
    lottieLabel: 'Growth marketing and SEO trajectory animation',
    techs: ['Next.js', 'Google Analytics', 'React', 'TypeScript'],
    demoHeading: 'Growth Funnel System',
    demoBadge: 'Interactive Funnel View',
    demoStages: [
      {
        id: 'tech-seo',
        short: '1. Technical SEO',
        title: 'Crawlability, Schema & Core Web Vitals',
        desc: 'Fix indexing blockers, canonical tags, sitemap coverage, structured JSON-LD data, and page speed.',
        tags: ['JSON-LD Schema', 'Core Web Vitals', 'Clean Indexing'],
      },
      {
        id: 'content',
        short: '2. High-Intent Pages',
        title: 'Bottom-of-Funnel Service & Solution Pages',
        desc: 'Target real buyer searches with clear value propositions, structured proof, and fast paths to inquiry.',
        tags: ['Buyer Intent', 'Editorial Copy', 'Internal Linking'],
      },
      {
        id: 'cro',
        short: '3. Conversion Ops',
        title: 'Tracking, Attribution & CRO',
        desc: 'Measure real form submissions and booked calls—not vanity impressions—and iterate on page conversion.',
        tags: ['GA4 Events', 'CRO Testing', 'Lead Attribution'],
      },
    ],
    problemKicker: 'WHY TRAFFIC DOESN’T CONVERT',
    problemHeading: 'Traffic without technical health or clear positioning wastes budget.',
    problemLead:
      'Slow pages, broken canonicals, and generic blog posts bring visitors who never book a call.',
    painPoints: [
      {
        title: 'Technical SEO errors hiding good pages',
        desc: 'Duplicate URLs, missing schema, and slow JavaScript rendering prevent search engines from ranking key pages.',
      },
      {
        title: 'Content written for algorithms instead of buyers',
        desc: 'Generic keyword-stuffed articles fail to build trust with technical or B2B decision-makers.',
      },
      {
        title: 'Disconnected analytics',
        desc: 'Teams track pageviews without knowing which pages or queries actually drive qualified inquiries.',
      },
    ],
    capabilitiesHeading: 'Engineering-backed SEO & conversion growth.',
    capabilitiesLead: 'Select a growth layer to inspect our deliverables.',
    capabilities: [
      {
        id: 'technical-seo',
        label: 'Technical SEO & Web Vitals',
        tag: 'Site Health',
        iconImg: '/icons/icon-global-web.png',
        title: 'Clean Indexing, Speed & Structured Data',
        desc: 'Audit and fix Next.js/React rendering, sitemaps, redirects, metadata, and Schema.org structured data directly in code.',
        deliverables: [
          'Full technical crawl & fix',
          'JSON-LD Schema implementation',
          'Core Web Vitals optimization',
          'Canonical & redirect hygiene',
        ],
      },
      {
        id: 'content-strategy',
        label: 'High-Intent Pages & Content',
        tag: 'Organic Pipeline',
        iconImg: '/icons/icon-content-publish.png',
        title: 'Buyer-Focused Landing Pages & Guides',
        desc: 'Structure service pages, comparisons, and practical technical guides around real customer questions.',
        deliverables: [
          'Keyword & intent mapping',
          'Service page conversion copy',
          'Internal link architecture',
          'Editorial content briefs',
        ],
      },
      {
        id: 'cro-analytics',
        label: 'CRO & Conversion Tracking',
        tag: 'Measurement',
        iconImg: '/icons/icon-growth-chart.png',
        title: 'Turn Existing Traffic Into Booked Calls',
        desc: 'Instrument form, CTA, and calendar events accurately and refine page hierarchy to lift conversion rates.',
        deliverables: [
          'GA4 & Search Console setup',
          'CTA & form funnel tracking',
          'Landing page UX improvements',
          'Monthly reporting & sprint plan',
        ],
      },
    ],
    exampleKicker: 'SHIPPED GROWTH SYSTEM',
    exampleHeading: 'High-converting agency website & funnel.',
    exampleCategory: 'SEO & Conversion Architecture',
    exampleTitle: 'Wajdan Digital Alchemy — Growth System Website',
    exampleSummary:
      'Built a Next.js conversion platform engineered for Core Web Vitals, clean technical SEO, and frictionless audit booking.',
    exampleTags: ['Technical SEO', 'Next.js', 'CRO', 'Core Web Vitals'],
    exampleImage: '/images/wajdan.png',
    exampleHref: '/projects/wajdan-growth-system-website',
    deliverySteps: [
      {
        num: '01',
        title: 'Technical & Funnel Audit',
        desc: 'Identify indexing issues, speed bottlenecks, and highest-impact conversion leaks.',
      },
      {
        num: '02',
        title: 'Code & Content Execution',
        desc: 'Ship technical SEO fixes, schema, and high-intent pages directly in your codebase.',
      },
      {
        num: '03',
        title: 'Measure & Iterate',
        desc: 'Track Search Console queries and real inquiry conversions every sprint.',
      },
    ],
    faqs: [
      {
        q: 'Do you implement technical SEO fixes directly in code?',
        a: 'Yes. Because we are engineers, we fix Next.js metadata, sitemaps, schema, redirects, and Web Vitals directly in the repo.',
      },
      {
        q: 'How long does organic SEO take to show results?',
        a: 'Technical fixes and CRO improvements impact indexing and conversion within weeks; organic ranking gains compound over 2–4 months.',
      },
      {
        q: 'Do you write generic AI blog spam?',
        a: 'No. We focus on high-intent service pages and accurate, helpful content tailored to real buyer questions.',
      },
      {
        q: 'Can you integrate Search Console and GA4 conversion tracking?',
        a: 'Yes. Every engagement includes clean event tracking for forms, CTAs, and booking flows.',
      },
    ],
    ctaHeading: 'Want your website to generate consistent qualified leads?',
    ctaLead: 'Request a technical SEO and conversion review for your site.',
  },
};
