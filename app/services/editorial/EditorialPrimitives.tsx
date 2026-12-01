'use client';

import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';

import styles from './serviceEditorial.module.css';

export interface FaqEntry {
  q: string;
  a: string;
}

export function EditorialFaqAccordion({
  eyebrow = 'QUESTIONS',
  heading = 'Commercial & operational details.',
  faqs,
}: {
  eyebrow?: string;
  heading?: string;
  faqs: FaqEntry[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className={styles.bandOpen} aria-labelledby="editorial-faq-heading">
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <span className={styles.kicker}>{eyebrow}</span>
          <h2 id="editorial-faq-heading" className={styles.sectionH2}>
            {heading}
          </h2>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.q} className={styles.faqItem}>
                <button
                  type="button"
                  className={styles.faqBtn}
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span>{faq.q}</span>
                  <FaChevronDown
                    size={15}
                    style={{
                      color: 'var(--ed-accent)',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && <div className={styles.faqBody}>{faq.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
