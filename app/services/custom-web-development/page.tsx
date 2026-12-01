'use client';

import React, { useState } from 'react';
import { FaArrowLeft, FaArrowRight, FaChevronRight, FaEnvelope } from 'react-icons/fa';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';

import { SITE_SOCIAL, getCopyrightText } from '@/lib/constants';

import { useTheme } from '@/context/ThemeContext';

import { useCalendlyModal } from '@/components/CalendlyModal';
import Footer from '@/components/Footer/Footer';
import GmIcon from '@/components/Icon/sbicon';
import NewNavBar from '@/components/NavBar_Desktop_Company/NewNavBar';
import NavBarMobile from '@/components/NavBar_Mobile/NavBar-mobile';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';

import { EditorialFaqAccordion, TechLogoStrip } from '../editorial/EditorialPrimitives';
import edStyles from '../editorial/serviceEditorial.module.css';
import servicePageCopy from '../servicePageCopy';
import wfStyles from './custom-web-editorial.module.css';

const LottiePlayer = dynamic(() => import('@/components/LottiePlayer/LottiePlayer'), {
  ssr: false,
});

const serviceCopy = servicePageCopy['custom-web-development'];

const workflowStages = [
  {
    id: 'intake',
    short: '1. Intake',
    title: 'Structured Request & Client Onboarding',
    desc: 'Forms, bookings, and inquiries route directly into a unified database with validation and role-based assignment—replacing scattered emails and spreadsheets.',
    tags: ['Role-Based Access', 'Validation Rules', 'Instant Routing'],
  },
  {
    id: 'operations',
    short: '2. Operations',
    title: 'Daily Workflow & Status Tracking',
    desc: 'Teams work from one live queue with custom statuses, internal notes, audit logs, and automated notifications tailored to your actual operating rules.',
    tags: ['Audit Trail', 'Custom Statuses', 'Staff Queues'],
  },
  {
    id: 'approvals',
    short: '3. Billing',
    title: 'Approvals, Invoicing & External APIs',
    desc: 'Trigger invoices, payment links, webhooks, or ERP/CRM updates automatically when milestones are approved—eliminating manual re-entry.',
    tags: ['Stripe / Payments', 'REST & Webhooks', 'CRM Sync'],
  },
  {
    id: 'reporting',
    short: '4. Reporting',
    title: 'Real-Time Operational Visibility',
    desc: 'Leadership sees bottlenecks, turnaround times, and revenue metrics in real time without waiting for Friday afternoon spreadsheet exports.',
    tags: ['PostgreSQL Views', 'CSV / PDF Export', 'Live Metrics'],
  },
];

const painPoints = [
  {
    title: 'Spreadsheet and email workarounds',
    desc: 'Critical approvals, client records, and inventory live across disconnected tabs and chat threads, creating errors as volume grows.',
  },
  {
    title: 'Off-the-shelf tools that force compromises',
    desc: 'Generic SaaS subscriptions charge per seat while forcing your staff to adapt their daily process to rigid templates.',
  },
  {
    title: 'Manual re-entry between systems',
    desc: 'Teams copy the same customer or order data across booking tools, CRMs, and accounting software every day.',
  },
];

