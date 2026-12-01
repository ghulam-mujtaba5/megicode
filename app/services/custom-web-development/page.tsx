'use client';

import React, { useState } from 'react';
import { FaArrowLeft, FaArrowRight, FaEnvelope } from 'react-icons/fa';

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
import { ServiceHeroVisual } from '../editorial/ServiceHeroVisuals';
import edStyles from '../editorial/serviceEditorial.module.css';
import servicePageCopy from '../servicePageCopy';
import wfStyles from './custom-web-editorial.module.css';

const serviceCopy = servicePageCopy['custom-web-development'];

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
    iconImg: '/icons/icon-code-editor.png',
    title: 'Custom Operations & Admin Portals',
    desc: 'Centralize multi-team workflows, approvals, records, and role-based permissions in a single web application built around your operating rules.',
    deliverables: [
      'Role-based access (RBAC)',
      'Custom approval queues',
      'Audit logs',
      'PDF & CSV exports',
    ],
  },
  {
    iconImg: '/icons/icon-global-web.png',
    title: 'Booking, Intake & Client Portals',
    desc: 'Give customers a branded self-service experience for scheduling, onboarding, status tracking, and payments—connected to your back office.',
    deliverables: ['Client dashboards', 'Scheduling flows', 'Secure login', 'Mobile-responsive UI'],
  },
  {
    iconImg: '/icons/icon-database.png',
    title: 'Tailored CRMs & Business Databases',
    desc: 'Replace bloated spreadsheets with relational PostgreSQL schemas, fast search, and custom reporting without per-seat licensing lock-in.',
    deliverables: [
      'PostgreSQL schema',
      'Advanced filtering',
      'Automated triggers',
      'Contractual IP transfer',
    ],
  },
  {
    iconImg: '/icons/icon-api-plug.png',
    title: 'Third-Party APIs & System Sync',
    desc: 'Connect payment gateways, accounting tools, messaging providers, and legacy databases into one reliable source of truth.',
    deliverables: [
      'Stripe & payment APIs',
      'REST & webhooks',
      'Data migration',
      'Error monitoring',
    ],
  },
];

const realProjects = [
  {
    slug: 'aesthetics-clinic-platform',
    category: 'Client Platform · Healthcare Operations',
    title: 'The Aesthetics Place — Full-Stack Clinic Platform',
    summary:
      'Custom appointment booking, patient records, treatment tracking, and staff management portal built to replace fragmented manual scheduling.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Role-Based Portal'],
    image: '/images/aesthetics-clinic.png',
    href: '/projects/aesthetics-clinic-platform',
  },
  {
    slug: 'campusaxis-university-portal',
    category: 'In-House Product · Student Portal',
    title: 'CampusAxis — Student & Academic Platform',
    summary:
      'Full-stack university portal with GPA calculators, past-paper repositories, faculty directories, and admin moderation.',
    stack: ['Next.js', 'React', 'Relational DB', 'Admin Moderation'],
    image: '/images/campusaxis.png',
    href: '/projects/campusaxis-university-portal',
  },
  {
    slug: 'wajdan-growth-system-website',
    category: 'Client Website · Booking & Offer Architecture',
    title: 'Wajdan Digital Alchemy — Web Platform',
    summary:
      'Structured web platform with interactive audit booking flows and mobile-first responsive performance.',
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
    desc: 'You review real deployed progress every week on staging—no months-long black-box delays.',
  },
  {
    num: '03',
    title: 'Launch & Code Handover',
    desc: 'Production deployment, team onboarding, documentation, and source code transfer per project agreement.',
  },
];

const faqs = [
  {
    q: 'Can you migrate or modernize our legacy app or spreadsheets?',
    a: 'Yes. We audit your existing data, design a clean relational database schema, migrate historical records safely, and ship the new platform without disrupting daily operations.',
  },
  {
    q: 'Who owns the source code and intellectual property?',
    a: 'Custom application code and repository ownership transfer to your organization upon final milestone completion, subject to project agreement and standard third-party open-source licenses.',
  },
  {
    q: 'How are timelines and milestones structured?',
    a: 'Timelines depend on scope and integrations—typically 2–3 weeks for focused portals and 4–10 weeks for multi-role operational platforms, with weekly staging builds.',
  },
  {
    q: 'Do you provide post-launch support and maintenance?',
    a: 'Yes. Every build includes documentation, a post-launch stabilization window, and optional ongoing maintenance or feature-iteration support.',
  },
];

