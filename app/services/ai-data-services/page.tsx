'use client';

import React from 'react';
import { FaEnvelope } from 'react-icons/fa';

import Link from 'next/link';

import { SITE_SOCIAL, getCopyrightText } from '@/lib/constants';

import { useTheme } from '@/context/ThemeContext';

import Footer from '@/components/Footer/Footer';
import GmIcon from '@/components/Icon/sbicon';
import NewNavBar from '@/components/NavBar_Desktop_Company/NewNavBar';
import NavBarMobile from '@/components/NavBar_Mobile/NavBar-mobile';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';

import { EditorialFaqAccordion } from '../editorial/EditorialPrimitives';
import magicStyles from '../editorial/magicShowcase.module.css';
import edStyles from '../editorial/serviceEditorial.module.css';

const modalities = [
  {
    iconImg: '/service-icons/ai-automation.png',
    title: 'Egocentric & Physical AI Data',
    desc: 'First-person recordings of real-world activities for robotics, embodied AI and human activity understanding.',
    items: [
      'Residential & household activities',
      'Commercial & industrial environments',
      'Hand-object interaction recordings',
      'Monocular & approved stereo capture',
    ],
  },
  {
    iconImg: '/icons/icon-analytics-dashboard.png',
    title: 'Data Annotation & Labeling',
    desc: 'Structured human annotation for computer vision, natural language processing and multimodal AI.',
    items: [
      'Image & video annotation',
      'Bounding boxes & segmentation',
      'Text classification & entity recognition',
      'Data validation & quality review',
    ],
  },
  {
    iconImg: '/service-icons/ai-saas-mvp.png',
    title: 'LLM Training & Evaluation',
    desc: 'Human feedback and structured evaluation to assess the accuracy, relevance and reliability of AI responses.',
    items: [
      'Response ranking & preference eval',
      'Prompt & question generation',
      'Factuality & reasoning assessment',
      'Multilingual instruction-following',
    ],
  },
  {
    iconImg: '/icons/icon-support-agent.png',
    title: 'Speech & Language Data',
    desc: 'Language-specific datasets for speech recognition, conversational AI, translation and localization.',
    items: [
      'Scripted & spontaneous speech',
      'Conversational audio recordings',
      'Transcription & audio validation',
      'Urdu, Punjabi & English datasets',
    ],
  },
  {
    iconImg: '/icons/icon-database.png',
    title: 'Multimodal Data Collection',
    desc: 'Project-specific collection of consented data across devices, environments and participant groups.',
    items: [
      'Image & photography datasets',
      'Video & human activity recordings',
      'Document & OCR data',
      'Device interaction datasets',
    ],
  },
  {
    iconImg: '/icons/icon-code-editor.png',
    title: 'Technical & AI Agent Evaluation',
    desc: 'Engineering-focused evaluation for coding models, autonomous agents and computer-use systems.',
    items: [
      'Code generation correctness',
      'Software engineering tasks',
      'Function calling & tool-use eval',
      'Browser & computer-use demos',
    ],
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
  { title: 'AI Data Service Providers', desc: 'Regional subcontracting and project delivery.' },
  { title: 'Research & Academic Teams', desc: 'Structured, project-specific research datasets.' },
  { title: 'Enterprise AI Teams', desc: 'Domain-specific evaluation and data preparation.' },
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

const deliveryStages = [
  {
    num: '01',
    title: 'Project Scoping',
    desc: 'Define data requirements, volume, demographics, formats, acceptance criteria and commercial terms.',
  },
  {
    num: '02',
    title: 'Recruitment & Calibration',
    desc: 'Qualify contributors, approve environments/equipment and calibrate reviewers against guidelines.',
  },
  {
    num: '03',
    title: 'Pilot & Quality Control',
    desc: 'Submit a controlled sample batch for review, then run production with structured human QC.',
  },
  {
    num: '04',
    title: 'Traceable Delivery',
    desc: 'Submit approved batches with metadata and review logs, and resolve feedback for next batches.',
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
    a: 'Yes. We partner with international AI data service providers and platforms as a regional delivery and workforce coordination partner in Pakistan under NDA terms.',
  },
  {
    q: 'Which countries and languages do you cover?',
    a: 'Our primary operating region is Pakistan, coordinated from Lahore, Punjab, with remote delivery for international clients. We cover Urdu, Punjabi and English natively.',
  },
  {
    q: 'Can we start with a paid pilot before scaling?',
    a: 'Yes. We recommend a pilot-first approach with a defined sample size and agreed acceptance criteria so you can validate quality and feasibility before committing to larger volumes.',
  },
  {
    q: 'How do you handle participant consent, NDAs, and data rights?',
    a: 'Participant consent, recording permissions, confidentiality agreements, access controls, and data usage rights are established prior to collection according to your project agreement.',
  },
  {
    q: 'How is pricing calculated?',
    a: 'Pricing is quoted per accepted data hour, recording, annotation, evaluation task, dataset or contracted capacity, depending on volume, modality, and contributor qualifications.',
  },
];

export default function AiDataServicesPage() {
  const { theme } = useTheme();
  const { linkedinUrl, instagramUrl, githubUrl } = SITE_SOCIAL;
  const copyrightText = getCopyrightText();
  const themeClass = theme === 'dark' ? edStyles.dark : edStyles.light;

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
        {/* 1. Editorial Hero + Multimodal Visual Composition */}
        <section
          className={`${edStyles.heroBand} ${edStyles.heroTexture}`}
          aria-labelledby="ai-data-hero-title"
        >
          <div className={edStyles.inner}>
            <div className={edStyles.breadcrumbRow}>
              <Breadcrumbs theme={theme as 'light' | 'dark'} />
            </div>

            <div className={edStyles.centeredHero}>
              <span className={edStyles.kicker}>AI DATA SERVICES</span>
              <h1 id="ai-data-hero-title" className={edStyles.heroH1}>
                Real-world data for the{' '}
                <span className={edStyles.heroHighlight}>next generation of AI.</span>
              </h1>
              <p className={edStyles.heroLead}>
                Project-specific data collection, annotation, and model evaluation for AI labs,
                robotics companies, and data partners—coordinated from Pakistan.
              </p>
              <div className={edStyles.actionRow}>
                <Link href="/contact?service=ai-data-services" className={edStyles.primaryBtn}>
                  Discuss a Data Project <span aria-hidden="true">→</span>
                </Link>
                <a href="#ai-data-capabilities" className={edStyles.secondaryBtn}>
                  Explore Capabilities <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div
              className={edStyles.pipelineDiagram}
              aria-label="AI data collection and evaluation pipeline"
            >
              <div className={edStyles.pipelineCol}>
                <div className={edStyles.pipelineNode}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/services/speech-recording-env.jpg"
                    alt=""
                    style={{
                      width: 42,
                      height: 30,
                      borderRadius: 6,
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                  <span>Audio &amp; Regional Speech</span>
                </div>
                <div className={edStyles.pipelineNode}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/services/food-prep-env.jpg"
                    alt=""
                    style={{
                      width: 42,
                      height: 30,
                      borderRadius: 6,
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                  <span>Egocentric Vision &amp; Tasks</span>
                </div>
                <div className={edStyles.pipelineNode}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/services/warehouse-logistics-env.jpg"
                    alt=""
                    style={{
                      width: 42,
                      height: 30,
                      borderRadius: 6,
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                  <span>Field Robotics &amp; Multimodal</span>
                </div>
              </div>

              <div className={edStyles.pipelineArrow} aria-hidden="true">
                →
              </div>

              <div className={edStyles.pipelineHub}>
                <strong>Megicode Pilot-First Data Ops</strong>
                <span>Consent · Local Recruitment · Multi-Pass Human QC</span>
              </div>

              <div className={edStyles.pipelineArrow} aria-hidden="true">
                →
              </div>

              <div className={edStyles.pipelineCol}>
                <div className={edStyles.pipelineNode}>
                  <span className={edStyles.listMarker} aria-hidden="true" />
                  <span>Accepted Training Datasets</span>
                </div>
                <div className={edStyles.pipelineNode}>
                  <span className={edStyles.listMarker} aria-hidden="true" />
                  <span>Human Model Evaluation</span>
                </div>
                <div className={edStyles.pipelineNode}>
                  <span className={edStyles.listMarker} aria-hidden="true" />
                  <span>Audit-Ready Handover</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Compact Regional Coverage & Overview Strip (Below Hero) */}
        <section className={edStyles.bandContrast} aria-labelledby="regional-overview-title">
          <div className={edStyles.inner}>
            <div className={edStyles.splitAsymmetric}>
              <div>
                <span className={edStyles.kicker}>REGIONAL PARTNER · PAKISTAN</span>
                <h2 id="regional-overview-title" className={edStyles.sectionH2}>
                  Local access. Pilot-first delivery.
                </h2>
                <p className={edStyles.sectionLead}>
                  Based in Lahore, Punjab, Megicode combines software engineering expertise with
                  project-specific contributor recruitment, structured workflows, and human QC.
                </p>
              </div>

              <div className={edStyles.narrativeList}>
                <div className={edStyles.narrativeRow}>
                  <h3 className={edStyles.narrativeTitle}>
                    Pakistan Operations &amp; Remote Delivery
                  </h3>
                  <p className={edStyles.narrativeDesc}>
                    Coordinated on-ground recruitment in Pakistan with remote collaboration for
                    international AI labs and data service providers.
                  </p>
                </div>
                <div className={edStyles.narrativeRow}>
                  <h3 className={edStyles.narrativeTitle}>
                    Urdu (اردو), Punjabi (پنجابی) &amp; English
                  </h3>
                  <p className={edStyles.narrativeDesc}>
                    Native language coverage plus STEM and technical contributors; additional
                    dialects and demographics evaluated per project scope.
                  </p>
                </div>
                <div className={edStyles.narrativeRow}>
                  <h3 className={edStyles.narrativeTitle}>
                    Consent, Rights &amp; Quality Governance
                  </h3>
                  <p className={edStyles.narrativeDesc}>
                    Participant consent, recording permissions, NDAs, and clear acceptance criteria
                    established before production begins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Discoverable 6-Capability Visual Grid (All 6 visible without hidden tabs) */}
        <section
          id="ai-data-capabilities"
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
                Collection, annotation, and human evaluation across video, audio, images, text, and
                code.
              </p>
            </div>

            <div className={edStyles.capRowGrid}>
              {modalities.map((mod) => (
                <article key={mod.title} className={edStyles.capRowItem}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mod.iconImg}
                    alt=""
                    className={edStyles.capRowIcon}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className={edStyles.capRowTitle}>{mod.title}</h3>
                    <p className={edStyles.capRowDesc}>{mod.desc}</p>
                    <ul className={edStyles.compactBullets}>
                      {mod.items.map((item) => (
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
          </div>
        </section>

        {/* 4. Who We Serve & Collection Environments */}
        <section className={edStyles.bandDarkEditorial} aria-labelledby="serve-env-title">
          <div className={edStyles.inner}>
            <div className={edStyles.splitAsymmetric}>
              <div>
                <span className={edStyles.kicker}>WHO WE SERVE</span>
                <h2 id="serve-env-title" className={edStyles.sectionH2}>
                  Built for teams that need human data.
                </h2>
                <div className={edStyles.narrativeList} style={{ marginTop: 20 }}>
                  {clientCategories.map((c) => (
                    <div
                      key={c.title}
                      className={edStyles.narrativeRow}
                      style={{ padding: '12px 0' }}
                    >
                      <h3 className={edStyles.narrativeTitle}>{c.title}</h3>
                      <p className={edStyles.narrativeDesc}>{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className={edStyles.kicker}>COLLECTION ENVIRONMENTS</span>
                <h2 className={edStyles.sectionH2}>Real environments. Real activities.</h2>
                <p className={edStyles.sectionLead} style={{ marginBottom: 20 }}>
                  Arranged per project specifications, site approval, and participant consent.
                </p>

                <div className={edStyles.narrativeList}>
                  {environments.map((env) => (
                    <div
                      key={env.title}
                      className={edStyles.narrativeRow}
                      style={{ padding: '12px 0' }}
                    >
                      <h3 className={edStyles.narrativeTitle}>{env.title}</h3>
                      <p className={edStyles.narrativeDesc}>{env.desc}</p>
                    </div>
                  ))}
                </div>

                <p
                  style={{
                    marginTop: 16,
                    fontSize: '0.86rem',
                    lineHeight: 1.55,
                    color: 'var(--ed-text-muted)',
                  }}
                >
                  Collection locations, recording equipment and activity categories are subject to
                  project approval and availability.
                </p>
              </div>
            </div>

            <div style={{ marginTop: 48 }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 12,
                  marginBottom: 18,
                }}
              >
                <span className={edStyles.kicker} style={{ marginBottom: 0 }}>
                  ILLUSTRATIVE COLLECTION ENVIRONMENTS
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--ed-text-muted)' }}>
                  Stock photographs (Pexels License) illustrating target environments — not Megicode
                  proprietary datasets.
                </span>
              </div>

              <div className={magicStyles.envMediaGrid}>
                {[
                  {
                    src: '/images/services/food-prep-env.jpg',
                    title: 'Food & Hospitality Workflows',
                    desc: 'Kitchen prep, ingredient handling, and sequential manual tasks.',
                  },
                  {
                    src: '/images/services/warehouse-logistics-env.jpg',
                    title: 'Retail & Warehouse Logistics',
                    desc: 'Aisle navigation, sorting, stocking, and fulfillment workflows.',
                  },
                  {
                    src: '/images/services/manufacturing-env.jpg',
                    title: 'Manufacturing & Assembly',
                    desc: 'Textiles, equipment operation, and structured factory tasks.',
                  },
                  {
                    src: '/images/services/repair-workshop-env.jpg',
                    title: 'Repair & Tool Handling',
                    desc: 'Close-range workshop, mechanical, and tool-interaction capture.',
                  },
                  {
                    src: '/images/services/speech-recording-env.jpg',
                    title: 'Speech & Audio Collection',
                    desc: 'Studio and quiet-room multilingual voice & conversational audio.',
                  },
                ].map((media) => (
                  <figure
                    key={media.title}
                    className={magicStyles.envMediaCard}
                    style={{ margin: 0 }}
                  >
                    <div className={magicStyles.envMediaImgWrap}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={media.src}
                        alt={`${media.title} — illustrative collection environment`}
                        className={magicStyles.envMediaImg}
                      />
                    </div>
                    <figcaption className={magicStyles.envMediaBody}>
                      <h3 className={magicStyles.envMediaTitle}>{media.title}</h3>
                      <p className={magicStyles.envMediaDesc}>{media.desc}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. 4-Stage Delivery & 3-Column Engagement Models */}
        <section className={edStyles.bandOpen} aria-labelledby="delivery-engagement-title">
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>HOW WE DELIVER</span>
              <h2 id="delivery-engagement-title" className={edStyles.sectionH2}>
                From requirements to accepted data.
              </h2>
            </div>

            <div className={edStyles.zigZagTimeline} style={{ marginBottom: 56 }}>
              {deliveryStages.map((step, idx) => {
                const card = (
                  <div className={edStyles.zigZagCard}>
                    <span className={edStyles.processNum}>STAGE {step.num}</span>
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

            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>ENGAGEMENT MODELS</span>
              <h2 className={edStyles.sectionH2}>Work with us, your way.</h2>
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
                    <span className={edStyles.stageTag}>{model.tag}</span>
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
                    style={{ width: '100%' }}
                  >
                    {model.ctaLabel} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. 6 Concise Commercial FAQs */}
        <EditorialFaqAccordion
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          heading="Commercial & operational details."
          faqs={faqs}
          illustrationSrc="/images/services/illustrations/coding-architecture.svg"
          illustrationAlt="Structured AI data pipeline illustration"
        />

        {/* 7. Final Conversion Band */}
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
