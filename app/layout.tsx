import React from 'react';

import { Inter, JetBrains_Mono, Manrope } from 'next/font/google';

import { LOGO_MAIN_DARK, LOGO_MAIN_LIGHT } from '@/lib/logo';
import { SOCIAL_PROFILES, canonicalUrl, professionalServiceJsonLd } from '@/lib/metadata';

import GoogleAnalytics from '@/components/GoogleAnalytics/GoogleAnalytics';
import MicrosoftClarity from '@/components/MicrosoftClarity/MicrosoftClarity';

import '../styles/global.css';
import ClientLayout from './ClientLayout';
import { Providers } from './providers';

if (process.env.NODE_ENV !== 'production' && typeof window !== 'undefined') {
  void import('../utils/axe-a11y');
}

// Site typography — self-hosted via next/font (no render-blocking @imports, no FOUT).
// Display: Manrope · Body: Inter · Data/metrics: JetBrains Mono
const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.megicode.com'),
  title: {
    default: 'Megicode — AI-Powered Software Development for Startups & Businesses',
    template: '%s | Megicode',
  },
  description:
    'Megicode builds AI-powered software for startups, non-technical founders, and growing businesses. From AI SaaS MVPs and LLM integration to technical co-founder services and intelligent automation — your tech partner from idea to scale.',
  keywords: [
    'AI software development',
    'AI-powered MVP development',
    'technical co-founder service',
    'AI SaaS builder',
    'LLM integration',
    'startup software partner',
    'AI automation for business',
    'CTO as a service',
    'AI product development',
    'React development',
    'Next.js development',
    'generative AI consulting',
  ],
  authors: [{ name: 'Ghulam Mujtaba' }],
  creator: 'Ghulam Mujtaba',
  publisher: 'Megicode',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      // Theme-aware favicons (3D PNG mark)
      { url: LOGO_MAIN_LIGHT, media: '(prefers-color-scheme: light)', type: 'image/png' },
      { url: LOGO_MAIN_DARK, media: '(prefers-color-scheme: dark)', type: 'image/png' },
      // Canonical svg wrapper + PNG fallbacks
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/meta/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/meta/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/meta/favicon.ico', sizes: '48x48' },
    ],
    apple: [{ url: '/meta/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [
      { url: '/meta/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/meta/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  manifest: '/meta/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.megicode.com',
    siteName: 'Megicode',
    title: 'Megicode — AI-Powered Software Development for Startups & Businesses',
    description:
      'AI-powered software for startups, founders & growing businesses. From AI SaaS MVPs to technical co-founder services.',
    images: [
      {
        url: '/meta/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Megicode - Modern Software Solutions',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Megicode — AI-Powered Software for Startups & Businesses',
    description:
      'AI-powered software for startups, founders & growing businesses. From AI SaaS MVPs to technical co-founder services.',
    images: ['/meta/twitter-card.png'],
    creator: '@megicode',
  },
  alternates: {
    canonical: 'https://www.megicode.com',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://www.megicode.com#organization',
    name: 'Megicode',
    url: 'https://www.megicode.com',
    logo: 'https://www.megicode.com/meta/android-chrome-512x512.png',
    email: 'contact@megicode.com',
    foundingDate: '2025-07',
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      minValue: 2,
      maxValue: 10,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lahore',
      addressCountry: 'PK',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        email: 'contact@megicode.com',
        contactType: 'customer support',
        availableLanguage: ['English', 'Urdu'],
      },
    ],
    knowsAbout: [
      'AI-Powered Software Development',
      'AI SaaS MVP Development',
      'Technical Co-Founder Services',
      'LLM & GPT Integration',
      'RAG System Development',
      'AI Agent Development',
      'Generative AI',
      'Machine Learning',
      'AI Automation for SMEs',
      'SaaS Platform Development',
      'Web Application Development',
      'Mobile App Development',
      'React',
      'Next.js',
      'Node.js',
      'TypeScript',
      'Python',
      'OpenAI',
      'LangChain',
      'Product Design & UX',
      'Cloud Infrastructure',
      'AWS',
      'DevOps & CI/CD',
      'Startup Software Solutions',
    ],
    founder: {
      '@type': 'Person',
      '@id': 'https://www.megicode.com/about#founder',
      name: 'Ghulam Mujtaba',
    },
    sameAs: [...SOCIAL_PROFILES],
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://www.megicode.com#website',
    name: 'Megicode',
    url: 'https://www.megicode.com',
    inLanguage: 'en-US',
    description:
      'AI-powered software development for startups, founders, and growing businesses. From AI SaaS MVPs and LLM integration to technical co-founder services — your tech partner from idea to scale.',
    publisher: {
      '@type': 'Organization',
      '@id': 'https://www.megicode.com#organization',
      name: 'Megicode',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://www.megicode.com/insights?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  const professionalService = professionalServiceJsonLd();

  const navJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: [
      {
        '@type': 'SiteNavigationElement',
        position: 1,
        name: 'About',
        url: 'https://www.megicode.com/about',
      },
      {
        '@type': 'SiteNavigationElement',
        position: 2,
        name: 'Services',
        url: 'https://www.megicode.com/services',
      },
      {
        '@type': 'SiteNavigationElement',
        position: 3,
        name: 'Pricing',
        url: canonicalUrl('/pricing'),
      },
      {
        '@type': 'SiteNavigationElement',
        position: 4,
        name: 'Case Studies',
        url: canonicalUrl('/projects'),
      },
      {
        '@type': 'SiteNavigationElement',
        position: 5,
        name: 'Insights',
        url: canonicalUrl('/insights'),
      },
      {
        '@type': 'SiteNavigationElement',
        position: 6,
        name: 'Contact',
        url: 'https://www.megicode.com/contact',
      },
      {
        '@type': 'SiteNavigationElement',
        position: 7,
        name: 'Privacy Policy',
        url: 'https://www.megicode.com/privacy-policy',
      },
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://calendly.com" />
        <link rel="preconnect" href="https://assets.calendly.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalService) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(navJsonLd) }}
        />
        <MicrosoftClarity />
        <GoogleAnalytics />
      </head>
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-to-main">
          Skip to main content
        </a>
        <Providers>
          <ClientLayout>{children}</ClientLayout>
        </Providers>
      </body>
    </html>
  );
}
