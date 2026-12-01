import type { FaqEntry } from './EditorialPrimitives';
import type { HeroVisualVariant } from './ServiceHeroVisuals';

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
  layoutVariant?: 'zig-zag' | 'dark-spotlight' | 'open-grid';
  kicker: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroLead: string;
  primaryCtaLabel: string;
  heroVisual: HeroVisualVariant;
  lottieSrc: string;
  lottieLabel: string;
  faqIllustration?: string;
  techs: string[];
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
  exampleIllustration?: string;
  exampleHref?: string;
  deliverySteps: { num: string; title: string; desc: string }[];
  faqs: FaqEntry[];
  ctaHeading: string;
  ctaLead: string;
}

export const editorialConfigs: Record<string, EditorialServiceConfig> = {
  'ai-automation-agents': {
    slug: 'ai-automation-agents',
    layoutVariant: 'zig-zag',
    kicker: 'AI & WORKFLOW AUTOMATION',
    heroTitlePrefix: 'Stop doing work your ',
    heroTitleHighlight: 'software could handle.',
    heroLead:
      'Connect inquiry capture, lead qualification, CRM updates, booking, and team follow-ups with deterministic workflows and controlled AI triage.',
    primaryCtaLabel: 'Discuss Your Workflow',
    heroVisual: 'ai-automation',
    lottieSrc: '/lottie/automation-gears.json',
    lottieLabel: 'Workflow automation gears animation',
    techs: ['Python', 'OpenAI', 'Node.js', 'Zapier'],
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
    capabilitiesLead: 'Practical workflow scenarios we design, test, and monitor.',
    capabilities: [
      {
        id: 'receptionist',
        label: 'WhatsApp & Web Intake',
        tag: 'Lead Capture',
        iconImg: '/icons/icon-support-agent.png',
        title: 'Conversational Intake & Booking Flows',
        desc: 'Handle FAQs, qualify inquiries, collect intake details, and route bookings with clear escalation to staff.',
        deliverables: [
          'WhatsApp & web intake',
          'Qualification rules',
          'Calendar booking',
          'Human handoff',
        ],
      },
      {
        id: 'crm-workflows',
        label: 'CRM & Pipeline Sync',
        tag: 'Revenue Ops',
        iconImg: '/icons/icon-automation-gear.png',
        title: 'End-to-End Lead & Follow-Up Pipelines',
        desc: 'Route leads, update deal stages, send reminders, and generate structured team notifications automatically.',
        deliverables: [
          'CRM synchronization',
          'Automated reminders',
          'Duplicate checks',
          'Slack & email alerts',
        ],
      },
      {
        id: 'middleware',
        label: 'APIs & Middleware',
        tag: 'System Sync',
        iconImg: '/icons/icon-api-plug.png',
        title: 'Reliable Cross-App Integration',
        desc: 'Connect legacy software, spreadsheets, webhooks, and third-party APIs with logging and error retries.',
        deliverables: [
          'Python & Node.js workers',
          'Webhook orchestration',
          'Error retries',
          'Operator runbooks',
        ],
      },
      {
        id: 'reporting',
        label: 'Document & Ops Routing',
        tag: 'Back Office',
        iconImg: '/icons/icon-analytics-dashboard.png',
        title: 'Structured Extraction & Reporting',
        desc: 'Parse incoming forms, PDFs, or order updates into clean database records without manual re-typing.',
        deliverables: [
          'Schema validation',
          'Structured exports',
          'Audit logging',
          'Role-based alerts',
        ],
      },
    ],
    exampleKicker: 'SHIPPED WORKFLOW EXAMPLE',
    exampleHeading: 'Clinic booking and patient intake workflow.',
    exampleCategory: 'Client Platform · Healthcare Operations',
    exampleTitle: 'The Aesthetics Place — Booking & Intake Platform',
    exampleSummary:
      'Integrated appointment capture, patient intake workflows, and staff scheduling into one connected system—replacing manual WhatsApp and spreadsheet coordination.',
    exampleTags: ['Python', 'Next.js', 'Booking Workflow', 'Staff Handoff'],
    exampleImage: '/images/aesthetics-clinic.png',
    exampleHref: '/projects/aesthetics-clinic-platform',
    deliverySteps: [
      { num: '01', title: 'Audit', desc: 'Map manual steps, edge cases, and API touchpoints.' },
      {
        num: '02',
        title: 'Build',
        desc: 'Implement workflows with validation and safe human fallbacks.',
      },
      {
        num: '03',
        title: 'Test',
        desc: 'Verify edge cases, rate limits, and error handling on staging.',
      },
      { num: '04', title: 'Monitor', desc: 'Deploy with logging, alerts, and team runbooks.' },
    ],
    faqs: [
      {
        q: 'Can you automate legacy systems without modern APIs?',
        a: 'Yes. We combine official APIs, webhooks, custom middleware, and controlled database or browser integrations to connect older tools safely.',
      },
      {
        q: 'What tools and stack do you use?',
        a: 'We choose the right tool per workflow—typically Python, Node.js, LLM APIs where helpful, n8n, Zapier, Make, and direct REST/webhook integrations.',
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
    ctaLead: 'Book a workflow audit to identify your highest-leverage automation targets.',
  },

  'ai-saas-mvp-development': {
    slug: 'ai-saas-mvp-development',
    layoutVariant: 'dark-spotlight',
    faqIllustration: '/images/services/illustrations/wireframe-to-app.svg',
    kicker: 'SAAS & MVP DEVELOPMENT',
    heroTitlePrefix: 'From your first idea to ',
    heroTitleHighlight: 'your first users.',
    heroLead:
      'Launch a focused SaaS product with authentication, relational databases, billing, admin controls, and optional AI capabilities—scoped to ship without bloat.',
    primaryCtaLabel: 'Discuss Your MVP',
    heroVisual: 'ai-saas',
    lottieSrc: '/lottie/ai-brain.json',
    lottieLabel: 'SaaS product intelligence animation',
    techs: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'OpenAI'],
    problemKicker: 'WHY MVPS STALL',
    problemHeading: 'Most founders lose months before reaching their first user.',
    problemLead:
      'Over-engineered architectures and unprioritized feature wishlists delay real market validation.',
    painPoints: [
      {
        title: 'Building features users never asked for',
        desc: 'Without strict MVP scoping, budgets disappear into edge cases before the core product loop is tested.',
      },
      {
        title: 'Forcing AI where simple software works better',
        desc: 'Great SaaS products solve a clear workflow first—adding AI only where it genuinely saves time or improves accuracy.',
      },
      {
        title: 'Missing SaaS fundamentals',
        desc: 'Auth, multi-tenant permissions, billing webhooks, and admin visibility are often bolted on too late.',
      },
    ],
    capabilitiesHeading: 'Everything required to launch and charge users.',
    capabilitiesLead: 'Core SaaS layers engineered for clean iteration after launch.',
    capabilities: [
      {
        id: 'saas-core',
        label: 'Auth & Workspaces',
        tag: 'SaaS Foundation',
        iconImg: '/icons/icon-security-badge.png',
        title: 'Authentication & Multi-Tenant Roles',
        desc: 'User onboarding, organization workspaces, and role-based permissions built cleanly from day one.',
        deliverables: ['OAuth & email login', 'Workspace roles', 'Session security', 'Email flows'],
      },
      {
        id: 'billing',
        label: 'Billing & Subscriptions',
        tag: 'Monetization',
        iconImg: '/icons/icon-database.png',
        title: 'Stripe Subscriptions & Usage Controls',
        desc: 'Reliable checkout, webhook handling, plan upgrades, and customer billing portals.',
        deliverables: ['Stripe checkout', 'Webhook sync', 'Plan gating', 'Invoice history'],
      },
      {
        id: 'ai-engine',
        label: 'Optional AI Modules',
        tag: 'Applied AI',
        iconImg: '/service-icons/ai-saas-mvp.png',
        title: 'Targeted AI & RAG Features (When Needed)',
        desc: 'Add streaming assistants, document extraction, or semantic search with token and cost controls.',
        deliverables: ['LLM API integration', 'Document RAG', 'Usage quotas', 'Structured outputs'],
      },
      {
        id: 'admin-ops',
        label: 'Admin Console',
        tag: 'Operator Control',
        iconImg: '/icons/icon-analytics-dashboard.png',
        title: 'Founder & Support Visibility',
        desc: 'Monitor active accounts, subscription status, and support flags from one internal dashboard.',
        deliverables: ['User management', 'Activity logs', 'Feature flags', 'CI/CD deployment'],
      },
    ],
    exampleKicker: 'SHIPPED PRODUCT EXAMPLE',
    exampleHeading: 'Production web platform serving active student users.',
    exampleCategory: 'In-House Product · Web Platform',
    exampleTitle: 'CampusAxis — University Student Portal',
    exampleSummary:
      'Architected and launched a multi-module student platform with structured academic tools, content moderation, and real-time analytics.',
    exampleTags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Admin Console'],
    exampleImage: '/images/campusaxis.png',
    exampleHref: '/projects/campusaxis-university-portal',
    deliverySteps: [
      {
        num: '01',
        title: 'MVP Scoping',
        desc: 'Define the core user journey, database schema, and launch milestone.',
      },
      {
        num: '02',
        title: 'Weekly Staging Builds',
        desc: 'Test working software every week as auth, core features, and billing come together.',
      },
      {
        num: '03',
        title: 'Launch & Handover',
        desc: 'Deploy to production with documentation and source code transfer per agreement.',
      },
    ],
    faqs: [
      {
        q: 'Does our SaaS product have to include AI?',
        a: 'No. We build both traditional SaaS platforms and AI-enabled products—we only recommend AI where it solves a concrete user problem.',
      },
      {
        q: 'Do non-technical founders need to write technical specs first?',
        a: 'No. We help translate your product idea into clear user stories, wireframes, and a technical roadmap during scoping.',
      },
      {
        q: 'Who owns the codebase?',
        a: 'Custom application code and repository ownership transfer to you upon milestone completion, subject to project agreement and third-party licenses.',
      },
      {
        q: 'Can we scale the MVP into a full product later?',
        a: 'Yes. We build on Next.js, TypeScript, and PostgreSQL so you can iterate cleanly without rebuilding.',
      },
    ],
    ctaHeading: 'Ready to ship your first product version?',
    ctaLead: 'Discuss your scope and get a clear milestone plan.',
  },

  'cloud-devops': {
    slug: 'cloud-devops',
    layoutVariant: 'zig-zag',
    kicker: 'CLOUD INFRASTRUCTURE & DEVOPS',
    heroTitlePrefix: 'Less deployment stress. ',
    heroTitleHighlight: 'More reliable releases.',
    heroLead:
      'Automated CI/CD pipelines, containerized builds, staging parity, and monitoring on AWS, Vercel, and Docker.',
    primaryCtaLabel: 'Review Your Infrastructure',
    heroVisual: 'cloud-devops',
    lottieSrc: '/lottie/cloud-devops.json',
    lottieLabel: 'Cloud infrastructure and DevOps animation',
    techs: ['AWS', 'Docker', 'Terraform', 'PostgreSQL'],
    problemKicker: 'INFRASTRUCTURE FRICTION',
    problemHeading: 'Manual deployments and fragile servers slow every release.',
    problemLead:
      'When deployments depend on manual server steps, every release carries unnecessary operational risk.',
    painPoints: [
      {
        title: 'Inconsistent manual deployments',
        desc: 'Mismatched environment variables and manual build steps cause avoidable staging-to-production surprises.',
      },
      {
        title: 'Limited visibility into errors',
        desc: 'Teams often hear about failures from users instead of automated health checks and structured logs.',
      },
      {
        title: 'Unmonitored cloud spend',
        desc: 'Over-provisioned instances and forgotten staging resources inflate monthly hosting bills.',
      },
    ],
    capabilitiesHeading: 'Practical DevOps for growing engineering teams.',
    capabilitiesLead: 'Core cloud, automation, and monitoring foundations we configure.',
    capabilities: [
      {
        id: 'cicd',
        label: 'CI/CD Pipelines',
        tag: 'Automation',
        iconImg: '/icons/icon-rocket-launch.png',
        title: 'Automated Build, Test & Release',
        desc: 'GitHub Actions workflows with preview environments, type/lint gates, and repeatable deployments.',
        deliverables: ['GitHub Actions', 'PR preview links', 'Staging parity', 'Rollback scripts'],
      },
      {
        id: 'containers',
        label: 'AWS & Docker',
        tag: 'Cloud Hosting',
        iconImg: '/icons/icon-cloud-server.png',
        title: 'Containerized & Repeatable Hosting',
        desc: 'Clean AWS, Docker, and Vercel setups defined in code so environments are predictable and documented.',
        deliverables: [
          'Docker multi-stage',
          'Terraform templates',
          'Managed PostgreSQL',
          'CDN & SSL',
        ],
      },
      {
        id: 'backups',
        label: 'Backups & Recovery',
        tag: 'Data Safety',
        iconImg: '/icons/icon-database.png',
        title: 'Automated Backups & Restore Drills',
        desc: 'Scheduled database snapshots and tested recovery procedures before you ever need them.',
        deliverables: [
          'Automated snapshots',
          'Retention rules',
          'Restore verification',
          'Migration safety',
        ],
      },
      {
        id: 'monitoring',
        label: 'Observability',
        tag: 'Visibility',
        iconImg: '/icons/icon-shield-check.png',
        title: 'Health Checks, Logs & Alerts',
        desc: 'Structured error tracking and uptime notifications routed to your engineering team.',
        deliverables: ['Uptime checks', 'Error alerting', 'Log aggregation', 'Operator runbooks'],
      },
    ],
    exampleKicker: 'REFERENCE ARCHITECTURE',
    exampleHeading: 'Standardized staging-to-production workflow.',
    exampleCategory: 'Illustrative Reference Architecture',
    exampleTitle: 'Next.js + PostgreSQL Containerized Release Pipeline',
    exampleSummary:
      'Separates pull-request validation, staging verification, encrypted secret management, and scheduled database backups into a repeatable workflow.',
    exampleTags: ['AWS', 'Docker', 'GitHub Actions', 'PostgreSQL'],
    deliverySteps: [
      {
        num: '01',
        title: 'Infrastructure Audit',
        desc: 'Review hosting, deployment bottlenecks, secret handling, and cloud spend.',
      },
      {
        num: '02',
        title: 'Pipeline & IaC Setup',
        desc: 'Containerize services, automate CI/CD, and align staging with production.',
      },
      {
        num: '03',
        title: 'Monitoring & Runbooks',
        desc: 'Configure alerts, backup schedules, and clear recovery documentation.',
      },
    ],
    faqs: [
      {
        q: 'Which cloud providers do you work with?',
        a: 'Primarily AWS, Vercel, DigitalOcean, Cloudflare, and managed PostgreSQL providers.',
      },
      {
        q: 'Can you improve an existing deployment pipeline without disrupting users?',
        a: 'Yes. We build and verify the new pipeline in parallel on staging before switching traffic over.',
      },
      {
        q: 'Do you help review existing cloud costs?',
        a: 'Yes. We audit unused resources, right-size compute, and add caching where appropriate.',
      },
      {
        q: 'Do we retain full control of our cloud accounts?',
        a: 'Always. Everything is deployed inside your own cloud and GitHub accounts.',
      },
    ],
    ctaHeading: 'Need calmer, more reliable deployments?',
    ctaLead: 'Book an infrastructure review to streamline your CI/CD and cloud setup.',
  },

  'data-analytics': {
    slug: 'data-analytics',
    layoutVariant: 'dark-spotlight',
    kicker: 'DATA & ANALYTICS',
    heroTitlePrefix: "See what's happening ",
    heroTitleHighlight: 'across your business.',
    heroLead:
      'Unified data pipelines, clean SQL models, and custom dashboards that replace scattered spreadsheets with one reliable view.',
    primaryCtaLabel: 'Discuss Your Reporting Needs',
    heroVisual: 'data-analytics',
    lottieSrc: '/lottie/analytics-data.json',
    lottieLabel: 'Data analytics and reporting animation',
    techs: ['Python', 'PostgreSQL', 'Google Analytics', 'React'],
    problemKicker: 'DATA FRAGMENTATION',
    problemHeading: 'Decisions slow down when spreadsheets disagree.',
    problemLead:
      'Marketing, sales, and finance often pull conflicting exports from separate tools—wasting hours reconciling basic numbers.',
    painPoints: [
      {
        title: 'Hours lost to manual CSV exports',
        desc: 'Teams spend Monday mornings merging spreadsheets instead of acting on operational data.',
      },
      {
        title: 'Conflicting metric definitions',
        desc: 'Revenue, active users, and retention mean different things across tools without a shared SQL layer.',
      },
      {
        title: 'Dashboards nobody uses',
        desc: 'Overcrowded BI screens bury the 5–6 operational metrics decision-makers actually need.',
      },
    ],
    capabilitiesHeading: 'From raw sources to clear reporting.',
    capabilitiesLead: 'Practical data engineering and dashboard layers we build.',
    capabilities: [
      {
        id: 'etl',
        label: 'Data Ingestion',
        tag: 'Pipelines',
        iconImg: '/icons/icon-database.png',
        title: 'Automated ETL & Data Cleaning',
        desc: 'Pull records from CRMs, Stripe, GA4, and product databases into clean, tested PostgreSQL or BigQuery tables.',
        deliverables: [
          'Python / SQL pipelines',
          'Deduplication',
          'Schema checks',
          'Failure alerts',
        ],
      },
      {
        id: 'bi',
        label: 'Custom Dashboards',
        tag: 'Decision Support',
        iconImg: '/icons/icon-analytics-dashboard.png',
        title: 'Role-Specific BI & Reporting Portals',
        desc: 'Clean, filterable dashboards built in React/Next.js or Power BI / Looker Studio for internal or client use.',
        deliverables: [
          'Interactive filters',
          'Executive KPIs',
          'CSV / PDF exports',
          'Scheduled refresh',
        ],
      },
      {
        id: 'tracking',
        label: 'Product Analytics',
        tag: 'Measurement',
        iconImg: '/icons/icon-growth-chart.png',
        title: 'Event & Funnel Instrumentation',
        desc: 'Consistent event tracking across web apps and marketing sites so conversion data stays trustworthy.',
        deliverables: [
          'GA4 & server events',
          'Funnel tracking',
          'UTM attribution',
          'QA verification',
        ],
      },
      {
        id: 'modeling',
        label: 'SQL Modeling',
        tag: 'Governance',
        iconImg: '/icons/icon-code-editor.png',
        title: 'Shared Metric Definitions',
        desc: 'Documented SQL transformations so every department works from identical numbers.',
        deliverables: [
          'Documented SQL views',
          'Cohort queries',
          'Row-count checks',
          'Handover docs',
        ],
      },
    ],
    exampleKicker: 'AUTHENTIC ANALYTICS PROOF',
    exampleHeading: 'Live platform traffic & engagement analytics.',
    exampleCategory: 'In-House Product · CampusAxis',
    exampleTitle: 'CampusAxis — Platform Analytics Evidence',
    exampleSummary:
      'Integrated analytics tracking across the CampusAxis student portal to monitor page engagement, tool usage, and organic search performance.',
    exampleTags: ['PostgreSQL', 'Event Tracking', 'Google Analytics', 'Reporting'],
    exampleImage: '/projects/campusaxis-analytics-proof.webp',
    exampleHref: '/projects/campusaxis-university-portal',
    deliverySteps: [
      {
        num: '01',
        title: 'Metric & Source Audit',
        desc: 'Define the KPIs you need and map where each source of truth lives.',
      },
      {
        num: '02',
        title: 'Pipeline & Modeling',
        desc: 'Automate ingestion, cleaning, and shared SQL metric definitions.',
      },
      {
        num: '03',
        title: 'Dashboard Rollout',
        desc: 'Deliver clean views with filters, exports, and scheduled updates.',
      },
    ],
    faqs: [
      {
        q: 'Can you pull data from Stripe, Zoho, and Google Analytics together?',
        a: 'Yes. We build automated connectors that unify billing, CRM, product database, and web analytics data.',
      },
      {
        q: 'Do you build custom web dashboards or use Power BI / Looker Studio?',
        a: 'Both. We use Power BI/Looker Studio for internal speed, or custom React/Next.js dashboards for client-facing portals.',
      },
      {
        q: 'How do you verify data accuracy?',
        a: 'We add schema checks and row-count reconciliation against your source systems.',
      },
      {
        q: 'Who owns the pipelines and queries?',
        a: 'Custom scripts, SQL models, and dashboard configurations transfer to you per project agreement.',
      },
    ],
    ctaHeading: 'Ready for one reliable view of your numbers?',
    ctaLead: 'Tell us what data sources you use and what decisions you need to make faster.',
  },

  'mobile-app-development': {
    slug: 'mobile-app-development',
    layoutVariant: 'zig-zag',
    kicker: 'MOBILE APP DEVELOPMENT',
    heroTitlePrefix: 'Your product, wherever ',
    heroTitleHighlight: 'your customers go.',
    heroLead:
      'iOS and Android applications engineered with React Native or Flutter for responsive layouts, offline resilience, push alerts, and App Store release.',
    primaryCtaLabel: 'Discuss Your Mobile App',
    heroVisual: 'mobile-app',
    lottieSrc: '/lottie/mobile-app.json',
    lottieLabel: 'Mobile application interface animation',
    techs: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL'],
    problemKicker: 'MOBILE EXPERIENCE GAPS',
    problemHeading: 'Desktop web apps break down when customers are on the move.',
    problemLead:
      'Mobile users expect fast gesture navigation, offline resilience, and timely push notifications—not a cramped web wrapper.',
    painPoints: [
      {
        title: 'Sluggish web-view wrappers',
        desc: 'Thin mobile wrappers feel unresponsive, miss native gestures, and struggle with store review guidelines.',
      },
      {
        title: 'Lost data on weak connections',
        desc: 'Users in transit or on-site lose form progress when mobile apps lack local caching and sync queues.',
      },
      {
        title: 'Store submission delays',
        desc: 'Missing privacy disclosures, permission prompts, or build signing setups stall iOS and Android launches.',
      },
    ],
    capabilitiesHeading: 'Mobile engineering built for daily use.',
    capabilitiesLead: 'Core mobile capabilities from UI through App Store release.',
    capabilities: [
      {
        id: 'cross-platform',
        label: 'Cross-Platform Apps',
        tag: 'iOS & Android',
        iconImg: '/service-icons/mobile-app.png',
        title: 'React Native & Flutter Applications',
        desc: 'Platform-appropriate navigation, responsive layouts, and shared TypeScript business logic.',
        deliverables: [
          'React Native / Flutter',
          'Typed API client',
          'Deep linking',
          'Light & dark themes',
        ],
      },
      {
        id: 'offline-push',
        label: 'Offline & Push',
        tag: 'Device Capabilities',
        iconImg: '/icons/icon-cloud-network.png',
        title: 'Local Storage, Push & Biometrics',
        desc: 'Keep users productive on spotty connections with local caching, push alerts, and biometric sign-in.',
        deliverables: ['APNs / FCM push', 'Offline queue', 'FaceID / TouchID', 'Camera & QR'],
      },
      {
        id: 'api-sync',
        label: 'Backend & Portal Sync',
        tag: 'Connected Stack',
        iconImg: '/icons/icon-api-plug.png',
        title: 'Shared APIs with Your Web Platform',
        desc: 'Connect mobile apps directly to your existing web portal, CRM, and authentication.',
        deliverables: [
          'REST / GraphQL sync',
          'Shared user roles',
          'Real-time updates',
          'Media uploads',
        ],
      },
      {
        id: 'store-ops',
        label: 'Store Compliance',
        tag: 'Release Ops',
        iconImg: '/icons/icon-rocket-launch.png',
        title: 'TestFlight & Play Store Submission',
        desc: 'Automated build pipelines, beta testing tracks, crash reporting, and store review preparation.',
        deliverables: ['App Store setup', 'Play Console tracks', 'Crash monitoring', 'OTA updates'],
      },
    ],
    exampleKicker: 'CONNECTED ARCHITECTURE',
    exampleHeading: 'Extending web platforms cleanly to mobile.',
    exampleCategory: 'Reference Architecture',
    exampleTitle: 'Shared API & Portal Architecture',
    exampleSummary:
      'Mobile apps share typed REST/GraphQL APIs, authentication, and notification triggers with your web platform so data stays consistent everywhere.',
    exampleTags: ['React Native', 'Expo', 'TypeScript', 'PostgreSQL'],
    exampleIllustration: '/images/services/illustrations/mobile-interface.svg',
    deliverySteps: [
      {
        num: '01',
        title: 'Mobile Flows',
        desc: 'Design touch-first screens, navigation, and offline states.',
      },
      {
        num: '02',
        title: 'Device Beta Builds',
        desc: 'Test weekly builds directly on your iOS and Android devices.',
      },
      {
        num: '03',
        title: 'Store Release',
        desc: 'Complete store compliance, metadata, and production launch.',
      },
    ],
    faqs: [
      {
        q: 'Should we choose React Native, Flutter, or native Swift/Kotlin?',
        a: 'It depends on your scope, hardware integrations, and maintenance plan. Cross-platform frameworks work well for most business and SaaS apps, while specialized hardware may favor native.',
      },
      {
        q: 'Can you connect the mobile app to our existing web backend?',
        a: 'Yes. We integrate directly with your existing APIs, authentication, and database.',
      },
      {
        q: 'Do you handle Apple App Store and Google Play submission?',
        a: 'Yes. We prepare store builds, privacy disclosures, and guide your accounts through review.',
      },
      {
        q: 'Who owns the mobile repository?',
        a: 'Custom app code and build configs transfer to you per project agreement and third-party licenses.',
      },
    ],
    ctaHeading: 'Ready to launch on iOS and Android?',
    ctaLead: 'Share your mobile app scope and target platforms.',
  },

  'technical-consulting': {
    slug: 'technical-consulting',
    layoutVariant: 'open-grid',
    kicker: 'TECHNICAL CONSULTING',
    heroTitlePrefix: 'Know what to build ',
    heroTitleHighlight: 'before you pay to build it.',
    heroLead:
      'Architecture assessments, codebase audits, build-vs-buy guidance, and clear implementation roadmaps before you commit full engineering budget.',
    primaryCtaLabel: 'Get a Technical Second Opinion',
    heroVisual: 'technical-consulting',
    lottieSrc: '/lottie/security-it.json',
    lottieLabel: 'Technical architecture and security review animation',
    techs: ['Next.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
    problemKicker: 'COSTLY TECHNICAL UNCERTAINTY',
    problemHeading: 'One rushed architecture decision creates months of rework.',
    problemLead:
      'Teams often receive conflicting agency quotes or inherit slow codebases without an independent technical assessment.',
    painPoints: [
      {
        title: 'Conflicting vendor proposals',
        desc: 'Quotes vary wildly in cost and timeline without explaining what is actually being built or why.',
      },
      {
        title: 'Brittle legacy codebases',
        desc: 'Small changes break unrelated features because technical debt and missing tests accumulated over time.',
      },
      {
        title: 'Unclear build-vs-buy tradeoffs',
        desc: 'Teams struggle to decide what should be custom software versus configured SaaS tools.',
      },
    ],
    capabilitiesHeading: 'Concrete technical clarity in days, not months.',
    capabilitiesLead: 'Tangible engineering deliverables you can act on immediately.',
    capabilities: [
      {
        id: 'roadmap-scoping',
        label: 'Architecture Blueprint',
        tag: 'Pre-Build Clarity',
        iconImg: '/icons/icon-lightbulb.png',
        title: 'System Design & Scope Blueprint',
        desc: 'Written system diagram, database plan, API breakdown, and realistic milestone estimates.',
        deliverables: [
          'System diagram',
          'Database schema plan',
          'Build-vs-buy notes',
          'Milestone estimate',
        ],
      },
      {
        id: 'code-audit',
        label: 'Codebase Audit',
        tag: 'Code Review',
        iconImg: '/icons/icon-security-badge.png',
        title: 'Independent Code & Risk Assessment',
        desc: 'Inspect an existing repository for query bottlenecks, auth/security gaps, and maintainability issues.',
        deliverables: [
          'Repo & dependency review',
          'Performance profiling',
          'Security checklist',
          'Prioritized fixes',
        ],
      },
      {
        id: 'rescue-plan',
        label: 'Stabilization Plan',
        tag: 'Recovery',
        iconImg: '/icons/icon-shield-check.png',
        title: 'Stalled Project Recovery Roadmap',
        desc: 'Evaluate what is salvageable in an inherited project and lay out a phased stabilization plan.',
        deliverables: [
          'Keep-vs-rewrite audit',
          'CI/CD stabilization',
          'Test priorities',
          'Handoff plan',
        ],
      },
      {
        id: 'advisory',
        label: 'Implementation Support',
        tag: 'Guidance',
        iconImg: '/service-icons/consulting.png',
        title: 'Architecture & Vendor Reviews',
        desc: 'Structured technical reviews for key stack decisions, PR standards, and vendor proposals.',
        deliverables: [
          'Written review notes',
          'Stack comparison',
          'PR guidelines',
          'Live walkthrough',
        ],
      },
    ],
    exampleKicker: 'SAMPLE DELIVERABLE FORMAT',
    exampleHeading: 'Written findings, diagrams, and prioritized action plans.',
    exampleCategory: 'Advisory Artifact',
    exampleTitle: 'Architecture Assessment & Prioritized Remediation Plan',
    exampleSummary:
      'Every consulting engagement produces concrete written artifacts—prioritized P0/P1/P2 findings, system diagrams, and scoped implementation steps.',
    exampleTags: ['System Design', 'Code Audit', 'Build vs Buy', 'Roadmap'],
    deliverySteps: [
      {
        num: '01',
        title: 'Free Introduction',
        desc: 'Discuss your goals, bottlenecks, and whether an assessment fits.',
      },
      {
        num: '02',
        title: 'Paid Assessment',
        desc: 'Review codebase, requirements, or vendor quotes under NDA.',
      },
      {
        num: '03',
        title: 'Roadmap & Support',
        desc: 'Walk through the written plan and transition to build if needed.',
      },
    ],
    faqs: [
      {
        q: 'Can we start with a standalone audit or roadmap before committing to a build?',
        a: 'Yes. Many clients start with a focused 1–2 week assessment and use the roadmap with either Megicode or their internal team.',
      },
      {
        q: 'Do you sign an NDA before reviewing our repository or documents?',
        a: 'Yes. Mutual NDAs are standard before any code or business document access.',
      },
      {
        q: 'Can you review an existing project built by another vendor?',
        a: 'Yes. We audit code quality, security posture, and hosting setup, then outline practical stabilization steps.',
      },
      {
        q: 'What do we receive at the end of the engagement?',
        a: 'A written assessment with prioritized findings, architecture diagrams, and a live walkthrough session.',
      },
    ],
    ctaHeading: 'Need a clear technical second opinion?',
    ctaLead: 'Book an intro call to review your architecture, codebase, or upcoming build.',
  },

  'growth-marketing-seo': {
    slug: 'growth-marketing-seo',
    layoutVariant: 'open-grid',
    kicker: 'TECHNICAL SEO & WEBSITE OPTIMIZATION',
    heroTitlePrefix: 'Make your website easier to find ',
    heroTitleHighlight: 'and easier to use.',
    heroLead:
      'Technical SEO fixes, Core Web Vitals optimization, structured data, and clear landing-page conversion flows implemented directly in your codebase.',
    primaryCtaLabel: 'Discuss Your Website',
    heroVisual: 'seo-audit',
    lottieSrc: '/lottie/growth-seo.json',
    lottieLabel: 'Technical SEO and growth animation',
    techs: ['Next.js', 'Google Analytics', 'React', 'TypeScript'],
    problemKicker: 'WHY GOOD SITES UNDERPERFORM',
    problemHeading: 'Indexing errors and unclear pages waste existing demand.',
    problemLead:
      'Broken canonicals, slow JavaScript rendering, and vague page structure prevent search engines and visitors from taking action.',
    painPoints: [
      {
        title: 'Technical SEO issues hidden in code',
        desc: 'Missing canonicals, duplicate URLs, broken sitemaps, and unindexed routes limit organic discoverability.',
      },
      {
        title: 'Slow mobile performance & layout shift',
        desc: 'Unoptimized images and heavy scripts hurt Core Web Vitals and frustrate mobile visitors.',
      },
      {
        title: 'Unclear landing-page hierarchy',
        desc: 'Pages that bury what you do or lack clean inquiry paths lose visitors who were ready to reach out.',
      },
    ],
    capabilitiesHeading: 'Engineering-led SEO & conversion optimization.',
    capabilitiesLead: 'Technical improvements shipped directly in your repository.',
    capabilities: [
      {
        id: 'technical-seo',
        label: 'Technical SEO',
        tag: 'Discoverability',
        iconImg: '/icons/icon-global-web.png',
        title: 'Indexing, Canonicals & Schema',
        desc: 'Fix crawl blockers, Next.js metadata, XML sitemaps, redirects, and JSON-LD structured data.',
        deliverables: [
          'Metadata & canonicals',
          'JSON-LD schema',
          'Sitemap & redirects',
          'Search Console audit',
        ],
      },
      {
        id: 'performance',
        label: 'Web Vitals',
        tag: 'Performance',
        iconImg: '/icons/icon-rocket-launch.png',
        title: 'Core Web Vitals & Asset Speed',
        desc: 'Optimize image sizing, font loading, and client bundle weight for faster real-world rendering.',
        deliverables: [
          'LCP optimization',
          'CLS layout stability',
          'Image compression',
          'Bundle cleanup',
        ],
      },
      {
        id: 'landing-ux',
        label: 'Page Clarity',
        tag: 'Conversion UX',
        iconImg: '/icons/icon-content-publish.png',
        title: 'Clear Service & Landing Pages',
        desc: 'Structure headlines, scannable proof, and inquiry forms around real customer questions.',
        deliverables: [
          'Clear H1 & hierarchy',
          'Internal linking',
          'Accessible forms',
          'Mobile reflow',
        ],
      },
      {
        id: 'tracking',
        label: 'Measurement',
        tag: 'Analytics',
        iconImg: '/icons/icon-growth-chart.png',
        title: 'GA4 & Search Console Tracking',
        desc: 'Measure actual inquiry submissions and Search Console impressions accurately.',
        deliverables: [
          'GA4 event tracking',
          'Search Console setup',
          'UTM attribution',
          'Audit checklist',
        ],
      },
    ],
    exampleKicker: 'WEBSITE IMPLEMENTATION',
    exampleHeading: 'Structured Next.js SEO & conversion architecture.',
    exampleCategory: 'Client Website · Wajdan Digital Alchemy',
    exampleTitle: 'Wajdan Digital Alchemy — Web Platform',
    exampleSummary:
      'Implemented semantic HTML, responsive Next.js layouts, optimized media delivery, and structured audit-booking flows.',
    exampleTags: ['Technical SEO', 'Next.js', 'Responsive UI', 'Structured Pages'],
    exampleImage: '/images/wajdan.png',
    exampleHref: '/projects/wajdan-growth-system-website',
    deliverySteps: [
      {
        num: '01',
        title: 'Technical Audit',
        desc: 'Inspect crawlability, Search Console data, Web Vitals, and page clarity.',
      },
      {
        num: '02',
        title: 'Code & Page Fixes',
        desc: 'Ship metadata, schema, speed, and UX improvements directly in code.',
      },
      {
        num: '03',
        title: 'Verify & Track',
        desc: 'Validate indexing, Lighthouse metrics, and form event tracking.',
      },
    ],
    faqs: [
      {
        q: 'Do you implement technical SEO fixes directly in our codebase?',
        a: 'Yes. We fix Next.js/React metadata, sitemaps, schema, redirects, and Web Vitals directly in the repo.',
      },
      {
        q: 'Can you guarantee specific Google rankings?',
        a: 'No ethical team can guarantee rankings—we fix technical blockers, improve site clarity, and set up accurate measurement.',
      },
      {
        q: 'Do you generate automated AI blog spam?',
        a: 'No. We focus on technical health, clear service pages, and helpful content aligned with real buyer questions.',
      },
      {
        q: 'Can you set up Search Console and GA4 event tracking?',
        a: 'Yes. Every engagement includes clean tracking for inquiry forms and booking CTAs.',
      },
    ],
    ctaHeading: 'Want your website to be faster and clearer?',
    ctaLead: 'Request a technical SEO and usability review for your site.',
  },
};
