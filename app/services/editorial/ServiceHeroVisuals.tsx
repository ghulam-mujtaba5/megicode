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
  SafariMockup,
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
    <SafariMockup
      url="app.aestheticsplace.pk · Clinic Operations Portal"
      imageSrc="/images/aesthetics-clinic.png"
      imageAlt="The Aesthetics Place full-stack clinic operations and booking platform built by Megicode"
      badge="Shipped Platform"
      caption="Real Megicode client delivery: role-based scheduling, patient intake & billing portal."
    />
  );
}

function AutomationNodeFlow() {
  return (
    <AnimatedBeamWorkflow
      headerLabel="AI Workflow Orchestration · Illustrative"
      statusText="Connected Integrations"
      inputs={[
        { id: 'whatsapp', label: 'WhatsApp Intake', icon: <SiWhatsapp size={14} /> },
        { id: 'gmail', label: 'Gmail Inquiries', icon: <SiGmail size={14} /> },
        { id: 'stripe', label: 'Stripe Webhooks', icon: <SiStripe size={14} /> },
      ]}
      hubTitle="Megicode AI Agent"
      hubSubtitle="Triage · RAG · Approval Guardrails"
      outputs={[
        { id: 'hubspot', label: 'CRM Lead Sync', icon: <SiHubspot size={14} /> },
        { id: 'calendar', label: 'Calendar Booking', icon: <SiGooglecalendar size={14} /> },
        { id: 'openai', label: 'Structured Summary', icon: <SiOpenai size={14} /> },
      ]}
    />
  );
}

function SaasBuilderMockup() {
  return (
    <SafariMockup
      url="campusaxis.pk · Multi-Tenant Academic SaaS"
      imageSrc="/images/campusaxis.png"
      imageAlt="CampusAxis SaaS portal built by Megicode"
      badge="Shipped SaaS"
      caption="Real Megicode platform: multi-role accounts, structured workflows & production deployment."
    />
  );
}

function UiUxBeforeAfter() {
  return (
    <CompareSlider
      title="UI/UX Interface Clarity · Before vs After"
      beforeContent={
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                padding: '3px 9px',
                borderRadius: 999,
                fontSize: '0.68rem',
                fontWeight: 700,
                background: 'rgba(248, 113, 113, 0.16)',
                color: '#fca5a5',
              }}
            >
              BEFORE · HIGH FRICTION
            </span>
            <span style={{ fontSize: '0.72rem', opacity: 0.7 }}>Unstructured Flow</span>
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>
            Legacy Onboarding (14 Mixed Fields)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, opacity: 0.72 }}>
            <div
              style={{ padding: 8, border: '1px dashed rgba(255,255,255,0.2)', fontSize: '0.7rem' }}
            >
              Account / Billing / Team ID*
            </div>
            <div
              style={{ padding: 8, border: '1px dashed rgba(255,255,255,0.2)', fontSize: '0.7rem' }}
            >
              Tax / Region Code*
            </div>
            <div
              style={{ padding: 8, border: '1px dashed rgba(255,255,255,0.2)', fontSize: '0.7rem' }}
            >
              Manual CSV Template
            </div>
            <div
              style={{ padding: 8, border: '1px dashed rgba(255,255,255,0.2)', fontSize: '0.7rem' }}
            >
              Unclear Permissions
            </div>
          </div>
          <div style={{ marginTop: 'auto', display: 'flex', gap: 8 }}>
            <span
              style={{
                padding: '6px 10px',
                background: '#475569',
                borderRadius: 4,
                fontSize: '0.72rem',
              }}
            >
              Submit
            </span>
            <span
              style={{
                padding: '6px 10px',
                background: '#475569',
                borderRadius: 4,
                fontSize: '0.72rem',
              }}
            >
              Reset Form
            </span>
          </div>
        </div>
      }
      afterContent={
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                padding: '3px 9px',
                borderRadius: 999,
                fontSize: '0.68rem',
                fontWeight: 700,
                background: 'rgba(69, 115, 223, 0.16)',
                color: 'var(--ed-accent)',
              }}
            >
              AFTER · MEGICODE SYSTEM
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--ed-text-muted)' }}>Step 1 of 2</span>
          </div>
          <div style={{ fontSize: '0.96rem', fontWeight: 800 }}>Guided Workspace Setup</div>
          <div
            style={{
              padding: '12px 14px',
              borderRadius: 10,
              border: '1px solid var(--ed-border-strong)',
              background: 'var(--ed-bg-alt)',
            }}
          >
            <div style={{ fontSize: '0.72rem', color: 'var(--ed-text-muted)', marginBottom: 4 }}>
              Primary Workspace Goal
            </div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>
              Launch Client Operations Portal
            </div>
          </div>
          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                padding: '8px 14px',
                borderRadius: 8,
                background: 'var(--ed-primary)',
                color: '#ffffff',
                fontSize: '0.76rem',
                fontWeight: 700,
              }}
            >
              Continue →
            </span>
            <span style={{ fontSize: '0.74rem', color: 'var(--ed-text-muted)' }}>
              Save &amp; resume anytime
            </span>
          </div>
        </div>
      }
    />
  );
}

