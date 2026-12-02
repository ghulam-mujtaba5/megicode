'use client';

import React, { useState } from 'react';
import { FaAws } from 'react-icons/fa';
import {
  SiDocker,
  SiGithub,
  SiGmail,
  SiGooglecalendar,
  SiGrafana,
  SiHubspot,
  SiKubernetes,
  SiOpenai,
  SiStripe,
  SiTerraform,
  SiWhatsapp,
} from 'react-icons/si';

import Image from 'next/image';

import {
  AnimatedBeamWorkflow,
  CodeComparison,
  CompareSlider,
  IPhoneMockup,
  MacBookMockup,
} from './MagicShowcasePrimitives';
import styles from './serviceHeroVisuals.module.css';

export type HeroVisualVariant =
  | 'custom-software'
  | 'ai-automation'
  | 'ai-saas'
  | 'ui-ux'
  | 'cloud-devops'
  | 'mobile-app'
  | 'data-analytics'
  | 'seo-audit'
  | 'technical-consulting'
  | 'ai-data';

export function ServiceHeroVisual({ variant }: { variant: HeroVisualVariant }) {
  switch (variant) {
    case 'custom-software':
      return <CustomSoftwareMockup />;
    case 'ai-automation':
      return <AutomationNodeFlow />;
    case 'ai-saas':
      return <SaasBuilderMockup />;
    case 'ui-ux':
      return <UiUxBeforeAfter />;
    case 'cloud-devops':
      return <DevOpsPipelineSim />;
    case 'mobile-app':
      return <MobileScreensMockup />;
    case 'data-analytics':
      return <AnalyticsDashboardMockup />;
    case 'seo-audit':
      return <SeoAuditMockup />;
    case 'technical-consulting':
      return <ArchitectureReviewMockup />;
    case 'ai-data':
      return <AiDataMultimodalVisual />;
  }
}

function CustomSoftwareMockup() {
  return (
    <MacBookMockup
      imageSrc="/images/aesthetics-clinic.png"
      imageAlt="The Aesthetics Place full-stack clinic operations and booking platform built by Megicode"
      caption="Real Megicode client delivery: role-based clinic scheduling, patient intake & billing portal."
    />
  );
}

function AutomationNodeFlow() {
  return (
    <AnimatedBeamWorkflow
      headerLabel="AI Workflow Orchestration · Interactive"
      statusText="Click an input to trace"
      inputs={[
        {
          id: 'whatsapp',
          label: 'WhatsApp Intake',
          icon: <SiWhatsapp size={15} />,
          brandColor: '#25D366',
        },
        {
          id: 'gmail',
          label: 'Gmail Inquiries',
          icon: <SiGmail size={15} />,
          brandColor: '#EA4335',
        },
        {
          id: 'stripe',
          label: 'Stripe Webhooks',
          icon: <SiStripe size={15} />,
          brandColor: '#635BFF',
        },
      ]}
      hubIcon={
        <Image src="/logo-icon.svg" alt="Megicode logo" width={22} height={22} unoptimized />
      }
      hubTitle="Megicode AI Agent"
      hubSubtitle="Triage · RAG · Approval Guardrails"
      outputs={[
        {
          id: 'hubspot',
          label: 'CRM Lead Sync',
          icon: <SiHubspot size={15} />,
          brandColor: '#FF7A59',
        },
        {
          id: 'calendar',
          label: 'Calendar Booking',
          icon: <SiGooglecalendar size={15} />,
          brandColor: '#4285F4',
        },
        {
          id: 'openai',
          label: 'Structured Summary',
          icon: <SiOpenai size={15} />,
          brandColor: '#10A37F',
        },
      ]}
      traces={{
        whatsapp: {
          event: '"Hi, can we book a clinic consultation for Thursday 3 PM?"',
          agentAction: 'Intent: Booking · Guardrail: Slot availability checked',
          outputIds: ['hubspot', 'calendar'],
          result: 'Calendar hold + HubSpot contact updated',
        },
        gmail: {
          event: '"Requesting quote for 12-seat custom portal + billing sync"',
          agentAction: 'RAG lookup: Scope checklist · Confidence: High',
          outputIds: ['hubspot', 'openai'],
          result: 'Structured brief drafted + CRM deal created',
        },
        stripe: {
          event: 'invoice.paid · $2,400 milestone cleared',
          agentAction: 'Schema validated · Approval rule: Auto-notify ops',
          outputIds: ['hubspot', 'openai'],
          result: 'Account status updated + summary logged',
        },
      }}
    />
  );
}

