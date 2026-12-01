'use client';

import React, { useState } from 'react';
import { FaChevronRight, FaEnvelope } from 'react-icons/fa';

import dynamic from 'next/dynamic';
import Link from 'next/link';

import { SITE_SOCIAL, getCopyrightText } from '@/lib/constants';

import { useTheme } from '@/context/ThemeContext';

import Footer from '@/components/Footer/Footer';
import GmIcon from '@/components/Icon/sbicon';
import NewNavBar from '@/components/NavBar_Desktop_Company/NewNavBar';
import NavBarMobile from '@/components/NavBar_Mobile/NavBar-mobile';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';

import wfStyles from '../custom-web-development/custom-web-editorial.module.css';
import { EditorialFaqAccordion } from '../editorial/EditorialPrimitives';
import edStyles from '../editorial/serviceEditorial.module.css';

const LottiePlayer = dynamic(() => import('@/components/LottiePlayer/LottiePlayer'), {
  ssr: false,
});

const modalities = [
  {
    id: 'egocentric-physical-ai',
    label: 'Egocentric & Physical AI',
    tag: 'Robotics & Embodied AI',
    iconImg: '/service-icons/ai-automation.png',
    title: 'Egocentric & Physical AI Data',
    desc: 'First-person recordings of real-world activities for robotics, embodied AI and human activity understanding.',
    items: [
      'Residential & household activities',
      'Commercial & industrial environments',
      'Hand-object interaction recordings',
      'Task demonstrations',
      'Monocular & project-approved stereo capture',
    ],
  },
  {
    id: 'data-annotation',
    label: 'Data Annotation & Labeling',
    tag: 'Vision, NLP & Multimodal',
    iconImg: '/icons/icon-analytics-dashboard.png',
    title: 'Data Annotation & Labeling',
    desc: 'Structured human annotation for computer vision, natural language processing and multimodal AI.',
    items: [
      'Image & video annotation',
      'Bounding boxes & segmentation',
      'Text classification & categorization',
      'Entity recognition',
      'Data validation & quality review',
    ],
  },
  {
    id: 'llm-evaluation',
    label: 'LLM Training & Evaluation',
    tag: 'RLHF & Model Eval',
    iconImg: '/service-icons/ai-saas-mvp.png',
    title: 'LLM Training & Evaluation',
    desc: 'Human feedback and structured evaluation to assess the accuracy, relevance and reliability of AI-generated responses.',
    items: [
      'Response ranking & preference evaluation',
      'Prompt & question generation',
      'Factuality & reasoning assessment',
      'Human feedback for model training',
      'Multilingual & instruction-following evaluation',
    ],
  },
  {
    id: 'speech-language-data',
    label: 'Speech & Language Data',
    tag: 'ASR & Localization',
    iconImg: '/icons/icon-support-agent.png',
    title: 'Speech & Language Data',
    desc: 'Language-specific datasets for speech recognition, conversational AI, translation and localization.',
    items: [
      'Scripted & spontaneous speech collection',
      'Conversational audio recordings',
      'Transcription & audio validation',
      'Accent & dialect-specific collection',
      'Urdu, Punjabi & English datasets',
    ],
  },
  {
    id: 'multimodal-collection',
    label: 'Multimodal Data Collection',
    tag: 'Consented Collection',
    iconImg: '/icons/icon-database.png',
    title: 'Multimodal Data Collection',
    desc: 'Project-specific collection of consented data across devices, environments and participant groups.',
    items: [
      'Image & photography datasets',
      'Video & human activity recordings',
      'Document & OCR data',
      'Device interaction datasets',
      'Scenario-based data collection',
    ],
  },
  {
    id: 'technical-ai-evaluation',
    label: 'Technical & Agent Evaluation',
    tag: 'Code & Computer-Use',
    iconImg: '/icons/icon-code-editor.png',
    title: 'Technical & AI Agent Evaluation',
    desc: 'Engineering-focused evaluation for coding models, autonomous agents and computer-use systems.',
    items: [
      'Code generation & correctness evaluation',
      'Software engineering tasks',
      'Function calling & tool-use evaluation',
      'Browser & computer-use demonstrations',
      'Technical reasoning & STEM tasks',
    ],
  },
];

