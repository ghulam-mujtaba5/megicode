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
    title: 'Free Introductory Call',
    price: 'Free',
    supportText: '20–30 min discovery call',
    bestFor: 'Clarify scope, technical approach, and budget range before you build.',
    cta: 'Book Intro Call',
    href: '/contact?source=home-pricing',
  },
  {
    title: 'AI Automation',
    price: 'From $900',
    bestFor: 'Automate leads, replies, bookings, or reports.',
    cta: 'Automate Workflow',
    href: '/services/ai-automation-agents',
  },
];

export const pricingHeroHighlights = [
  {
    title: 'Free Introductory Call',
    price: 'Free',
  },
  {
    title: 'AI Automation',
    price: 'From $900',
  },
  {
    title: 'Custom Platform & MVP',
    price: 'From $3,500',
  },
];

export const pricingCategories: PricingCategory[] = [
  {
    id: 'roadmap',
    label: 'Discovery & Roadmap',
    summary:
      'Start with a free introductory call, or book a fixed-scope planning sprint when your build scope needs deep architecture.',
    packages: [
      {
        name: 'Free Introductory Call',
        bestFor: 'Founders and teams who want clarity on scope, feasibility, and budget range.',
        price: 'Free',
        timeline: '20-30 min',
        includes: [
          'Live scope and feasibility review',
          'Recommended technical approach',
          'Estimated timeline and budget logic',
        ],
        support: 'Direct Q&A with lead engineer',
        note: 'No upfront fee or obligation.',
        cta: 'Book Free Intro Call',
        href: '/contact?source=pricing-intro-call',
      },
      {
        name: 'MVP Roadmap Sprint',
        bestFor:
          'Founders who need written architecture, user flows, launch plan, and risk review.',
        price: '$800',
        timeline: '7-10 business days',
        includes: [
          'Product architecture',
          'User flow and milestones',
          'Build estimate and launch plan',
        ],
        support: 'One revision pass and handoff review included',
        note: '100% upfront.',
        cta: 'Plan My MVP',
        href: '/contact?service=mvp-roadmap-advanced',
        featured: true,
        featuredLabel: 'Recommended',
      },
    ],
  },
  {
    id: 'automation',
    label: 'Automation',
    summary:
      'Practical AI workflows for lead capture, CRM updates, replies, booking, and reporting.',
    packages: [
      {
        name: 'AI Automation Starter',
        bestFor: 'One painful workflow that needs to stop wasting time.',
        price: '$900',
        timeline: '1-2 weeks',
        includes: ['1 automated workflow', 'Core integration', 'Testing and handoff'],
        support: '7-day launch support',
        note: 'Tool and API costs billed separately.',
        cta: 'Automate Workflow',
        href: '/contact?service=automation-starter',
      },
      {
        name: 'AI Automation Growth',
        bestFor: 'Teams losing leads, time, and follow-ups across manual tools.',
        price: '$1,800',
        timeline: '2-4 weeks',
        includes: [
          '2-3 automated workflows',
          'CRM, form, email, or WhatsApp logic',
          'Testing and launch handoff',
        ],
        support: '14-day support',
        note: 'Tool and API costs billed separately.',
        cta: 'See What We Can Automate',
        href: '/contact?service=automation-growth',
        featured: true,
      },
      {
        name: 'AI Automation Advanced',
        bestFor: 'Operations with several handoffs, conditions, and reporting needs.',
        price: '$3,200',
        timeline: '3-5 weeks',
        includes: ['4-6 workflows', 'Advanced branching', 'Reporting and team handoff'],
        support: '21-day launch support',
        note: 'Tool and API costs billed separately.',
        cta: 'Scope Advanced Automation',
        href: '/contact?service=automation-advanced',
      },
    ],
  },
  {
    id: 'mvp',
    label: 'SaaS MVP',
    summary:
      'AI SaaS MVP builds with public starting prices and flexible scope for larger products.',
    packages: [
      {
        name: 'Lean MVP',
        bestFor: 'A focused first version with the smallest useful feature set.',
        price: 'From $4,500',
        timeline: '4-8 weeks',
        includes: ['Core product flow', 'Auth and dashboard', 'Deployment'],
        support: '14-day launch support',
        note: 'Third-party services billed separately.',
        cta: 'Plan My MVP',
        href: '/contact?service=lean-ai-saas-mvp',
      },
      {
        name: 'Core MVP',
        bestFor: 'Founders who need a stronger product with payments, admin, and AI features.',
        price: '$6,500-$12,000',
        timeline: '6-10 weeks',
        includes: ['UX and development', 'AI feature integration', 'Admin and launch support'],
        support: '21-day launch support',
        note: 'Third-party services billed separately.',
        cta: 'Start Core MVP',
        href: '/contact?service=core-ai-saas-mvp',
        featured: true,
      },
      {
        name: 'Advanced MVP',
        bestFor: 'Products with complex roles, integrations, AI logic, or multi-tenant needs.',
        price: '$12,000-$22,000+',
        timeline: '8-14+ weeks',
        includes: ['Advanced architecture', 'Complex integrations', 'Scale-ready launch plan'],
        support: '30-day launch support',
        note: 'Third-party services billed separately.',
        cta: 'Scope Advanced MVP',
        href: '/contact?service=advanced-ai-saas-mvp',
      },
    ],
  },
  {
    id: 'platforms',
    label: 'Platforms',
    summary: 'Custom portals, CRMs, booking systems, dashboards, and internal operating platforms.',
    packages: [
      {
        name: 'Starter Platform',
        bestFor: 'One focused internal or customer-facing platform workflow.',
        price: 'From $3,500',
        timeline: '4-8 weeks',
        includes: ['Core portal', 'Admin basics', 'Launch setup'],
        support: '14-day launch support',
        note: 'Hosting and paid tools billed separately.',
        cta: 'Build My Platform',
        href: '/contact?service=starter-business-platform',
      },
      {
        name: 'Growth Platform',
        bestFor: 'Teams replacing scattered tools with a stronger operating system.',
        price: '$5,500-$11,000',
        timeline: '6-10 weeks',
        includes: ['User roles', 'Integrations', 'Dashboards and workflows'],
        support: '21-day launch support',
        note: 'Hosting and paid tools billed separately.',
        cta: 'Start Growth Platform',
        href: '/contact?service=growth-business-platform',
        featured: true,
      },
      {
        name: 'Advanced Platform',
        bestFor: 'Multi-role, integration-heavy platforms with reporting and scale needs.',
        price: '$11,000-$20,000+',
        timeline: '8-14+ weeks',
        includes: ['Advanced workflows', 'API integrations', 'Reporting and scale support'],
        support: '30-day launch support',
        note: 'Hosting and paid tools billed separately.',
        cta: 'Scope Advanced Platform',
        href: '/contact?service=advanced-business-platform',
      },
    ],
  },
  {
    id: 'support',
    label: 'Support',
    summary:
      'Monthly care for products that need steady improvements, monitoring, and growth support.',
    packages: [
      {
        name: 'Launch Care',
        bestFor: 'Post-launch fixes, monitoring, and small improvements.',
        price: '$200/mo',
        timeline: 'Ongoing',
        includes: ['Bug fixes', 'Minor updates', 'Monthly check-in'],
        support: 'Standard monthly support',
        note: 'Billed monthly in advance.',
        cta: 'Plan Launch Care',
        href: '/contact?service=launch-care',
      },
      {
        name: 'Growth Support',
        bestFor: 'Products that need ongoing features, automation, and conversion improvements.',
        price: '$450/mo',
        timeline: 'Ongoing',
        includes: ['Priority improvements', 'Automation support', 'Performance review'],
        support: 'Priority monthly support',
        note: 'Billed monthly in advance.',
        cta: 'Choose Growth Support',
        href: '/contact?service=growth-support',
        featured: true,
      },
      {
        name: 'Product Partner',
        bestFor: 'Teams that need a steady technical partner after launch.',
        price: '$900+/mo',
        timeline: 'Ongoing',
        includes: ['Product planning', 'Feature delivery', 'Technical guidance'],
        support: 'Partner-level monthly support',
        note: 'Billed monthly in advance.',
        cta: 'Discuss Product Partner',
        href: '/contact?service=product-partner',
      },
    ],
  },
];