function SaasBuilderMockup() {
  const [stage, setStage] = useState<'wireframe' | 'campusaxis' | 'analytics'>('campusaxis');

  const stageConfig = {
    wireframe: {
      src: '/images/services/illustrations/wireframe-to-app.svg',
      alt: 'Wireframe to product architecture blueprint',
      caption:
        'Stage 01 · Wireframe: Scope, user roles, and information hierarchy validated first.',
    },
    campusaxis: {
      src: '/images/campusaxis.png',
      alt: 'CampusAxis SaaS portal built by Megicode',
      caption: 'Stage 02 · CampusAxis: Multi-role academic SaaS serving active student workflows.',
    },
    analytics: {
      src: '/projects/campusaxis-analytics-proof.webp',
      alt: 'CampusAxis production analytics proof',
      caption: 'Stage 03 · Live Telemetry: Verified usage analytics and cohort reporting.',
    },
  }[stage];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className={styles.toggleGroup} role="tablist" aria-label="SaaS build stage">
        {(
          [
            ['wireframe', '01 Wireframe'],
            ['campusaxis', '02 Shipped SaaS'],
            ['analytics', '03 Live Telemetry'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={stage === key}
            className={`${styles.toggleBtn} ${stage === key ? styles.toggleActive : ''}`}
            onClick={() => setStage(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <MacBookMockup
        imageSrc={stageConfig.src}
        imageAlt={stageConfig.alt}
        caption={stageConfig.caption}
      />
    </div>
  );
}

function UiUxBeforeAfter() {
  return (
    <CompareSlider
      fullBleed
      title="UI/UX Architecture · Wireframe vs Shipped Interface"
      beforeContent={
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            background: '#141b29',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/services/illustrations/approved-wireframe.svg"
            alt="Wireframe and component layout stage"
            style={{ width: '84%', height: '84%', objectFit: 'contain' }}
          />
          <span
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              padding: '4px 10px',
              borderRadius: 999,
              fontSize: '0.68rem',
              fontWeight: 700,
              background: 'rgba(15, 23, 42, 0.85)',
              color: '#cbd5e1',
              border: '1px solid rgba(148, 163, 184, 0.3)',
            }}
          >
            BEFORE · WIREFRAME FLOW
          </span>
        </div>
      }
      afterContent={
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <Image
            src="/images/wajdan.png"
            alt="Shipped responsive editorial web UI built by Megicode"
            width={900}
            height={560}
            unoptimized
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
          />
          <span
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              padding: '4px 10px',
              borderRadius: 999,
              fontSize: '0.68rem',
              fontWeight: 700,
              background: 'var(--ed-primary)',
              color: '#ffffff',
            }}
          >
            AFTER · SHIPPED UI
          </span>
        </div>
      }
    />
  );
}

function DevOpsPipelineSim() {
  const [step, setStep] = useState(2);
  const stages = [
    '01 Code Commit',
    '02 Automated Tests',
    '03 Docker Build',
    '04 Staging Gate',
    '05 Production',
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <AnimatedBeamWorkflow
        headerLabel="CI/CD & Cloud Delivery · Interactive"
        statusText={stages[step]}
        inputs={[
          {
            id: 'github',
            label: 'GitHub PR Merge',
            icon: <SiGithub size={15} />,
            brandColor: '#6E7681',
          },
          {
            id: 'docker',
            label: 'Docker Image Build',
            icon: <SiDocker size={15} />,
            brandColor: '#2496ED',
          },
          {
            id: 'terraform',
            label: 'Terraform IaC Plan',
            icon: <SiTerraform size={15} />,
            brandColor: '#7B42BC',
          },
        ]}
        hubIcon={
          <Image src="/logo-icon.svg" alt="Megicode logo" width={22} height={22} unoptimized />
        }
        hubTitle="Release Gate"
        hubSubtitle="Tests · Security · Health Probes"
        outputs={[
          { id: 'aws', label: 'AWS Production', icon: <FaAws size={15} />, brandColor: '#FF9900' },
          {
            id: 'k8s',
            label: 'Kubernetes Rollout',
            icon: <SiKubernetes size={15} />,
            brandColor: '#326CE5',
          },
          {
            id: 'grafana',
            label: 'Grafana Telemetry',
            icon: <SiGrafana size={15} />,
            brandColor: '#F46800',
          },
        ]}
        traces={{
          github: {
            event: 'PR #142 merged to main · Typecheck & lint passed',
            agentAction: 'CI gate: Automated tests + preview verification',
            outputIds: ['aws', 'grafana'],
            result: 'Staging promoted + release logged',
          },
          docker: {
            event: 'Multi-stage image built · SBOM & env check',
            agentAction: 'Registry push verified · Health probe ready',
            outputIds: ['k8s', 'grafana'],
            result: 'Container rolled out + metrics active',
          },
          terraform: {
            event: 'terraform plan · 2 resources updated, 0 destroyed',
            agentAction: 'Manual approval gate · State locked',
            outputIds: ['aws', 'k8s'],
            result: 'Infrastructure synced cleanly',
          },
        }}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '10px 14px',
          borderRadius: 12,
          border: '1px solid var(--ed-border)',
          background: 'var(--ed-bg-card)',
        }}
      >
        <span style={{ fontSize: '0.78rem', color: 'var(--ed-text-soft)' }}>
          Pipeline Stage: <strong>{stages[step]}</strong>
        </span>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % stages.length)}
          style={{
            padding: '6px 12px',
            borderRadius: 8,
            border: '1px solid var(--ed-primary)',
            background: 'var(--ed-primary)',
            color: '#ffffff',
            fontSize: '0.74rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Advance Simulation →
        </button>
      </div>
    </div>
  );
}