const overviewPoints = [
  {
    title: 'Pakistan-based regional data operations',
    desc: 'Coordinated from Lahore, Punjab with remote delivery for international AI labs, robotics teams, and data partners.',
  },
  {
    title: 'Multilingual & engineering-led recruitment',
    desc: 'We combine software engineering expertise with Urdu, Punjabi, and English contributor recruitment, calibration, and structured review.',
  },
  {
    title: 'Pilot-first quality control',
    desc: 'From small pilot datasets to recurring data operations, we validate acceptance criteria on a sample batch before scaling production.',
  },
];

const clientCategories = [
  {
    title: 'AI Labs & Model Developers',
    desc: 'Training data, human feedback and model evaluation.',
  },
  {
    title: 'Robotics & Physical AI Companies',
    desc: 'Real-world demonstrations and egocentric datasets.',
  },
  {
    title: 'AI Data Service Providers',
    desc: 'Regional subcontracting and project delivery.',
  },
  {
    title: 'Research & Academic Teams',
    desc: 'Structured, project-specific research datasets.',
  },
  {
    title: 'Enterprise AI Teams',
    desc: 'Domain-specific evaluation and data preparation.',
  },
  {
    title: 'Language Service Providers',
    desc: 'Multilingual collection, transcription and validation.',
  },
];

const environments = [
  { title: 'Residential', desc: 'Cooking, cleaning, laundry and household activities.' },
  { title: 'Food & Hospitality', desc: 'Food preparation, packaging and kitchen workflows.' },
  { title: 'Retail & Logistics', desc: 'Sorting, stocking, picking and packing.' },
  { title: 'Manufacturing', desc: 'Assembly, textile work and material handling.' },
  { title: 'Repair & Maintenance', desc: 'Tools, equipment, electronics and mechanical tasks.' },
  { title: 'Digital Environments', desc: 'Software interactions and computer-based workflows.' },
];

const deliverySteps = [
  {
    num: '01',
    title: 'Project Scoping',
    desc: 'Define data requirements, volume, demographics, formats, quality criteria and commercial terms.',
  },
  {
    num: '02',
    title: 'Recruitment & Setup',
    desc: 'Identify suitable contributors, environments and approved recording equipment.',
  },
  {
    num: '03',
    title: 'Training & Calibration',
    desc: 'Prepare project guidelines, train contributors and align reviewers with acceptance criteria.',
  },
  {
    num: '04',
    title: 'Pilot Delivery',
    desc: 'Submit a controlled sample batch for client review before production.',
  },
  {
    num: '05',
    title: 'Production & Quality Control',
    desc: 'Collect, annotate, evaluate and review data against the agreed specifications.',
  },
  {
    num: '06',
    title: 'Delivery & Feedback',
    desc: 'Submit approved deliverables, resolve review feedback and plan subsequent batches.',
  },
];

const governancePillars = [
  {
    title: 'Clear Acceptance Criteria',
    desc: 'Project-specific guidelines, validation rules and review requirements agreed before production.',
  },
  {
    title: 'Contributor Qualification',
    desc: 'Language, technical, demographic and equipment requirements verified against the project scope.',
  },
  {
    title: 'Human Quality Review',
    desc: 'Structured checks, reviewer feedback and corrective workflows to improve consistency.',
  },
  {
    title: 'Consent & Data Rights',
    desc: 'Participant consent, recording permissions and data usage rights established before collection.',
  },
  {
    title: 'Confidentiality & Data Protection',
    desc: 'Project-specific confidentiality agreements, access controls, secure transfer and data retention requirements.',
  },
  {
    title: 'Traceable Delivery',
    desc: 'Batch identifiers, metadata, review status and quality reporting aligned with client requirements.',
  },
];

