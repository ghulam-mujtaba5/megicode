import type { Metadata } from 'next';

import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/lib/metadata';

export const metadata: Metadata = {
  title: 'Software & Technical Consulting | Megicode',
  description:
    'Get practical engineering advice on your idea, existing software, or development proposal before committing your budget. Architecture planning, code & risk reviews, and project recovery.',
  keywords: [
    'software technical consulting',
    'architecture assessment',
    'codebase audit',
    'technical second opinion',
    'unfinished project recovery',
    'vendor proposal review',
    'software scoping blueprint',
  ],
  openGraph: {
    title: 'Software & Technical Consulting | Megicode',
    description:
      'Practical engineering assessments, codebase audits, vendor proposal reviews, and recovery roadmaps before you commit full budget.',
    url: 'https://www.megicode.com/services/technical-consulting',
    images: [
      {
        url: '/meta/services-og.png',
        width: 1200,
        height: 630,
        alt: 'Software & Technical Consulting | Megicode',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software & Technical Consulting | Megicode',
    description:
      'Practical engineering assessments, codebase audits, vendor proposal reviews, and recovery roadmaps before you commit full budget.',
    images: ['/meta/services-og.png'],
  },
  alternates: {
    canonical: 'https://www.megicode.com/services/technical-consulting',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const breadcrumb = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Software & Technical Consulting', path: '/services/technical-consulting' },
  ]);
  const service = serviceJsonLd({
    name: 'Software & Technical Consulting',
    description:
      'Practical engineering assessments, product & architecture planning, code & risk reviews, and unfinished project recovery.',
    path: '/services/technical-consulting',
    category: 'Technical Consulting',
    offers: [
      {
        name: 'Introductory Consultation',
        description:
          'Complimentary 20-30 minute introductory call to review project goals, technical feasibility, scope options, and recommended next steps.',
        price: '0',
        priceCurrency: 'USD',
        deliveryTime: '20-30 minutes',
      },
      {
        name: 'Architecture & Code Audit',
        description:
          'Focused engineering assessment covering codebase health, architecture decisions, vendor proposal review, and prioritized remediation steps.',
        price: '1800',
        priceCurrency: 'USD',
        deliveryTime: '2-4 weeks',
      },
      {
        name: 'Full System & Recovery Plan',
        description:
          'Deep-dive repository review and phased stabilization plan for inherited, stalled, or scaling web and mobile systems.',
        price: '4200',
        priceCurrency: 'USD',
        deliveryTime: '3-6 weeks',
      },
    ],
  });
  const faqs = faqJsonLd([
    {
      q: 'Can we start with a standalone audit or roadmap before committing to a build?',
      a: 'Yes. Clients can begin with a focused assessment and use the written roadmap with either Megicode or their internal team.',
    },
    {
      q: 'Do you sign an NDA before reviewing our repository or documents?',
      a: 'Yes. Mutual NDAs are standard before any code or business document access.',
    },
    {
      q: 'Can you review an existing project built by another vendor?',
      a: 'Yes. We audit code quality, access controls, and hosting setup, then outline practical stabilization steps.',
    },
    {
      q: 'How do you ensure security?',
      a: 'We follow strict confidentiality, least-privilege repository access, and practical security review checklists.',
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqs) }}
      />
      {children}
    </>
  );
}
