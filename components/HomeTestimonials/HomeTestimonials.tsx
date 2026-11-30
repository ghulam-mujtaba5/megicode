'use client';

import React from 'react';
import { HiArrowRight } from 'react-icons/hi2';

import Image from 'next/image';
import Link from 'next/link';

import { motion } from 'framer-motion';

import { cardIn, fadeUp, stagger, viewportOnce } from '@/lib/motion';

import styles from './HomeTestimonials.module.css';

type Testimonial = {
  quote: string;
  name: string;
  clientType: string;
  outcome: string;
  outcomeHref: string;
  image?: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      '“Megicode helped us move from scattered offline operations to a proper digital clinic experience — a professional website, consultation booking, WhatsApp flow, patient records, billing, and staff roles in one system.”',
    name: 'Dr. Qandeel Sardar',
    clientType: 'Clinic Founder · Aesthetics Place',
    outcome: 'Custom business software',
    outcomeHref: '/services/ai-automation-agents',
    image: '/images/team/dr-qandeel-sardar.webp',
  },
  {
    quote:
      '“CampusAxis changed my university experience. Past papers, GPA calculator, faculty reviews, timetable, everything I need is in one place and it takes seconds to find.”',
    name: 'Student User',
    clientType: 'CampusAxis · Product User',
    outcome: 'Product engineering',
    outcomeHref: '/services/ai-saas-mvp-development',
  },
  {
    quote:
      '“Megicode turned our growth system into a conversion-focused website. The site now explains our offer, funnel, automation, proof, pricing, and booking flow in a way cold visitors can understand and act on.”',
    name: 'M. Wajahat Ali',
    clientType: 'Agency Co-founder · Wajdan Digital Alchemy',
    outcome: 'Agency web development',
    outcomeHref: '/services/custom-web-development',
    image: '/images/team/wajahat-ali.webp',
  },
];

const initialsOf = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

function QuoteMarkIcon() {
  return (
    <span className={styles.quoteMark} aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M10.2 6H5.5A2.5 2.5 0 0 0 3 8.5v4A2.5 2.5 0 0 0 5.5 15h2.4c-.2 1.7-1.1 2.9-2.8 3.6-.5.2-.7.8-.4 1.3.2.4.7.6 1.2.4 3-.9 4.8-3.4 4.8-7.3V8.5A2.5 2.5 0 0 0 10.2 6Zm9.3 0h-4.7a2.5 2.5 0 0 0-2.5 2.5v4a2.5 2.5 0 0 0 2.5 2.5h2.4c-.2 1.7-1.1 2.9-2.8 3.6-.5.2-.7.8-.4 1.3.2.4.7.6 1.2.4 3-.9 4.8-3.4 4.8-7.3V8.5A2.5 2.5 0 0 0 19.5 6Z" />
      </svg>
    </span>
  );
}

export default function HomeTestimonials() {
  return (
    <section className={styles.section} aria-labelledby="home-testimonials-heading">
      <div className={styles.inner}>
        <motion.header
          className={styles.header}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 id="home-testimonials-heading" className={styles.title}>
            What people say about our work.
          </h2>
        </motion.header>

        <motion.ul
          className={styles.grid}
          variants={stagger()}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {testimonials.map((item) => (
            <motion.li key={item.name} className={styles.card} variants={cardIn}>
              <div className={styles.cardTop}>
                <Link href={item.outcomeHref} className={styles.outcomeChip}>
                  {item.outcome}
                </Link>
                <QuoteMarkIcon />
              </div>
              <blockquote className={styles.quote}>
                <p>{item.quote}</p>
              </blockquote>
              <div className={styles.attribution}>
                {item.image ? (
                  <Image src={item.image} alt="" width={40} height={40} className={styles.avatar} />
                ) : (
                  <span className={styles.initials} aria-hidden="true">
                    {initialsOf(item.name)}
                  </span>
                )}
                <div className={styles.who}>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.clientType}>{item.clientType}</span>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        <div className={styles.ctaRow}>
          <Link href="/reviews" className={styles.cta}>
            Read more reviews
            <HiArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