export default function CustomWebDevelopmentPage() {
  const { theme } = useTheme();
  const [openCalendly, calendlyModalElement] = useCalendlyModal();
  const [activeProject, setActiveProject] = useState(0);

  const { linkedinUrl, instagramUrl, githubUrl } = SITE_SOCIAL;
  const copyrightText = getCopyrightText();
  const themeClass = theme === 'dark' ? edStyles.dark : edStyles.light;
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
        {/* 1. Editorial Hero + Live Connected Software UI Mockup */}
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
                  Your business shouldn&apos;t have to{' '}
                  <span className={edStyles.heroHighlight}>work around its software.</span>
                </h1>
                <p className={edStyles.heroLead}>
                  We build custom portals, internal operations platforms, CRMs, and booking systems
                  around your real workflows—with Next.js, TypeScript, and PostgreSQL.
                </p>
                <div className={edStyles.actionRow}>
                  <button type="button" onClick={openCalendly} className={edStyles.primaryBtn}>
                    Discuss Your Business Requirements <span aria-hidden="true">→</span>
                  </button>
                  <a href="#capabilities-grid" className={edStyles.secondaryBtn}>
                    Explore Capabilities <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              <ServiceHeroVisual variant="custom-software" />
            </div>
          </div>
        </section>

        {/* 2. Compact Problem Narrative (Dark Editorial Contrast Band) */}
        <section className={edStyles.bandDarkEditorial} aria-labelledby="problem-heading">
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

        {/* 3. Discoverable 2x2 Capability Rows (All visible, zero hidden tabs) */}
        <section
          id="capabilities-grid"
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
                Every system layer is engineered for clarity, role security, and clean handover.
              </p>
            </div>

            <div className={edStyles.openCapGrid}>
              {capabilities.map((cap) => (
                <article key={cap.title} className={edStyles.openCapItem}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cap.iconImg}
                    alt=""
                    className={edStyles.capRowIcon}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className={edStyles.capRowTitle}>{cap.title}</h3>
                    <p className={edStyles.capRowDesc}>{cap.desc}</p>
                    <ul className={edStyles.compactBullets}>
                      {cap.deliverables.map((item) => (
                        <li key={item}>
                          <span className={edStyles.listMarker} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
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
                <div className={wfStyles.workflowMetaRow} style={{ marginBottom: 20 }}>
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

        {/* 5. Delivery Process & Commercial Engagement Options */}
        <section className={edStyles.bandOpen} aria-labelledby="delivery-engagement-heading">
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>HOW WE DELIVER</span>
              <h2 id="delivery-engagement-heading" className={edStyles.sectionH2}>
                Transparent scope, weekly builds, clean handover.
              </h2>
            </div>

            <div className={edStyles.zigZagTimeline} style={{ marginBottom: 56 }}>
              {deliverySteps.map((step, idx) => {
                const card = (
                  <div className={edStyles.zigZagCard}>
                    <span className={edStyles.processNum}>STEP {step.num}</span>
                    <h3 className={edStyles.processTitle}>{step.title}</h3>
                    <p className={edStyles.processDesc}>{step.desc}</p>
                  </div>
                );
                const empty = <div className={edStyles.zigZagEmpty} aria-hidden="true" />;
                return (
                  <div key={step.num} className={edStyles.zigZagRow}>
                    {idx % 2 === 0 ? card : empty}
                    <div className={edStyles.zigZagNode} aria-hidden="true">
                      {step.num}
                    </div>
                    {idx % 2 === 0 ? empty : card}
                  </div>
                );
              })}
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
                    <span className={edStyles.stageTag}>{tier.timeline} (Scope-dependent)</span>
                    <h3 className={edStyles.pricingTitle}>{tier.name}</h3>
                    <div className={edStyles.pricingAmount}>From {tier.price}</div>
                    <p className={edStyles.pricingDesc}>{tier.description}</p>

                    <ul className={edStyles.pricingList}>
                      {tier.deliverables.slice(0, 4).map((deliv) => (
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
                    style={{ width: '100%' }}
                  >
                    Discuss Your Business Requirements →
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
          lottieSrc="/lottie/web-coding.json"
          lottieLabel="Custom web engineering animation"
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
                  Book a 30-minute architecture call or send your requirements for a scoped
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