function MobileScreensMockup() {
  const [active, setActive] = useState<'aesthetics' | 'campusaxis'>('aesthetics');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div className={styles.toggleGroup} role="tablist" aria-label="Mobile screen preview">
        <button
          type="button"
          role="tab"
          aria-selected={active === 'aesthetics'}
          className={`${styles.toggleBtn} ${active === 'aesthetics' ? styles.toggleActive : ''}`}
          onClick={() => setActive('aesthetics')}
        >
          Clinic Portal (Responsive Web)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={active === 'campusaxis'}
          className={`${styles.toggleBtn} ${active === 'campusaxis' ? styles.toggleActive : ''}`}
          onClick={() => setActive('campusaxis')}
        >
          CampusAxis (Responsive Web)
        </button>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          width: '100%',
        }}
      >
        <div
          style={{
            order: active === 'aesthetics' ? -1 : 1,
            transform: active === 'aesthetics' ? 'scale(1)' : 'scale(0.92)',
            opacity: active === 'aesthetics' ? 1 : 0.72,
            transition: 'all 0.25s ease',
          }}
        >
          <IPhoneMockup
            finish="black"
            imageSrc="/images/services/mobile-aesthetics.webp"
            imageAlt="Aesthetics Place responsive mobile interface (iPhone 16 Pro Max)"
            ariaLabel="Aesthetics Place mobile screen inside iPhone 15 Pro Black Titanium frame"
          />
        </div>
        <div
          style={{
            order: active === 'campusaxis' ? -1 : 1,
            transform: active === 'campusaxis' ? 'scale(1)' : 'scale(0.92)',
            opacity: active === 'campusaxis' ? 1 : 0.72,
            transition: 'all 0.25s ease',
          }}
        >
          <IPhoneMockup
            finish="natural"
            imageSrc="/images/services/mobile-campusaxis.webp"
            imageAlt="CampusAxis responsive mobile interface (iPhone 16 Pro Max)"
            ariaLabel="CampusAxis mobile screen inside iPhone 15 Pro Natural Titanium frame"
          />
        </div>
      </div>
    </div>
  );
}