const capabilities = [
  {
    id: 'portals',
    label: 'Operations Portals',
    tag: 'Internal Systems',
    iconImg: '/icons/icon-code-editor.png',
    title: 'Custom Operations & Admin Portals',
    desc: 'Centralize multi-team workflows, approvals, records, and role-based permissions in a single fast web application built around your business rules.',
    deliverables: [
      'Role-based access control (RBAC)',
      'Custom queues & status pipelines',
      'Audit logs & activity history',
      'Document uploads & PDF generation',
    ],
  },
  {
    id: 'booking',
    label: 'Client & Booking Platforms',
    tag: 'Customer-Facing',
    iconImg: '/icons/icon-global-web.png',
    title: 'Booking, Intake & Client Portals',
    desc: 'Give customers a branded self-service experience for scheduling, onboarding, status tracking, and payments—connected directly to your back office.',
    deliverables: [
      'Self-service client dashboards',
      'Scheduling & reminder workflows',
      'Secure authentication & profiles',
      'Mobile-responsive Next.js UI',
    ],
  },
  {
    id: 'crm',
    label: 'Custom CRMs & ERP Modules',
    tag: 'Data Architecture',
    iconImg: '/icons/icon-database.png',
    title: 'Tailored CRMs & Business Databases',
    desc: 'Replace bloated spreadsheets with relational PostgreSQL schemas, fast search, custom reporting, and zero per-seat licensing lock-in.',
    deliverables: [
      'Relational PostgreSQL / Drizzle schema',
      'Advanced filtering & CSV/Excel export',
      'Automated follow-up & task triggers',
      '100% source code & data ownership',
    ],
  },
  {
    id: 'integrations',
    label: 'API & Legacy Integrations',
    tag: 'Connected Stack',
    iconImg: '/icons/icon-api-plug.png',
    title: 'Third-Party APIs & System Sync',
    desc: 'Connect payment gateways, accounting tools, WhatsApp/email providers, and legacy databases into one reliable source of truth.',
    deliverables: [
      'Stripe & local payment gateways',
      'Webhook & REST/GraphQL pipelines',
      'Legacy data migration & cleanup',
      'Automated error monitoring & retries',
    ],
  },
];

const realProjects = [
  {
    slug: 'aesthetics-clinic-platform',
    category: 'Healthcare Operations Platform',
    title: 'The Aesthetics Place — Full-Stack Clinic Platform',
    summary:
      'Custom appointment booking, patient records, treatment tracking, and staff management portal built to replace fragmented manual scheduling.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Role-Based Portal'],
    image: '/images/aesthetics-clinic.png',
    href: '/projects/aesthetics-clinic-platform',
  },
  {
    slug: 'campusaxis-university-portal',
    category: 'High-Traffic Student Portal',
    title: 'CampusAxis — Student & Academic Platform',
    summary:
      'Full-stack university portal serving thousands of students with GPA calculators, past-paper repositories, faculty directories, and admin moderation.',
    stack: ['Next.js', 'React', 'Relational DB', 'Admin Moderation'],
    image: '/images/campusaxis.png',
    href: '/projects/campusaxis-university-portal',
  },
  {
    slug: 'wajdan-growth-system-website',
    category: 'Conversion & Booking System',
    title: 'Wajdan Digital Alchemy — Growth System Platform',
    summary:
      'Conversion-focused web platform with structured offer architecture, interactive audit booking flows, and Core Web Vitals optimization.',
    stack: ['Next.js', 'React', 'Booking Flow', 'Technical SEO'],
    image: '/images/wajdan.png',
    href: '/projects/wajdan-growth-system-website',
  },
];

const deliverySteps = [
  {
    num: '01',
    title: 'Workflow Mapping & Architecture',
    desc: 'We map your exact operational bottlenecks, user roles, and data model before writing production code.',
  },
  {
    num: '02',
    title: 'Weekly Working Builds',
    desc: 'You review real deployed progress every week on staging—no months-long black-box agency delays.',
  },
  {
    num: '03',
    title: 'Launch & Full Ownership',
    desc: 'Production deployment, team onboarding, documentation, and 100% source code and repository transfer.',
  },
];

const faqs = [
  {
    q: 'Can you migrate or modernize our legacy app or spreadsheets?',
    a: 'Yes. We audit your existing data, design a clean relational database schema, migrate historical records safely, and ship the new platform without disrupting daily operations.',
  },
  {
    q: 'Do we own 100% of the source code and intellectual property?',
    a: 'Yes. Every custom software engagement includes full source code, Git repository, and IP ownership transferred directly to your organization with zero vendor lock-in.',
  },
  {
    q: 'What does a typical timeline look like?',
    a: 'Starter platforms ship in 2–3 weeks, full multi-role business platforms in 4–8 weeks, and complex enterprise systems in 6–10 weeks—with weekly staging builds throughout.',
  },
  {
    q: 'Do you provide post-launch support and maintenance?',
    a: 'Yes. Every build includes a post-launch engineering warranty, documentation, and optional ongoing maintenance or feature-iteration retainers.',
  },
];

