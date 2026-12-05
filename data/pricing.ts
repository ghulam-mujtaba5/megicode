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
        includes: ['1 primary user workflow', 'Auth, database & clean UI', 'Production deployment'],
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
        includes: ['Dependency & security updates', 'Uptime & error monitoring', 'Minor bug fixes'],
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
    question: 'How much will my project actually cost?',
    answer:
      "The prices shown are starting prices for defined scopes. Share your requirements and we'll provide a written quote within one business day after scope clarification, covering deliverables, timeline and cost before you commit. Additional work requires written approval.",
  },
  {
    question: 'Can you work within my budget?',
    answer:
      "Yes, where the scope is feasible. Tell us your budget and priorities, and we'll recommend the simplest useful solution. You can start small and add features later.",
  },
  {
    question: 'Is the initial consultation really free?',
    answer:
      'Yes. Enjoy a free 20–30 minute consultation to discuss your requirements directly with a developer, get initial guidance and explore your options without any payment or obligation (with a target 30-minute human response during staffed hours).',
  },
  {
    question: 'Do I have to pay everything upfront?',
    answer:
      'No for larger projects—we agree on a deposit and deliverable-based milestone payments before starting. Small fixed-scope tasks are agreed upfront or 50/50. Your exact payment schedule is included in the proposal.',
  },
  {
    question: 'Are there any hidden or ongoing costs?',
    answer:
      'We identify additional costs before you approve the project. Hosting, domains (set up in customer-controlled accounts wherever feasible), paid software, API usage and applicable taxes are listed separately. Ongoing monthly maintenance is optional, with defined engineering hours.',
  },
  {
    question: 'Can you fix or finish my existing website or app?',
    answer:
      "Yes. We can review existing websites, applications and AI-built projects. We'll assess what can be reused and recommend repairs or improvements before suggesting a complete rebuild.",
  },
  {
    question: 'How will I know my project is progressing?',
    answer:
      "You'll communicate directly with the developer, receive progress updates (at least weekly for active multi-week projects) and review working deliverables at agreed stages. The delivery schedule and acceptance criteria are agreed before work begins.",
  },
  {
    question: "What if the delivered software doesn't work as agreed?",
    answer:
      "We'll correct defects in the agreed functionality at no additional cost during the 30-calendar-day bug-fix warranty after handover. New features, changed requirements and unrelated third-party issues are quoted separately.",
  },
  {
    question: 'Will I own the source code and have full access?',
    answer:
      'Yes, for custom deliverables covered by the agreement, after final payment. We hand over the agreed source code, documentation and administrative access. Third-party components remain subject to their licences.',
  },
  {
    question: 'What if I need to pause or cancel the project?',
    answer:
      'Written cancellation and payment terms are agreed before development begins, including treatment of completed work and outstanding payments. You receive the completed, paid-for deliverables covered by your agreement.',
  },
  {
    question: 'How do you protect my idea, code and business data?',
    answer:
      'We can sign an NDA before reviewing sensitive information. Project access is restricted to authorized people, with approved AI tool usage for confidential material, and your code and data are handled according to the project agreement.',
  },
];