export const pricingFaqs = [
  {
    question: 'What if I am not ready to build yet?',
    answer:
      'Start with a free introductory call. We help clarify feature scope, technical approach, and budget logic before you commit to a larger build—or move into a deep MVP Roadmap sprint if needed.',
  },
  {
    question: 'Can we launch a smaller version first?',
    answer:
      'Yes. We prefer the smallest useful version when scope is uncertain, then expand after real users and business signals are clearer.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Yes. Megicode is Lahore-based and works remote-first with founders, clinics, and growing businesses in multiple countries.',
  },
  {
    question: 'How do payments work?',
    answer:
      'Introductory calls are free. Deep roadmap sprints are paid upfront, automation setups usually start with 60% upfront, and MVP and platform builds are milestone-based.',
  },
  {
    question: 'Are third-party tools included?',
    answer:
      "No. Megicode's pricing covers strategy, design, implementation, testing, handoff, and support. Hosting, WhatsApp/telephony, AI API usage, and paid software tools are billed separately.",
  },
  {
    question: 'Can pricing change after the quote?',
    answer:
      'Only if the scope changes. Once scope, milestones, and deliverables are agreed, pricing stays tied to that approved scope.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'You receive handoff, launch support, and the option to continue with monthly care for improvements, monitoring, and support.',
  },
  {
    question: 'Can you sign an NDA?',
    answer:
      'Yes. We can sign a reasonable NDA before deeper product, workflow, or customer data is shared.',
  },
];
