export type PricingPackage = {
  name: string;
  bestFor: string;
  price: string;
  timeline: string;
  includes: string[];
  support: string;
  note?: string;
  cta: string;
  href: string;
  featured?: boolean;
  featuredLabel?: string;
};

export type PricingCategory = {
  id: string;
  label: string;
  summary: string;
  packages: PricingPackage[];
};

export const pricingEntrypoints = [
  {
    title: 'Introductory Consultation',
    price: 'Free',
    supportText: '20–30 min discovery call',
    bestFor: 'Clarify scope, technical approach, and budget range before you build.',
    cta: 'Book Intro Call',
    href: '/contact?source=home-pricing',
  },
  {
    title: 'AI & Workflow Automation',
    price: 'From $299',
    bestFor: 'Automate leads, replies, bookings, or reports.',
    cta: 'Automate Workflow',
    href: '/services/ai-automation-agents',
  },
];

export const pricingHeroHighlights = [
  {
    title: 'Intro Consultation & Demo',
    price: 'Free',
  },
  {
    title: 'Assessments, Fixes & SEO',
    price: 'From $99',
  },
  {
    title: 'SaaS MVPs & Platforms',
    price: 'From $1,499',
  },
];

export const pricingCategories: PricingCategory[] = [
  {
    id: 'start',
    label: 'Start & Fixes',
    summary:
      'Start with a free consultation, a $99 technical assessment, or focused bug fixes and small improvements.',
    packages: [
      {
        name: 'Introductory Consultation',
        bestFor: 'Founders and teams clarifying scope, feasibility, and next steps.',
        price: 'Free',
        timeline: '20–30 min',
        includes: [
          'Live scope and feasibility review',
          'Recommended technical approach',
          'Free demo option for larger builds',
        ],
        support: 'Direct Q&A with lead engineer',
        note: 'No upfront fee or obligation.',
        cta: 'Book Free Intro Call',
        href: '/contact?source=pricing-intro-call',
      },
      {
        name: 'Technical Assessment',
        bestFor: 'Focused architecture, bottleneck, or codebase review before committing.',
        price: 'From $99',
        timeline: '1–3 days',
        includes: [
          'Codebase or stack audit',
          'Bottleneck & risk diagnosis',
          'Prioritized action plan',
        ],
        support: 'Written findings & walkthrough',
        note: 'Tightly defined single-system scope.',
        cta: 'Book Assessment',
        href: '/contact?service=technical-assessment',
        featured: true,
        featuredLabel: 'Best First Step',
      },
      {
        name: 'Bug Fixes & Small Improvements',
        bestFor: 'Targeted fixes, UI adjustments, or small feature additions.',
        price: 'From $99',
        timeline: '1–3 days',
        includes: [
          'Root-cause debugging & fix',
          'Clean PR or deployment',
          'Regression check on affected flow',
        ],
        support: '30-day bug-fix warranty',
        note: 'Scoped per issue or small task.',
        cta: 'Request a Fix',
        href: '/contact?service=bug-fixes-improvements',
      },
    ],
  },
  {
    id: 'web',
    label: 'Web, UI/UX & SEO',
    summary:
      'Conversion-focused landing pages, technical SEO, UI/UX design, business websites, and custom web apps.',
    packages: [
      {
        name: 'Landing Page, SEO & Cloud Setup',
        bestFor: 'Fast, high-converting launch pages, technical SEO fixes, or cloud setup.',
        price: 'From $199',
        timeline: '3–7 days',
        includes: [
          'Landing page dev ($199) or Technical SEO ($199)',
          'API integrations ($199) or Cloud deploy ($199)',
          'UI/UX design sprints from $249',
        ],
        support: '30-day bug-fix warranty',
        note: 'Tightly defined single-deliverable scope.',
        cta: 'Start Quick Build',
        href: '/contact?service=landing-page-seo',
      },
      {
        name: 'Business Website',
        bestFor: 'Growing businesses needing a fast, credible multi-page web presence.',
        price: 'From $399',
        timeline: '1–2 weeks',
        includes: [
          'Responsive multi-page site',
          'Contact & lead-capture flow',
          'Core SEO & performance setup',
        ],
        support: '30-day bug-fix warranty',
        note: 'Minimum scope; custom features scoped separately.',
        cta: 'Build My Website',
        href: '/contact?service=business-website',
        featured: true,
      },
      {
        name: 'Custom Web Application',
        bestFor: 'Businesses needing a focused custom portal, tool, or workflow app.',
        price: 'From $999',
        timeline: '2–4 weeks',
        includes: [
          '1 primary user workflow',
          'Auth, database & clean UI',
          'Production deployment',
        ],
        support: '30-day bug-fix warranty',
        note: 'Milestone-based for larger scopes.',
        cta: 'Scope Web App',
        href: '/contact?service=custom-web-application',
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI, Chatbots & Data',
    summary:
      'Practical workflow automation, AI chatbots, and analytics dashboards with clear minimum scopes.',
    packages: [
      {
        name: 'AI & Workflow Automation',
        bestFor: 'Automating lead capture, CRM updates, alerts, or manual handoffs.',
        price: 'From $299',
        timeline: '3–7 days',
        includes: [
          '1 core automated workflow',
          'API, webhook, or CRM integration',
          'Testing & handoff notes',
        ],
        support: '30-day bug-fix warranty',
        note: 'Third-party AI/API usage billed separately.',
        cta: 'Automate Workflow',
        href: '/contact?service=ai-automation',
      },
      {
        name: 'AI Chatbot',
        bestFor: '24/7 FAQ handling, lead qualification, and appointment intake.',
        price: 'From $399',
        timeline: '1–2 weeks',
        includes: [
          'Knowledge-base / RAG setup',
          'Web or messaging integration',
          'Lead capture & fallback routing',
        ],
        support: '30-day bug-fix warranty',
        note: 'Third-party AI/API usage billed separately.',
        cta: 'Build AI Chatbot',
        href: '/contact?service=ai-chatbot',
        featured: true,
      },
      {
        name: 'Analytics Dashboard',
        bestFor: 'Teams needing clear KPI visibility across sales, ops, or product data.',
        price: 'From $499',
        timeline: '1–2 weeks',
        includes: [
          'Core KPI dashboard & filters',
          'Clean data source connection',
          'Exportable reports & handoff',
        ],
        support: '30-day bug-fix warranty',
        note: 'Minimum scope; multi-source warehouses scoped separately.',
        cta: 'Build Dashboard',
        href: '/contact?service=analytics-dashboard',
      },
    ],
  },
  {
    id: 'products',
    label: 'SaaS, Mobile & Platforms',
    summary:
      'Minimum-scope MVPs, mobile apps, and custom platforms—with free demos and milestone payments for larger builds.',
    packages: [
      {
        name: 'SaaS & MVP Development',
        bestFor: 'Founders launching a focused first version with one primary workflow.',
        price: 'From $1,499',
        timeline: '3–6 weeks',
        includes: [
          '1 primary core workflow',
          'Auth, database & clean UI',
          'Production launch setup',
        ],
        support: '30-day bug-fix warranty',
        note: 'Minimum scope (excludes multi-role marketplaces).',
        cta: 'Plan My MVP',
        href: '/contact?service=saas-mvp-development',
        featured: true,
      },
      {
        name: 'Mobile Application',
        bestFor: 'Focused iOS/Android app covering one core user journey.',
        price: 'From $1,999',
        timeline: '4–8 weeks',
        includes: [
          'Core mobile screens & flow',
          'Backend API integration',
          'Store-ready build & handoff',
        ],
        support: '30-day bug-fix warranty',
        note: 'Milestone-based payment; free demo for larger builds.',
        cta: 'Scope Mobile App',
        href: '/contact?service=mobile-application',
      },
      {
        name: 'Custom Business Platform',
        bestFor: 'Multi-role portals, internal ops systems, CRMs, and booking platforms.',
        price: 'From $2,499',
        timeline: '4–8+ weeks',
        includes: [
          'Role-based access & dashboards',
          'Custom workflows & integrations',
          'Free demo & milestone delivery',
        ],
        support: '30-day bug-fix warranty',
        note: 'Milestone-based after scope approval.',
        cta: 'Build My Platform',
        href: '/contact?service=custom-business-platform',
      },
    ],
  },
  {
    id: 'support',
    label: 'Support & Outsourcing',
    summary:
      'Ongoing maintenance, dedicated engineering support, white-label agency delivery, and AI data services.',
    packages: [
      {
        name: 'Monthly Maintenance',
        bestFor: 'Keeping live apps secure, updated, and monitored without full-time overhead.',
        price: '$99/mo',
        timeline: 'Ongoing',
        includes: [
          'Dependency & security updates',
          'Uptime & error monitoring',
          'Minor bug fixes',
        ],
        support: 'Standard monthly care',
        note: 'Billed monthly in advance.',
        cta: 'Start Maintenance',
        href: '/contact?service=monthly-maintenance',
      },
      {
        name: 'Dedicated Development Support',
        bestFor: 'Products needing steady feature updates, optimizations, and engineering help.',
        price: '$399/mo',
        timeline: 'Ongoing',
        includes: [
          'Priority feature & UI updates',
          'Performance & workflow improvements',
          'Direct engineer collaboration',
        ],
        support: 'Priority monthly support',
        note: 'Billed monthly in advance.',
        cta: 'Get Dedicated Support',
        href: '/contact?service=dedicated-development-support',
        featured: true,
      },
      {
        name: 'White-Label & AI Data Services',
        bestFor: 'Agencies needing reliable dev capacity or teams needing AI data workflows.',
        price: '$20/hr or Custom',
        timeline: 'Flexible',
        includes: [
          'White-label agency dev ($20/hr or fixed)',
          'AI Data Services (custom quote)',
          'NDA-ready & clean handoff',
        ],
        support: 'Dedicated partner SLA',
        note: 'Hourly or fixed-quote per engagement.',
        cta: 'Discuss Partnership',
        href: '/contact?service=white-label-ai-data',
      },
    ],
  },
];

export const pricingFaqs = [
  {
    question: 'Are starting prices fixed for every project?',
    answer:
      'No. Listed starting prices apply to tightly defined minimum scopes (for example, a $1,499 SaaS MVP covers one primary workflow—not a full multi-role marketplace with mobile apps and advanced AI). Final pricing is confirmed after scoping.',
  },
  {
    question: 'What if I am not ready to build yet?',
    answer:
      'Start with a free introductory consultation or a $99 technical assessment. We clarify scope, feasibility, and budget before you commit—and larger projects include a free demo.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Yes. Megicode is Lahore-based and works remote-first with founders, agencies, clinics, and growing businesses worldwide.',
  },
  {
    question: 'How do payments work?',
    answer:
      'Introductory consultations (and demos for larger builds) are free. Small tasks start from $99, and larger MVP, mobile, or platform projects use milestone-based payments.',
  },
  {
    question: 'Are third-party tools included?',
    answer:
      "No. Megicode's pricing covers strategy, design, implementation, testing, and handoff. Hosting, domains, WhatsApp/telephony, AI API usage, and paid software tools are billed separately.",
  },
  {
    question: 'Can pricing change after the quote?',
    answer:
      'Only if the scope changes. Once scope, milestones, and deliverables are agreed, pricing stays tied to that approved scope.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'Every delivery includes a 30-day bug-fix warranty, clean handoff, and the option to continue with $99/mo maintenance or $399/mo dedicated development support.',
  },
  {
    question: 'Can you sign an NDA?',
    answer:
      'Yes. We can sign a reasonable NDA before deeper product, workflow, or white-label agency details are shared.',
  },
];
