import React from 'react';

import Link from 'next/link';

import { projects } from '@/data/projects';

import styles from './HomeProof.module.css';

const proofItems = [
  {
    value: String(projects.length),
    label: 'documented platforms & client builds',
    note: 'Live case studies with real architecture & outcomes',
  },
  {
    value: '136,000+',
    label: 'active users on our flagship platform',
    note: 'CampusAxis — built, scaled & operated by Megicode',
  },
  {
    value: '100%',
    label: 'IP & source code ownership',
    note: 'Delivered in client-owned Git repositories from day one',
  },
];

export default function HomeProof() {
  return (
    <section className={styles.section} aria-label="Megicode proof">
      <div className={styles.rail}>
        {proofItems.map(({ value, label, note }) => (
          <div key={label} className={styles.item}>
            <span className={styles.value}>{value}</span>
            <span className={styles.label}>{label}</span>
            <span className={styles.note}>{note}</span>
          </div>
        ))}
      </div>
      <div className={styles.evidenceRow}>
        <Link href="/projects" className={styles.evidenceLink}>
          See the work behind these numbers →
        </Link>
      </div>
    </section>
  );
}