export default function CustomWebDevelopmentPage() {
  const { theme } = useTheme();
  const [openCalendly, calendlyModalElement] = useCalendlyModal();
  const [activeWf, setActiveWf] = useState(0);
  const [activeCap, setActiveCap] = useState(0);
  const [activeProject, setActiveProject] = useState(0);

  const { linkedinUrl, instagramUrl, githubUrl } = SITE_SOCIAL;
  const copyrightText = getCopyrightText();
  const themeClass = theme === 'dark' ? edStyles.dark : edStyles.light;

  const currentWf = workflowStages[activeWf];
  const currentCap = capabilities[activeCap];
  const currentProject = realProjects[activeProject];

  return (
    <div className={`${edStyles.pageRoot} ${themeClass}`}>
      <div
        className="desktop-navbar-wrapper"
        style={{ width: '100%', position: 'sticky', top: 0, zIndex: 2100 }}
      >
        <NewNavBar />
      </div>
      <div
        className="mobile-navbar-wrapper"
        style={{ width: '100%', position: 'sticky', top: 0, zIndex: 2000 }}
      >
        <NavBarMobile />
      </div>
      <GmIcon />

      <main id="main-content" aria-label="Custom Software Development">
        {/* 1. Editorial Hero + Interactive Connected Workflow Demo */}
        <section
          className={`${edStyles.heroBand} ${edStyles.heroTexture}`}
          aria-labelledby="custom-sw-hero-title"
        >
          <div className={edStyles.inner}>
            <div className={edStyles.breadcrumbRow}>
              <Breadcrumbs theme={theme as 'light' | 'dark'} />
            </div>

            <div className={edStyles.heroGrid}>
              <div>
                <span className={edStyles.kicker}>CUSTOM SOFTWARE DEVELOPMENT</span>
                <h1 id="custom-sw-hero-title" className={edStyles.heroH1}>
                  Your software should{' '}
                  <span className={edStyles.heroHighlight}>fit your business,</span> not force it to
                  adjust.
                </h1>
                <p className={edStyles.heroLead}>
                  We build custom portals, internal operations platforms, CRMs, and booking systems
                  around your real workflows—with Next.js, TypeScript, and PostgreSQL.
                </p>
                <div className={edStyles.actionRow}>
                  <button type="button" onClick={openCalendly} className={edStyles.primaryBtn}>
                    {serviceCopy.primaryCta} <span aria-hidden="true">→</span>
                  </button>
                  <a href="#capabilities-explorer" className={edStyles.secondaryBtn}>
                    Explore Capabilities <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              {/* Service-specific visual: Interactive Connected Business Workflow */}
              <div
                className={wfStyles.workflowWidget}
                aria-label="Interactive connected business workflow demonstration"
              >
                <div className={wfStyles.workflowHeader}>
                  <span className={wfStyles.workflowTitle}>Connected Business Workflow</span>
                  <span className={wfStyles.workflowBadge}>Interactive Demo</span>
                </div>

                <div className={wfStyles.workflowSteps} role="tablist" aria-label="Workflow stages">
                  {workflowStages.map((stage, idx) => {
                    const isActive = activeWf === idx;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveWf(idx)}
                        className={`${wfStyles.workflowStepBtn} ${
                          isActive ? wfStyles.workflowStepActive : ''
                        }`}
                      >
                        {stage.short}
                      </button>
                    );
                  })}
                </div>

                <div className={wfStyles.workflowDetail} role="tabpanel">
                  <h2 className={wfStyles.workflowDetailTitle}>{currentWf.title}</h2>
                  <p className={wfStyles.workflowDetailDesc}>{currentWf.desc}</p>
                  <div className={wfStyles.workflowMetaRow}>
                    {currentWf.tags.map((tag) => (
                      <span key={tag} className={wfStyles.workflowMetaPill}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Recognizable Customer Problem (Asymmetric Editorial Band) */}
        <section className={edStyles.bandContrast} aria-labelledby="problem-heading">
          <div className={edStyles.inner}>
            <div className={edStyles.splitAsymmetric}>
              <div>
                <span className={edStyles.kicker}>THE OPERATIONAL BOTTLENECK</span>
                <h2 id="problem-heading" className={edStyles.sectionH2}>
                  Why off-the-shelf tools break down as you scale.
                </h2>
                <p className={edStyles.sectionLead}>
                  Most growing teams outgrow spreadsheets and generic SaaS tools long before they
                  realize how many hours are lost to manual workarounds.
                </p>
                <div style={{ marginTop: 28, maxWidth: 260 }} aria-hidden="true">
                  <LottiePlayer
                    src="/lottie/web-coding.json"
                    loop
                    style={{ width: '100%', height: 190 }}
                    ariaLabel="Custom web development workflow animation"
                  />
                </div>
              </div>

              <div className={edStyles.narrativeList}>
                {painPoints.map((pt) => (
                  <div key={pt.title} className={edStyles.narrativeRow}>
                    <h3 className={edStyles.narrativeTitle}>{pt.title}</h3>
                    <p className={edStyles.narrativeDesc}>{pt.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interactive Capability Explorer */}
        <section
          id="capabilities-explorer"
          className={edStyles.bandOpen}
          aria-labelledby="explorer-heading"
        >
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>CAPABILITIES</span>
              <h2 id="explorer-heading" className={edStyles.sectionH2}>
                Built around your daily operations.
              </h2>
              <p className={edStyles.sectionLead}>
                Select a system layer to inspect what we design, build, and hand over.
              </p>
            </div>

            <div className={edStyles.explorerGrid}>
              <div className={edStyles.tabList} role="tablist" aria-label="Platform capabilities">
                {capabilities.map((cap, idx) => {
                  const isActive = activeCap === idx;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCap(idx)}
                      className={`${edStyles.tabBtn} ${isActive ? edStyles.tabBtnActive : ''}`}
                    >
                      <span>{cap.label}</span>
                      <FaChevronRight size={13} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              <div className={edStyles.explorerStage} role="tabpanel">
                <div className={edStyles.stageHeaderRow}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentCap.iconImg}
                    alt=""
                    className={edStyles.stagePngIcon}
                    aria-hidden="true"
                  />
                  <div>
                    <span className={edStyles.stageTag}>{currentCap.tag}</span>
                    <h3 className={edStyles.stageTitle} style={{ marginBottom: 0 }}>
                      {currentCap.title}
                    </h3>
                  </div>
                </div>
                <p className={edStyles.stageDesc}>{currentCap.desc}</p>
                <ul className={edStyles.checkList}>
                  {currentCap.deliverables.map((item) => (
                    <li key={item}>
                      <span className={edStyles.listMarker} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <TechLogoStrip
              techs={['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Docker']}
            />
          </div>
        </section>

        {/* 4. Real Megicode Project Showcase */}
        <section className={edStyles.bandContrast} aria-labelledby="projects-showcase-heading">
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>SHIPPED PLATFORMS</span>
              <h2 id="projects-showcase-heading" className={edStyles.sectionH2}>
                Real systems we have designed and delivered.
              </h2>
            </div>

            <div className={edStyles.showcaseStage}>
              <div>
                <span className={edStyles.stageTag}>{currentProject.category}</span>
                <h3 className={edStyles.stageTitle}>{currentProject.title}</h3>
                <p className={edStyles.stageDesc}>{currentProject.summary}</p>
                <div className={wfStyles.workflowMetaRow} style={{ marginBottom: 24 }}>
                  {currentProject.stack.map((tech) => (
                    <span key={tech} className={wfStyles.workflowMetaPill}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={edStyles.actionRow}>
                  <Link href={currentProject.href} className={edStyles.secondaryBtn}>
                    Read Case Study <span aria-hidden="true">→</span>
                  </Link>
                </div>

                <div className={edStyles.carouselControls}>
                  <button
                    type="button"
                    aria-label="Previous shipped project"
                    className={edStyles.carouselBtn}
                    onClick={() =>
                      setActiveProject(
                        (prev) => (prev - 1 + realProjects.length) % realProjects.length
                      )
                    }
                  >
                    <FaArrowLeft size={14} aria-hidden="true" />
                  </button>
                  <span style={{ fontSize: '0.88rem', color: 'var(--ed-text-muted)' }}>
                    {activeProject + 1} / {realProjects.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next shipped project"
                    className={edStyles.carouselBtn}
                    onClick={() => setActiveProject((prev) => (prev + 1) % realProjects.length)}
                  >
                    <FaArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className={edStyles.showcaseMediaWrap}>
                <Image
                  src={currentProject.image}
                  alt={currentProject.title}
                  width={900}
                  height={560}
                  unoptimized
                  priority
                  className={edStyles.showcaseImg}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Concise Delivery Process & Engagement Options */}
        <section className={edStyles.bandOpen} aria-labelledby="delivery-engagement-heading">
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>HOW WE DELIVER</span>
              <h2 id="delivery-engagement-heading" className={edStyles.sectionH2}>
                Transparent scope, weekly builds, full code ownership.
              </h2>
            </div>

            <div className={edStyles.processRail} style={{ marginBottom: 64 }}>
              {deliverySteps.map((step) => (
                <div key={step.num} className={edStyles.processItem}>
                  <span className={edStyles.processNum}>STEP {step.num}</span>
                  <h3 className={edStyles.processTitle}>{step.title}</h3>
                  <p className={edStyles.processDesc}>{step.desc}</p>
                </div>
              ))}
            </div>

            <div className={edStyles.pricingGrid}>
              {serviceCopy.pricingTiers.map((tier) => (
                <article
                  key={tier.name}
                  className={`${edStyles.pricingCol} ${
                    tier.isPopular ? edStyles.pricingColFeatured : ''
                  }`}
                >
                  <div>
                    <div className={edStyles.pricingTopRow}>
                      <span className={edStyles.stageTag}>{tier.timeline}</span>
                      {tier.isPopular && <span className={edStyles.pricingBadge}>Most Common</span>}
                    </div>
                    <h3 className={edStyles.pricingTitle}>{tier.name}</h3>
                    <div className={edStyles.pricingAmount}>{tier.price}</div>
                    <p className={edStyles.pricingDesc}>{tier.description}</p>

                    <ul className={edStyles.pricingList}>
                      {tier.deliverables.slice(0, 5).map((deliv) => (
                        <li key={deliv}>
                          <span className={edStyles.listMarker} aria-hidden="true" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={openCalendly}
                    className={tier.isPopular ? edStyles.primaryBtn : edStyles.secondaryBtn}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    {tier.ctaText || 'Discuss Scope'} →
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Divider-Only FAQs */}
        <EditorialFaqAccordion
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          heading="Practical answers before we scope."
          faqs={faqs}
        />

        {/* 7. Final Conversion Band */}
        <section className={edStyles.ctaBand} aria-labelledby="custom-sw-cta-heading">
          <div className={edStyles.inner}>
            <div className={edStyles.ctaSplit}>
              <div style={{ maxWidth: 640 }}>
                <span className={edStyles.kicker}>START YOUR BUILD</span>
                <h2 id="custom-sw-cta-heading" className={edStyles.sectionH2}>
                  Ready to replace manual workarounds with software that fits?
                </h2>
                <p className={edStyles.sectionLead}>
                  Book a 30-minute architecture call or send your requirements for a fixed-scope
                  milestone proposal.
                </p>
                <a href="mailto:contact@megicode.com" className={edStyles.directEmail}>
                  <FaEnvelope size={15} aria-hidden="true" />
                  <span>contact@megicode.com</span>
                </a>
              </div>

              <div className={edStyles.actionRow}>
                <button type="button" onClick={openCalendly} className={edStyles.primaryBtn}>
                  Book Free Consultation →
                </button>
                <Link
                  href="/contact?service=custom-web-development"
                  className={edStyles.secondaryBtn}
                >
                  Send Requirements →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        linkedinUrl={linkedinUrl}
        instagramUrl={instagramUrl}
        githubUrl={githubUrl}
        copyrightText={copyrightText}
      />
      {calendlyModalElement}
    </div>
  );
}
