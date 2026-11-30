import React from 'react';

import Link from 'next/link';

import styles from './HomeProof.module.css';

interface ProofItem {
  value?: string;
  icon?: 'code' | 'key';
  label: string;
  note: string;
}

const proofItems: ProofItem[] = [
  {
    value: '136K+',
    label: 'Real platform users',
    note: 'CampusAxis · Google Analytics',
  },
  {
    icon: 'code',
    label: 'Direct developer access',
    note: 'Work directly with the person building your software.',
  },
  {
    icon: 'key',
    label: 'Your code. Your control.',
    note: 'Client-owned source code and repositories.',
  },
];

function ProofIcon({ kind }: { kind: 'code' | 'key' }) {
  if (kind === 'code') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="8 7 3 12 8 17" />
        <polyline points="16 7 21 12 16 17" />
        <line x1="14" y1="5" x2="10" y2="19" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="7.5" cy="15.5" r="4.5" />
      <path d="m21 2-9.6 9.6" />
      <path d="m15.5 7.5 3 3L22 7l-3-3" />
    </svg>
  );
}

export default function HomeProof() {
  return (
    <section className={styles.section} aria-label="Megicode proof">
      <div className={styles.rail}>
        {proofItems.map(({ value, icon, label, note }) => (
          <div key={label} className={styles.item}>
            <span className={styles.value}>{icon ? <ProofIcon kind={icon} /> : value}</span>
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
