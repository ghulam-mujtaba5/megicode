'use client';

import React, { useState } from 'react';

import Image from 'next/image';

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
  const [mode, setMode] = useState<'before' | 'after'>('after');
  return (
    <div className={styles.stage} aria-label="Custom business software interface demonstration">
      <div className={styles.topBar}>
        <div className={styles.dots} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className={styles.barLabel}>
          {mode === 'after' ? 'Unified Operations Portal · Illustrative UI' : 'Disconnected Tools'}
        </span>
        <div className={styles.toggleGroup} role="tablist" aria-label="System state">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'before'}
            className={`${styles.toggleBtn} ${mode === 'before' ? styles.toggleActive : ''}`}
            onClick={() => setMode('before')}
          >
            Before
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'after'}
            className={`${styles.toggleBtn} ${mode === 'after' ? styles.toggleActive : ''}`}
            onClick={() => setMode('after')}
          >
            Connected
          </button>
        </div>
      </div>

      {mode === 'before' ? (
        <div className={styles.chaosGrid}>
          <div className={styles.chaosItem}>
            <strong>WhatsApp Threads</strong>
            <span>Unlogged client requests &amp; screenshots</span>
          </div>
          <div className={styles.chaosItem}>
            <strong>3 Separate Spreadsheets</strong>
            <span>Manual copy-paste &amp; version conflicts</span>
          </div>
          <div className={styles.chaosItem}>
            <strong>Manual Invoicing</strong>
            <span>Delayed billing &amp; missing status updates</span>
          </div>
        </div>
      ) : (
        <div className={styles.appBody}>
          <div className={styles.appSidebar} aria-hidden="true">
            <span className={styles.navItemActive}>Queue (14)</span>
            <span className={styles.navItem}>Clients</span>
            <span className={styles.navItem}>Approvals</span>
            <span className={styles.navItem}>Billing</span>
          </div>
          <div className={styles.appMain}>
            <div className={styles.metricRow}>
              <div className={styles.metricBox}>
                <span>Active Orders</span>
                <strong>42</strong>
              </div>
              <div className={styles.metricBox}>
                <span>Pending Approval</span>
                <strong>6</strong>
              </div>
              <div className={styles.metricBox}>
                <span>Synced Invoices</span>
                <strong>100%</strong>
              </div>
            </div>
            <div className={styles.tableMock}>
              <div className={styles.tableRow}>
                <span>#1048 · Clinic Intake</span>
                <span className={styles.statusPill}>Approved</span>
              </div>
              <div className={styles.tableRow}>
                <span>#1049 · Portal Access</span>
                <span className={styles.statusPill}>In Progress</span>
              </div>
              <div className={styles.tableRow}>
                <span>#1050 · Billing Sync</span>
                <span className={styles.statusPill}>Completed</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AutomationNodeFlow() {
  const [mode, setMode] = useState<'manual' | 'automated'>('automated');
  const nodes = [
    { label: '1. Web / WhatsApp Inquiry', manual: 'Checked hours later', auto: 'Parsed in <2s' },
    {
      label: '2. Lead Qualification',
      manual: 'Manual back-and-forth',
      auto: 'Structured rules + AI',
    },
    { label: '3. CRM & Calendar Sync', manual: 'Copy-paste into sheet', auto: 'Booked & logged' },
    { label: '4. Follow-Up Alert', manual: 'Often forgotten', auto: 'Slack & email sent' },
  ];
  return (
    <div className={styles.stage} aria-label="Workflow automation diagram">
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Workflow Node Flow · Illustrative</span>
        <div className={styles.toggleGroup} role="tablist" aria-label="Process mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'manual'}
            className={`${styles.toggleBtn} ${mode === 'manual' ? styles.toggleActive : ''}`}
            onClick={() => setMode('manual')}
          >
            Manual
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'automated'}
            className={`${styles.toggleBtn} ${mode === 'automated' ? styles.toggleActive : ''}`}
            onClick={() => setMode('automated')}
          >
            Automated
          </button>
        </div>
      </div>

      <div className={styles.nodeFlow}>
        {nodes.map((node, i) => (
          <React.Fragment key={node.label}>
            <div
              className={`${styles.flowNode} ${mode === 'automated' ? styles.flowNodeActive : ''}`}
            >
              <strong>{node.label}</strong>
              <span>{mode === 'automated' ? node.auto : node.manual}</span>
            </div>
            {i < nodes.length - 1 && (
              <div className={styles.flowArrow} aria-hidden="true">
                ↓
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function SaasBuilderMockup() {
  const [stage, setStage] = useState<'wireframe' | 'mvp' | 'prod'>('prod');
  return (
    <div className={styles.stage} aria-label="SaaS application progression mockup">
      <div className={styles.topBar}>
        <span className={styles.barLabel}>SaaS Product Progression · Illustrative</span>
        <div className={styles.toggleGroup} role="tablist" aria-label="Build stage">
          {(
            [
              ['wireframe', 'Wireframe'],
              ['mvp', 'Working MVP'],
              ['prod', 'Production'],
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
      </div>

      <div className={styles.saasPreview}>
        {stage === 'wireframe' && (
          <div className={styles.wireframeBox}>
            <div className={styles.wireBlock} style={{ width: '45%', height: 18 }} />
            <div className={styles.wireRow}>
              <div className={styles.wireBlock} style={{ height: 72 }} />
              <div className={styles.wireBlock} style={{ height: 72 }} />
            </div>
            <div className={styles.wireBlock} style={{ height: 110 }} />
          </div>
        )}
        {stage === 'mvp' && (
          <div className={styles.appMain}>
            <div className={styles.tableRow}>
              <span>Auth &amp; Workspace Setup</span>
              <span className={styles.statusPill}>Live</span>
            </div>
            <div className={styles.tableRow}>
              <span>Core Database &amp; API</span>
              <span className={styles.statusPill}>Live</span>
            </div>
            <div className={styles.tableRow}>
              <span>User Dashboard UI</span>
              <span className={styles.statusPill}>Staging</span>
            </div>
          </div>
        )}
        {stage === 'prod' && (
          <div className={styles.appMain}>
            <div className={styles.metricRow}>
              <div className={styles.metricBox}>
                <span>Auth &amp; RBAC</span>
                <strong>Active</strong>
              </div>
              <div className={styles.metricBox}>
                <span>Stripe Billing</span>
                <strong>Connected</strong>
              </div>
              <div className={styles.metricBox}>
                <span>Optional AI</span>
                <strong>Ready</strong>
              </div>
            </div>
            <div className={styles.tableMock}>
              <div className={styles.tableRow}>
                <span>Tenant Onboarding Flow</span>
                <span className={styles.statusPill}>Deployed</span>
              </div>
              <div className={styles.tableRow}>
                <span>Admin &amp; Audit Console</span>
                <span className={styles.statusPill}>Deployed</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function UiUxBeforeAfter() {
  const [view, setView] = useState<'before' | 'after'>('after');
  return (
    <div className={styles.stage} aria-label="UI/UX before and after interface comparison">
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Same Task. Different Experience.</span>
        <div className={styles.toggleGroup} role="tablist" aria-label="Interface comparison">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'before'}
            className={`${styles.toggleBtn} ${view === 'before' ? styles.toggleActive : ''}`}
            onClick={() => setView('before')}
          >
            Before
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'after'}
            className={`${styles.toggleBtn} ${view === 'after' ? styles.toggleActive : ''}`}
            onClick={() => setView('after')}
          >
            After
          </button>
        </div>
      </div>

      {view === 'before' ? (
        <div className={styles.clutterUi}>
          <div className={styles.clutterWarn}>
            ⚠ 12 required fields on one screen · No clear primary CTA
          </div>
          <div className={styles.clutterBtns}>
            <span>Save Draft</span>
            <span>Cancel</span>
            <span>Export XML</span>
            <span>Reset Form</span>
            <span>Submit</span>
          </div>
        </div>
      ) : (
        <div className={styles.cleanUi}>
          <div className={styles.cleanStep}>Step 1 of 2 · Project Details</div>
          <div className={styles.cleanField}>
            <span>Goal</span>
            <strong>Launch customer portal</strong>
          </div>
          <div className={styles.cleanActions}>
            <span className={styles.cleanPrimary}>Continue →</span>
            <span className={styles.cleanGhost}>Save for later</span>
          </div>
        </div>
      )}
      <div className={styles.captionNote}>
        Illustrative interface comparison, not a measured client result.
      </div>
    </div>
  );
}

function DevOpsPipelineSim() {
  const [step, setStep] = useState(0);
  const stages = ['Code Commit', 'Automated Tests', 'Container Build', 'Staging', 'Production'];
  return (
    <div className={styles.stage} aria-label="Simulated deployment pipeline">
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Deployment Pipeline Simulation</span>
        <button
          type="button"
          className={styles.simBtn}
          onClick={() => setStep((s) => (s + 1) % stages.length)}
        >
          {step === stages.length - 1 ? 'Reset Pipeline' : `Execute: ${stages[step + 1]}`}
        </button>
      </div>

      <div className={styles.pipelineList}>
        {stages.map((name, idx) => {
          const state = idx < step ? 'Passed' : idx === step ? 'Active' : 'Pending';
          return (
            <div key={name} className={styles.pipelineRow}>
              <span>{name}</span>
              <span
                className={`${styles.pipeBadge} ${
                  state === 'Passed'
                    ? styles.pipePassed
                    : state === 'Active'
                      ? styles.pipeActive
                      : ''
                }`}
              >
                {state}
              </span>
            </div>
          );
        })}
      </div>
      <div className={styles.captionNote}>
        Illustrative pipeline. No real infrastructure is connected.
      </div>
    </div>
  );
}

function MobileScreensMockup() {
  const [screen, setScreen] = useState<'home' | 'booking' | 'profile'>('home');
  return (
    <div className={styles.stage} aria-label="Interactive mobile app screen preview">
      <div className={styles.topBar}>
        <span className={styles.barLabel}>iOS &amp; Android Preview · Illustrative</span>
        <div className={styles.toggleGroup} role="tablist" aria-label="Mobile screens">
          {(
            [
              ['home', 'Home'],
              ['booking', 'Booking'],
              ['profile', 'Offline & Profile'],
            ] as const
          ).map(([k, l]) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={screen === k}
              className={`${styles.toggleBtn} ${screen === k ? styles.toggleActive : ''}`}
              onClick={() => setScreen(k)}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.phonePair}>
        <div className={styles.phoneFrame}>
          <div className={styles.phoneNotch} aria-hidden="true" />
          <div className={styles.phoneTitle}>
            {screen === 'home'
              ? 'Today’s Schedule'
              : screen === 'booking'
                ? 'Select Slot'
                : 'Offline Sync'}
          </div>
          <div className={styles.phoneCard}>
            <strong>
              {screen === 'home'
                ? '2 Upcoming Sessions'
                : screen === 'booking'
                  ? 'Thu · 11:00 AM'
                  : 'Queued Offline Changes'}
            </strong>
            <span>
              {screen === 'home'
                ? 'Push reminders enabled'
                : screen === 'booking'
                  ? 'Instant confirmation'
                  : 'Syncs automatically on reconnect'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsDashboardMockup() {
  const [range, setRange] = useState<'7d' | '30d' | '90d'>('30d');
  const data = {
    '7d': { visits: '4,210', conv: '3.8%', bars: [40, 58, 49, 72, 64, 80, 76] },
    '30d': { visits: '18,940', conv: '4.2%', bars: [52, 65, 61, 78, 84, 79, 92] },
    '90d': { visits: '54,120', conv: '4.1%', bars: [45, 55, 68, 74, 82, 88, 95] },
  }[range];

  return (
    <div className={styles.stage} aria-label="Interactive sample analytics dashboard">
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Sample Analytics Dashboard</span>
        <div className={styles.toggleGroup} role="tablist" aria-label="Date range">
          {(['7d', '30d', '90d'] as const).map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={range === r}
              className={`${styles.toggleBtn} ${range === r ? styles.toggleActive : ''}`}
              onClick={() => setRange(r)}
            >
              {r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.metricRow} style={{ marginBottom: 16 }}>
        <div className={styles.metricBox}>
          <span>Sample Sessions</span>
          <strong>{data.visits}</strong>
        </div>
        <div className={styles.metricBox}>
          <span>Sample Rate</span>
          <strong>{data.conv}</strong>
        </div>
      </div>

      <div className={styles.chartBars} aria-hidden="true">
        {data.bars.map((h, i) => (
          <div key={i} className={styles.chartBarWrap}>
            <div className={styles.chartBar} style={{ height: `${h}%` }} />
          </div>
        ))}
      </div>
      <div className={styles.captionNote}>Sample demo data for interactive filtering only.</div>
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
    <div className={styles.stage} aria-label="Sample technical review and architecture deliverable">
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Sample Architecture Review · Illustrative</span>
      </div>
      <div className={styles.pipelineList}>
        <div className={styles.pipelineRow}>
          <span>P0 · Database Index &amp; Query Bottleneck</span>
          <span className={`${styles.pipeBadge} ${styles.pipeActive}`}>High Impact</span>
        </div>
        <div className={styles.pipelineRow}>
          <span>P1 · Auth Session &amp; Role Separation</span>
          <span className={`${styles.pipeBadge} ${styles.pipePassed}`}>Scoped Fix</span>
        </div>
        <div className={styles.pipelineRow}>
          <span>P2 · CI/CD Staging Parity &amp; Rollbacks</span>
          <span className={styles.pipeBadge}>Roadmap</span>
        </div>
      </div>
      <div className={styles.captionNote}>
        Sample deliverable format: prioritized findings, system diagram, and implementation plan.
      </div>
    </div>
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