function AnalyticsDashboardMockup() {
  const [windowKey, setWindowKey] = useState<'7d' | '30d' | '90d'>('30d');
  const note = {
    '7d': '7-Day Filter · Short-window acquisition & event funnel check.',
    '30d': '30-Day Filter · CampusAxis production analytics & cohort retention.',
    '90d': '90-Day Filter · Quarterly product engagement & channel attribution.',
  }[windowKey];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className={styles.toggleGroup} role="tablist" aria-label="Analytics timeframe filter">
        {(
          [
            ['7d', '7 Days'],
            ['30d', '30 Days'],
            ['90d', '90 Days'],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={windowKey === k}
            className={`${styles.toggleBtn} ${windowKey === k ? styles.toggleActive : ''}`}
            onClick={() => setWindowKey(k)}
          >
            {l}
          </button>
        ))}
      </div>

      <MacBookMockup
        imageSrc="/projects/campusaxis-analytics-proof.webp"
        imageAlt="CampusAxis production analytics dashboard built by Megicode"
        caption={note}
      />
    </div>
  );
}

function SeoAuditMockup() {
  const [tab, setTab] = useState<'index' | 'speed' | 'cro'>('index');
  const items = {
    index: [
      ['Canonical URLs', 'Verified per route'],
      ['XML Sitemap & Robots', 'Configured'],
      ['JSON-LD Structured Data', 'Service & FAQ'],
    ],
    speed: [
      ['Image Sizing & Formats', 'WebP / responsive'],
      ['Layout Shift (CLS)', 'Reserved media space'],
      ['Server-Rendered HTML', 'Fast first paint'],
    ],
    cro: [
      ['H1 → CTA Clarity', 'Above-the-fold focus'],
      ['Event Tracking', 'Form & booking events'],
      ['Mobile Reflow (320px)', 'Zero overflow'],
    ],
  }[tab];

  return (
    <div className={styles.stage} aria-label="Technical SEO audit demonstration">
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Website Technical Audit · Illustrative</span>
        <div className={styles.toggleGroup} role="tablist" aria-label="Audit category">
          {(
            [
              ['index', 'Discoverability'],
              ['speed', 'Performance'],
              ['cro', 'Conversion'],
            ] as const
          ).map(([k, l]) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              className={`${styles.toggleBtn} ${tab === k ? styles.toggleActive : ''}`}
              onClick={() => setTab(k)}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.pipelineList}>
        {items.map(([k, v]) => (
          <div key={k} className={styles.pipelineRow}>
            <span>{k}</span>
            <span className={`${styles.pipeBadge} ${styles.pipePassed}`}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ArchitectureReviewMockup() {
  return (
    <CodeComparison
      beforeLabel="Before · Repeated queries and unvalidated input"
      afterLabel="After · Validated input and batched query"
      beforeCode={`// Repeated loop queries + unvalidated input
for (const id of ids) {
  const row = await db.query(
    'SELECT * FROM orders WHERE id=' + id
  );
  results.push(row);
}`}
      afterCode={`// Validated input + batched query
const parsed = BatchSchema.parse(body);
const rows = await db
  .select()
  .from(orders)
  .where(inArray(orders.id, parsed.ids));`}
    />
  );
}

function AiDataMultimodalVisual() {
  return (
    <div className={styles.stage} aria-label="Multimodal AI data capabilities visual">
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Multimodal Data Modalities · Illustrative</span>
      </div>
      <div className={styles.dataMosaic}>
        <div className={styles.dataTile}>
          <Image src="/service-icons/ai-automation.png" alt="" width={32} height={32} unoptimized />
          <strong>Egocentric Video</strong>
          <span>First-person residential &amp; commercial tasks</span>
        </div>
        <div className={styles.dataTile}>
          <Image
            src="/icons/icon-analytics-dashboard.png"
            alt=""
            width={32}
            height={32}
            unoptimized
          />
          <strong>Annotation &amp; Labeling</strong>
          <span>Bounding boxes, segmentation &amp; NLP</span>
        </div>
        <div className={styles.dataTile}>
          <Image src="/icons/icon-support-agent.png" alt="" width={32} height={32} unoptimized />
          <strong>Speech &amp; Audio</strong>
          <span>Urdu, Punjabi &amp; English ASR datasets</span>
        </div>
        <div className={styles.dataTile}>
          <Image src="/icons/icon-code-editor.png" alt="" width={32} height={32} unoptimized />
          <strong>LLM &amp; Agent Eval</strong>
          <span>Preference ranking, STEM &amp; tool-use</span>
        </div>
      </div>
    </div>
  );
}