const engagementModels = [
  {
    tag: 'VALIDATE',
    title: 'Pilot Project',
    desc: 'Test collection feasibility, contributor suitability and data quality before scaling.',
    bullets: [
      'Defined sample size',
      'Agreed acceptance criteria',
      'Quality and feasibility review',
      'Project-specific quotation',
    ],
    ctaLabel: 'Discuss a Pilot',
    href: '/contact?service=ai-data-services&engagement=pilot',
    featured: false,
  },
  {
    tag: 'DELIVER',
    title: 'Managed Data Project',
    desc: 'Project-specific recruitment, collection, annotation, review and dataset delivery.',
    bullets: [
      'Defined scope and data volume',
      'Contributor coordination',
      'Batch-based quality control',
      'Milestone or unit-based pricing',
    ],
    ctaLabel: 'Request a Quote',
    href: '/contact?service=ai-data-services&engagement=project',
    featured: true,
  },
  {
    tag: 'PARTNER',
    title: 'Vendor & Workforce Partnership',
    desc: 'Regional delivery support for AI data providers requiring recurring or project-specific capacity.',
    bullets: [
      'Authorized subcontracting',
      'Project-specific workforce recruitment',
      'Confidential delivery arrangements',
      'Negotiated commercial terms',
    ],
    ctaLabel: 'Discuss a Partnership',
    href: '/contact?service=ai-data-services&engagement=partnership',
    featured: false,
  },
];

const faqs = [
  {
    q: 'What AI data services does Megicode provide?',
    a: 'Project-specific data collection, annotation, speech data, egocentric video, LLM evaluation and technical AI agent evaluation.',
  },
  {
    q: 'Do you work with AI data companies as a subcontractor?',
    a: 'Yes. We partner with international AI data service providers and platforms as a regional delivery and workforce coordination partner in Pakistan under confidential subcontracting and NDA terms.',
  },
  {
    q: 'Which countries and languages do you cover?',
    a: 'Our primary operating region is Pakistan, coordinated from Lahore, Punjab, with remote delivery for international clients. We cover Urdu, Punjabi and English natively, and additional regional languages or demographics can be evaluated against project-specific recruitment requirements.',
  },
  {
    q: 'Can you collect egocentric video for robotics training?',
    a: 'Yes. We coordinate project-specific first-person recordings across residential, food & hospitality, retail & logistics, manufacturing and repair environments, subject to site approval, participant consent and approved monocular or stereo capture equipment.',
  },
  {
    q: 'Can you provide contributors with specific qualifications?',
    a: 'Yes. Contributor recruitment is scoped per project against your language, technical, STEM, domain, demographic and equipment requirements, with qualification checks prior to onboarding.',
  },
  {
    q: 'How do you ensure data quality?',
    a: 'We agree on clear acceptance criteria before production, calibrate contributors and reviewers against project guidelines, run a controlled pilot batch first, and enforce structured human quality review with traceable batch metadata.',
  },
  {
    q: 'Can we start with a paid pilot?',
    a: 'Yes. We recommend a pilot-first approach with a defined sample size and agreed acceptance criteria so you can validate collection feasibility, contributor suitability and data quality before scaling.',
  },
  {
    q: 'How much data can Megicode deliver?',
    a: 'Delivery capacity depends on modality, contributor qualifications, recording environment and acceptance criteria. We scope target volumes and batch schedules during project intake and validate throughput in the pilot phase.',
  },
  {
    q: 'Who owns the collected data?',
    a: 'Collected and annotated deliverables are governed by your project agreement, with participant consent, recording permissions and data usage rights established prior to collection.',
  },
  {
    q: 'Can you work under an NDA?',
    a: 'Yes. Confidentiality agreements, access controls, secure transfer protocols and data retention requirements are established on a per-project basis.',
  },
  {
    q: 'Can you use our annotation or collection platform?',
    a: 'Yes. Our contributors and reviewers can work directly inside client-provided annotation, evaluation or collection platforms, or follow custom workflow and file-delivery specifications.',
  },
  {
    q: 'How is pricing calculated?',
    a: 'Pricing is quoted per accepted data hour, recording, annotation, evaluation task, dataset or contracted capacity, depending on volume, modality, contributor qualifications and operational requirements.',
  },
];

