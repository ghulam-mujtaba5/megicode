import React from 'react';
import { HiArrowRight, HiCheck } from 'react-icons/hi2';

import Link from 'next/link';

import styles from './HomePricingPreview.module.css';

function ProjectBuildIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function CalendarSupportIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <path d="M9 16l2 2 4-4" />
    </svg>
  );
}

function PartnershipHandshakeIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
      <path d="m21 3 1 11h-2" />
      <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
      <path d="M3 4h8" />
    </svg>
  );
}

interface EngagementModel {
  title: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  renderIcon: () => React.JSX.Element;
}

const engagementModels: EngagementModel[] = [
  {
    title: 'Project-Based',
    description:
      'Have something to build, automate or fix? Get a clear scope, timeline and quote before we start.',
    features: ['Defined scope and deliverables', 'Project-based pricing', 'No ongoing commitment'],
    cta: 'Discuss Your Project',
    href: '/contact?engagement=project-based',
    renderIcon: ProjectBuildIcon,
  },
  {
    title: 'Ongoing Technical Support',
    description:
      'Keep your software running, add new features and automate your operations without hiring a full-time developer.',
    features: [
      'Flexible monthly engagements',
      'Ongoing development and maintenance',
      'Direct developer communication',
    ],
    cta: 'Discuss Monthly Support',
    href: '/contact?engagement=monthly-support',
    renderIcon: CalendarSupportIcon,
  },
  {
    title: 'White-Label Partnership',
    description:
      'Take on more client projects while we handle the technical delivery under your brand.',
    features: ['Confidential delivery', 'Flexible project capacity', 'Partner pricing'],
    cta: 'Discuss a Partnership',
    href: '/contact?engagement=white-label',
    renderIcon: PartnershipHandshakeIcon,
  },
];

export default function HomePricingPreview() {
  return (
    <section className={styles.section} aria-labelledby="home-pricing-heading">
      <div className={styles.inner}>
        <div className={styles.head}>
          <span className={styles.eyebrow}>Engagement models</span>
          <h2 id="home-pricing-heading" className={styles.title}>
            Work with us, your way.
          </h2>
        </div>

        <div className={styles.grid}>
          {engagementModels.map(({ title, description, features, cta, href, renderIcon }) => (
            <article className={styles.card} key={title}>
              <div className={styles.cardBody}>
                <span className={styles.iconWrap} aria-hidden="true">
                  {renderIcon()}
                </span>
                <h3 className={styles.cardName}>{title}</h3>
                <p className={styles.description}>{description}</p>

                <ul className={styles.featureList}>
                  {features.map((feature) => (
                    <li key={feature} className={styles.featureItem}>
                      <HiCheck className={styles.checkIcon} size={16} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link className={styles.cardButton} href={href} aria-label={`${cta}: ${title}`}>
                <span>{cta}</span>
                <HiArrowRight className={styles.cardButtonIcon} size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
