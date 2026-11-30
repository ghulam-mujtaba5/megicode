import { pricingFaqs } from '@/data/pricing';

import { breadcrumbJsonLd, faqJsonLd } from '@/lib/metadata';

import PricingPageClient from './PricingPageClient';

export const metadata = {
  title: 'Pricing | Megicode AI Automation, SaaS MVPs & Business Platforms',
  description:
    'Transparent starting prices for Megicode AI automation, SaaS MVP, custom platform, roadmap, and monthly support packages—starting with a free introductory call.',
  keywords: [
    'Megicode pricing',
    'AI automation pricing',
    'AI SaaS MVP development cost',
    'custom business platform pricing',
    'MVP roadmap pricing',
  ],
  openGraph: {
    title: 'Megicode Pricing',
    description:
      'Clear starting prices for AI automation, SaaS MVPs, and custom business platforms—starting with a free introductory call.',
    url: 'https://www.megicode.com/pricing',
    siteName: 'Megicode',
    images: [
      {
        url: '/meta/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Megicode pricing for AI automation and software development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Megicode Pricing',
    description:
      'Transparent starting prices for AI automation, SaaS MVPs, and custom platforms—starting with a free introductory call.',
    images: ['/meta/twitter-card.png'],
  },
  alternates: {
    canonical: 'https://www.megicode.com/pricing',
  },
};

export default function PricingPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Pricing', path: '/pricing' },
  ]);
  const faq = faqJsonLd(
    pricingFaqs.map((item) => ({
      question: item.question,
      answer: item.answer,
    }))
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <PricingPageClient />
    </>
  );
}