export default function AiDataServicesPage() {
  const { theme } = useTheme();
  const [activeModality, setActiveModality] = useState(0);
  const { linkedinUrl, instagramUrl, githubUrl } = SITE_SOCIAL;
  const copyrightText = getCopyrightText();

  const themeClass = theme === 'dark' ? edStyles.dark : edStyles.light;
  const currentMod = modalities[activeModality];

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

      <main id="main-content" aria-label="AI Data Services">
        {/* 1. Editorial Hero + Regional & Modality Scope Panel */}
        <section
          className={`${edStyles.heroBand} ${edStyles.heroTexture}`}
          aria-labelledby="ai-data-hero-title"
        >
          <div className={edStyles.inner}>
            <div className={edStyles.breadcrumbRow}>
              <Breadcrumbs theme={theme as 'light' | 'dark'} />
            </div>

            <div className={edStyles.heroGrid}>
              <div>
                <span className={edStyles.kicker}>AI DATA SERVICES</span>
                <h1 id="ai-data-hero-title" className={edStyles.heroH1}>
                  Human data for <span className={edStyles.heroHighlight}>better AI.</span>
                </h1>
                <p className={edStyles.heroLead}>
                  Data collection, annotation and model evaluation for AI labs, robotics companies
                  and data partners. Pakistan-based, with project-specific workforce recruitment and
                  managed delivery.
                </p>
                <div className={edStyles.actionRow}>
                  <Link href="/contact?service=ai-data-services" className={edStyles.primaryBtn}>
                    Discuss a Data Project <span aria-hidden="true">→</span>
                  </Link>
                  <a href="#modality-explorer" className={edStyles.secondaryBtn}>
                    Explore Capabilities <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              {/* Service-specific visual: Operations & Modality Scope Snapshot */}
              <div
                className={wfStyles.workflowWidget}
                aria-label="Regional AI data operations summary"
              >
                <div className={wfStyles.workflowHeader}>
                  <span className={wfStyles.workflowTitle}>Regional Operations Scope</span>
                  <span className={wfStyles.workflowBadge}>Pakistan · Lahore Hub</span>
                </div>

                <div className={edStyles.narrativeList}>
                  <div className={edStyles.narrativeRow} style={{ padding: '12px 0' }}>
                    <div className={wfStyles.workflowDetailTitle}>Languages Covered</div>
                    <p className={wfStyles.workflowDetailDesc} style={{ margin: 0 }}>
                      Urdu (اردو), Punjabi (پنجابی) &amp; English — native &amp; STEM contributors
                    </p>
                  </div>
                  <div className={edStyles.narrativeRow} style={{ padding: '12px 0' }}>
                    <div className={wfStyles.workflowDetailTitle}>Modalities</div>
                    <div className={wfStyles.workflowMetaRow} style={{ marginTop: 8 }}>
                      {[
                        'Egocentric Video',
                        'Annotation',
                        'RLHF & Eval',
                        'Speech / ASR',
                        'Code & Agents',
                      ].map((m) => (
                        <span key={m} className={wfStyles.workflowMetaPill}>
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className={edStyles.narrativeRow} style={{ padding: '12px 0 0' }}>
                    <div className={wfStyles.workflowDetailTitle}>Delivery Model</div>
                    <p className={wfStyles.workflowDetailDesc} style={{ margin: 0 }}>
                      Pilot-first validation, defined acceptance criteria, NDA &amp; traceable
                      batches
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Regional Partner Narrative (Asymmetric Editorial Band) */}
        <section className={edStyles.bandContrast} aria-labelledby="overview-title">
          <div className={edStyles.inner}>
            <div className={edStyles.splitAsymmetric}>
              <div>
                <span className={edStyles.kicker}>OVERVIEW</span>
                <h2 id="overview-title" className={edStyles.sectionH2}>
                  Your regional partner for AI training data.
                </h2>
                <p className={edStyles.sectionLead}>
                  Megicode supports AI companies, research teams and data service providers with
                  project-specific data collection, annotation and human evaluation.
                </p>
                <div style={{ marginTop: 28, maxWidth: 260 }} aria-hidden="true">
                  <LottiePlayer
                    src="/lottie/07_data_analytics_growth.json"
                    loop
                    style={{ width: '100%', height: 190 }}
                    ariaLabel="Structured AI data workflow animation"
                  />
                </div>
              </div>

              <div className={edStyles.narrativeList}>
                {overviewPoints.map((pt) => (
                  <div key={pt.title} className={edStyles.narrativeRow}>
                    <h3 className={edStyles.narrativeTitle}>{pt.title}</h3>
                    <p className={edStyles.narrativeDesc}>{pt.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interactive Multimodal Data Explorer */}
        <section
          id="modality-explorer"
          className={edStyles.bandOpen}
          aria-labelledby="capabilities-title"
        >
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>OUR CAPABILITIES</span>
              <h2 id="capabilities-title" className={edStyles.sectionH2}>
                Data for every stage of AI development.
              </h2>
              <p className={edStyles.sectionLead}>
                Select a modality to inspect collection, annotation and evaluation deliverables.
              </p>
            </div>

            <div className={edStyles.explorerGrid}>
              <div className={edStyles.tabList} role="tablist" aria-label="AI data modalities">
                {modalities.map((mod, idx) => {
                  const isActive = activeModality === idx;
                  return (
                    <button
                      key={mod.id}
                      id={mod.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveModality(idx)}
                      className={`${edStyles.tabBtn} ${isActive ? edStyles.tabBtnActive : ''}`}
                    >
                      <span>{mod.label}</span>
                      <FaChevronRight size={13} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              <div className={edStyles.explorerStage} role="tabpanel">
                <div className={edStyles.stageHeaderRow}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentMod.iconImg}
                    alt=""
                    className={edStyles.stagePngIcon}
                    aria-hidden="true"
                  />
                  <div>
                    <span className={edStyles.stageTag}>{currentMod.tag}</span>
                    <h3 className={edStyles.stageTitle} style={{ marginBottom: 0 }}>
                      {currentMod.title}
                    </h3>
                  </div>
                </div>
                <p className={edStyles.stageDesc}>{currentMod.desc}</p>
                <ul className={edStyles.checkList}>
                  {currentMod.items.map((item) => (
                    <li key={item}>
                      <span className={edStyles.listMarker} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Who We Serve & Collection Environments (Asymmetric Split) */}
        <section className={edStyles.bandContrast} aria-labelledby="serve-env-title">
          <div className={edStyles.inner}>
            <div className={edStyles.splitAsymmetric}>
              <div>
                <span className={edStyles.kicker}>WHO WE SERVE</span>
                <h2 id="serve-env-title" className={edStyles.sectionH2}>
                  Built for teams that need human data.
                </h2>
                <div className={edStyles.narrativeList} style={{ marginTop: 28 }}>
                  {clientCategories.map((c) => (
                    <div
                      key={c.title}
                      className={edStyles.narrativeRow}
                      style={{ padding: '16px 0' }}
                    >
                      <h3 className={edStyles.narrativeTitle}>{c.title}</h3>
                      <p className={edStyles.narrativeDesc}>{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className={edStyles.kicker}>REAL-WORLD COLLECTION ENVIRONMENTS</span>
                <h2 className={edStyles.sectionH2}>Real environments. Real human activities.</h2>
                <p className={edStyles.sectionLead} style={{ marginBottom: 24 }}>
                  Collection environments arranged according to project specifications, site
                  approval and participant consent.
                </p>

                <div className={edStyles.narrativeList}>
                  {environments.map((env) => (
                    <div
                      key={env.title}
                      className={edStyles.narrativeRow}
                      style={{ padding: '14px 0' }}
                    >
                      <h3 className={edStyles.narrativeTitle}>{env.title}</h3>
                      <p className={edStyles.narrativeDesc}>{env.desc}</p>
                    </div>
                  ))}
                </div>

                <p
                  style={{
                    marginTop: 20,
                    fontSize: '0.88rem',
                    lineHeight: 1.6,
                    color: 'var(--ed-text-muted)',
                  }}
                >
                  Collection locations, recording equipment and activity categories are subject to
                  project approval and availability. Additional languages, dialects, demographics
                  and locations can be evaluated against project-specific recruitment requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Delivery Process & Quality Governance */}
        <section className={edStyles.bandOpen} aria-labelledby="process-governance-title">
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>HOW WE DELIVER</span>
              <h2 id="process-governance-title" className={edStyles.sectionH2}>
                From project requirements to accepted data.
              </h2>
            </div>

            <div className={edStyles.processRail} style={{ marginBottom: 72 }}>
              {deliverySteps.map((step) => (
                <div key={step.num} className={edStyles.processItem}>
                  <span className={edStyles.processNum}>STEP {step.num}</span>
                  <h3 className={edStyles.processTitle}>{step.title}</h3>
                  <p className={edStyles.processDesc}>{step.desc}</p>
                </div>
              ))}
            </div>

            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>QUALITY &amp; GOVERNANCE</span>
              <h2 className={edStyles.sectionH2}>Quality at every stage.</h2>
            </div>

            <div className={edStyles.processRail}>
              {governancePillars.map((pillar, idx) => (
                <div key={pillar.title} className={edStyles.processItem}>
                  <span className={edStyles.processNum}>0{idx + 1}</span>
                  <h3 className={edStyles.processTitle}>{pillar.title}</h3>
                  <p className={edStyles.processDesc}>{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Pilot-First Engagement Models */}
        <section className={edStyles.bandContrast} aria-labelledby="engagement-title">
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>ENGAGEMENT MODELS</span>
              <h2 id="engagement-title" className={edStyles.sectionH2}>
                Work with us, your way.
              </h2>
              <p className={edStyles.sectionLead}>
                Pricing is available per accepted data hour, recording, annotation, evaluation task,
                dataset or contracted capacity, depending on project requirements.
              </p>
            </div>

            <div className={edStyles.pricingGrid}>
              {engagementModels.map((model) => (
                <article
                  key={model.title}
                  className={`${edStyles.pricingCol} ${
                    model.featured ? edStyles.pricingColFeatured : ''
                  }`}
                >
                  <div>
                    <div className={edStyles.pricingTopRow}>
                      <span className={edStyles.stageTag}>{model.tag}</span>
                      {model.featured && <span className={edStyles.pricingBadge}>Recommended</span>}
                    </div>
                    <h3 className={edStyles.pricingTitle}>{model.title}</h3>
                    <p className={edStyles.pricingDesc}>{model.desc}</p>

                    <ul className={edStyles.pricingList}>
                      {model.bullets.map((bullet) => (
                        <li key={bullet}>
                          <span className={edStyles.listMarker} aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={model.href}
                    className={model.featured ? edStyles.primaryBtn : edStyles.secondaryBtn}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    {model.ctaLabel} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Divider-Only FAQs (All 12 B2B Questions) */}
        <EditorialFaqAccordion
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          heading="Commercial & operational details."
          faqs={faqs}
        />

        {/* 8. Final Conversion Band */}
        <section className={edStyles.ctaBand} aria-labelledby="final-cta-title">
          <div className={edStyles.inner}>
            <div className={edStyles.ctaSplit}>
              <div style={{ maxWidth: 640 }}>
                <span className={edStyles.kicker}>LET&apos;S WORK TOGETHER</span>
                <h2 id="final-cta-title" className={edStyles.sectionH2}>
                  Need a reliable data partner in Pakistan?
                </h2>
                <p className={edStyles.sectionLead}>
                  Share your project requirements, target data volume and quality standards.
                  We&apos;ll assess feasibility and propose a delivery plan.
                </p>
                <a href="mailto:contact@megicode.com" className={edStyles.directEmail}>
                  <FaEnvelope size={15} aria-hidden="true" />
                  <span>contact@megicode.com</span>
                </a>
              </div>

              <div className={edStyles.actionRow}>
                <Link href="/contact?service=ai-data-services" className={edStyles.primaryBtn}>
                  Discuss a Data Project →
                </Link>
                <Link
                  href="/contact?service=ai-data-services&engagement=partnership"
                  className={edStyles.secondaryBtn}
                >
                  Become a Partner →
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
    </div>
  );
}