function DevOpsPipelineSim() {
  return (
    <AnimatedBeamWorkflow
      headerLabel="CI/CD & Cloud Delivery · Illustrative"
      statusText="Zero-Downtime Flow"
      inputs={[
        { id: 'github', label: 'GitHub PR Merge', icon: <SiGithub size={14} /> },
        { id: 'docker', label: 'Docker Image Build', icon: <SiDocker size={14} /> },
        { id: 'terraform', label: 'Terraform IaC Plan', icon: <SiTerraform size={14} /> },
      ]}
      hubTitle="Release Gate"
      hubSubtitle="Tests · Security · Health Probes"
      outputs={[
        { id: 'aws', label: 'AWS Production', icon: <FaAws size={14} /> },
        { id: 'k8s', label: 'Kubernetes Rollout', icon: <SiKubernetes size={14} /> },
        { id: 'grafana', label: 'Grafana Telemetry', icon: <SiGrafana size={14} /> },
      ]}
    />
  );
}

function MobileScreensMockup() {
  return (
    <IPhoneMockup ariaLabel="Mobile application interface inside iPhone frame">
      <div
        style={{
          padding: '8px 14px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          flex: 1,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--ed-accent)' }}>
            MOBILE PORTAL · iOS &amp; ANDROID
          </span>
          <span style={{ fontSize: '0.68rem', color: 'var(--ed-text-muted)' }}>Offline Sync</span>
        </div>

        <div
          style={{
            padding: '12px',
            borderRadius: 12,
            background: 'var(--ed-bg-alt)',
            border: '1px solid var(--ed-border)',
          }}
        >
          <div style={{ fontSize: '0.68rem', color: 'var(--ed-text-muted)' }}>Next Scheduled</div>
          <div style={{ fontSize: '0.88rem', fontWeight: 800, marginTop: 2 }}>
            Client Onboarding Review
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--ed-accent)', marginTop: 4 }}>
            Today · 2:30 PM · Push Ready
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div
            style={{
              padding: 10,
              borderRadius: 10,
              border: '1px solid var(--ed-border)',
              background: 'var(--ed-bg-card)',
            }}
          >
            <div style={{ fontSize: '0.68rem', color: 'var(--ed-text-muted)' }}>Check-ins</div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>18 Active</div>
          </div>
          <div
            style={{
              padding: 10,
              borderRadius: 10,
              border: '1px solid var(--ed-border)',
              background: 'var(--ed-bg-card)',
            }}
          >
            <div style={{ fontSize: '0.68rem', color: 'var(--ed-text-muted)' }}>Approvals</div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>4 Pending</div>
          </div>
        </div>

        <div
          style={{
            marginTop: 'auto',
            paddingTop: 10,
            borderTop: '1px solid var(--ed-border)',
            display: 'flex',
            justifyContent: 'space-around',
            fontSize: '0.68rem',
            fontWeight: 600,
            color: 'var(--ed-text-muted)',
          }}
        >
          <span style={{ color: 'var(--ed-accent)' }}>Home</span>
          <span>Bookings</span>
          <span>Alerts</span>
          <span>Profile</span>
        </div>
      </div>
    </IPhoneMockup>
  );
}

function AnalyticsDashboardMockup() {
  return (
    <SafariMockup
      url="analytics.campusaxis.pk · Cohort & Funnel Telemetry"
      imageSrc="/projects/campusaxis-analytics-proof.webp"
      imageAlt="CampusAxis production analytics dashboard built by Megicode"
      badge="Live Telemetry"
      caption="Real Megicode analytics implementation: verified event pipelines and cohort reporting."
    />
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
      beforeLabel="Before · N+1 & Untyped Route"
      afterLabel="After · Indexed & Validated"
      beforeCode={`// Unindexed loop + raw body
for (const id of ids) {
  const row = await db.query(
    'SELECT * FROM orders WHERE id=' + id
  );
  results.push(row);
}`}
      afterCode={`// Validated + single indexed batch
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
