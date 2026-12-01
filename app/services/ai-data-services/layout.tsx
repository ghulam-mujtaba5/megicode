import type { Metadata } from 'next';

import { breadcrumbJsonLd, faqJsonLd } from '@/lib/metadata';

export const metadata: Metadata = {
  title: 'AI Data Collection, Annotation & LLM Evaluation | Megicode',
  description:
    'AI data collection, annotation, LLM evaluation and egocentric video services. Pakistan-based data vendor for AI labs, robotics companies and data partners.',
  keywords: [
    'AI data services',
    'AI training data services',
    'AI data collection services',
    'egocentric video collection',
    'robotics training data',
    'physical AI data',
    'data annotation company',
    'data labeling services',
    'LLM evaluation services',
    'AI model evaluation',
    'human feedback services',
    'coding data annotation',
    'AI agent evaluation',
    'Urdu speech data collection',
    'Punjabi data collection',
    'AI data services Pakistan',
    'data annotation company Pakistan',
    'AI data vendor',
    'AI data subcontracting',
  ],
  openGraph: {
    title: 'AI Data Services — Megicode',
    description:
      'Project-specific AI data collection, annotation, LLM evaluation and egocentric video services from Pakistan for AI labs, robotics companies and data partners.',
    url: 'https://www.megicode.com/services/ai-data-services',
    images: [
      {
        url: '/meta/services-og.png',
        width: 1200,
        height: 630,
        alt: 'AI Data Services — Megicode',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Data Services — Megicode',
    description:
      'Project-specific AI data collection, annotation, LLM evaluation and egocentric video services from Pakistan.',
    images: ['/meta/services-og.png'],
  },
  alternates: {
    canonical: 'https://www.megicode.com/services/ai-data-services',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const aiDataFaqs = [
  {
    q: 'What AI data services does Megicode provide?',
    a: 'Project-specific data collection, annotation, speech data, egocentric video, LLM evaluation and technical AI agent evaluation.',
  },
  {
    q: 'Do you work with AI data companies as a subcontractor?',
    a: 'Yes. We partner with international AI data service providers and platforms as a regional delivery and workforce coordination partner in Pakistan under confidential subcontracting and NDA terms.',
  },
  {
    q: 'Which countries and languages do you cover?',
    a: 'Our primary operating region is Pakistan, coordinated from Lahore, Punjab, with remote delivery for international clients. We cover Urdu, Punjabi and English natively, and additional regional languages or demographics can be evaluated against project-specific recruitment requirements.',
  },
  {
    q: 'Can you collect egocentric video for robotics training?',
    a: 'Yes. We coordinate project-specific first-person recordings across residential, food & hospitality, retail & logistics, manufacturing and repair environments, subject to site approval, participant consent and approved monocular or stereo capture equipment.',
  },
  {
    q: 'Can you provide contributors with specific qualifications?',
    a: 'Yes. Contributor recruitment is scoped per project against your language, technical, STEM, domain, demographic and equipment requirements, with qualification checks prior to onboarding.',
  },
  {
    q: 'How do you ensure data quality?',
    a: 'We agree on clear acceptance criteria before production, calibrate contributors and reviewers against project guidelines, run a controlled pilot batch first, and enforce structured human quality review with traceable batch metadata.',
  },
  {
    q: 'Can we start with a paid pilot?',
    a: 'Yes. We recommend a pilot-first approach with a defined sample size and agreed acceptance criteria so you can validate collection feasibility, contributor suitability and data quality before scaling.',
  },
  {
    q: 'How much data can Megicode deliver?',
    a: 'Delivery capacity depends on modality, contributor qualifications, recording environment and acceptance criteria. We scope target volumes and batch schedules during project intake and validate throughput in the pilot phase.',
  },
  {
    q: 'Who owns the collected data?',
    a: 'Collected and annotated deliverables are governed by your project agreement, with participant consent, recording permissions and data usage rights established prior to collection.',
  },
  {
    q: 'Can you work under an NDA?',
    a: 'Yes. Confidentiality agreements, access controls, secure transfer protocols and data retention requirements are established on a per-project basis.',
  },
  {
    q: 'Can you use our annotation or collection platform?',
    a: 'Yes. Our contributors and reviewers can work directly inside client-provided annotation, evaluation or collection platforms, or follow custom workflow and file-delivery specifications.',
  },
  {
    q: 'How is pricing calculated?',
    a: 'Pricing is quoted per accepted data hour, recording, annotation, evaluation task, dataset or contracted capacity, depending on volume, modality, contributor qualifications and operational requirements.',
  },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const breadcrumb = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'AI Data Services', path: '/services/ai-data-services' },
  ]);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://www.megicode.com/services/ai-data-services#service',
    name: 'AI Data Collection, Annotation and Evaluation',
    serviceType: 'AI Data Services',
    url: 'https://www.megicode.com/services/ai-data-services',
    description:
      'Project-specific AI data collection, annotation, human evaluation and regional vendor partnerships.',
    provider: {
      '@type': 'Organization',
      '@id': 'https://www.megicode.com/#organization',
      name: 'Megicode',
      url: 'https://www.megicode.com',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Pakistan',
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: 'https://www.megicode.com/contact?service=ai-data-services',
      availableLanguage: ['English', 'Urdu', 'Punjabi'],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'AI Data Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Egocentric and Physical AI Data' },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Data Annotation and Labeling' },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'LLM Training and Evaluation' },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Speech and Language Data' },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Multimodal Data Collection' },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Technical and AI Agent Evaluation' },
        },
      ],
    },
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://www.megicode.com/services/ai-data-services#webpage',
    url: 'https://www.megicode.com/services/ai-data-services',
    name: 'AI Data Collection, Annotation & LLM Evaluation | Megicode',
    description:
      'AI data collection, annotation, LLM evaluation and egocentric video services. Pakistan-based data vendor for AI labs, robotics companies and data partners.',
    isPartOf: {
      '@id': 'https://www.megicode.com/#website',
    },
    about: {
      '@id': 'https://www.megicode.com/services/ai-data-services#service',
    },
  };

  const faqs = faqJsonLd(aiDataFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqs) }}
      />
      {children}
    </>
  );
}
