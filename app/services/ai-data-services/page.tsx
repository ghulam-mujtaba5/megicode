'use client';

import React, { useState } from 'react';
import {
  FaCheckCircle,
  FaChevronRight,
  FaEnvelope,
  FaHome,
  FaIndustry,
  FaLaptopCode,
  FaTools,
  FaTruckLoading,
  FaUtensils,
} from 'react-icons/fa';

import dynamic from 'next/dynamic';
import Link from 'next/link';

import { SITE_SOCIAL, getCopyrightText } from '@/lib/constants';

import { useTheme } from '@/context/ThemeContext';

import Footer from '@/components/Footer/Footer';
import GmIcon from '@/components/Icon/sbicon';
import NewNavBar from '@/components/NavBar_Desktop_Company/NewNavBar';
import NavBarMobile from '@/components/NavBar_Mobile/NavBar-mobile';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';

import styles from './ai-data-services.module.css';

const LottiePlayer = dynamic(() => import('@/components/LottiePlayer/LottiePlayer'), {
  ssr: false,
});

const trustItems = [
  {
    img: '/icons/icon-global-web.png',
    title: 'Pakistan-based',
    desc: 'Regional data operations',
  },
  {
    img: '/icons/collaboration-icon.png',
    title: 'Multilingual',
    desc: 'Urdu, Punjabi & English',
  },
  {
    img: '/icons/icon-shield-check.png',
    title: 'Quality-first',
    desc: 'Defined acceptance criteria',
  },
];

const capabilities = [
  {
    id: 'egocentric-physical-ai',
    img: '/service-icons/ai-automation.png',
    tag: 'Physical AI',
    accent: '#38bdf8',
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
    img: '/icons/icon-analytics-dashboard.png',
    tag: 'Vision & NLP',
    accent: '#818cf8',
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
    img: '/service-icons/ai-saas-mvp.png',
    tag: 'RLHF & Eval',
    accent: '#34d399',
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
    img: '/icons/icon-support-agent.png',
    tag: 'Audio & ASR',
    accent: '#fbbf24',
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
    img: '/icons/icon-database.png',
    tag: 'Multimodal',
    accent: '#f472b6',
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
    img: '/icons/icon-code-editor.png',
    tag: 'Code & Agents',
    accent: '#60a5fa',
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

const clientCategories = [
  {
    img: '/service-icons/ai-saas-mvp.png',
    title: 'AI Labs & Model Developers',
    desc: 'Training data, human feedback and model evaluation.',
  },
  {
    img: '/icons/icon-automation-gear.png',
    title: 'Robotics & Physical AI Companies',
    desc: 'Real-world demonstrations and egocentric datasets.',
  },
  {
    img: '/icons/icon-cloud-network.png',
    title: 'AI Data Service Providers',
    desc: 'Regional subcontracting and project delivery.',
  },
  {
    img: '/icons/icon-lightbulb.png',
    title: 'Research & Academic Teams',
    desc: 'Structured, project-specific research datasets.',
  },
  {
    img: '/service-icons/custom-web.png',
    title: 'Enterprise AI Teams',
    desc: 'Domain-specific evaluation and data preparation.',
  },
  {
    img: '/icons/collaboration-icon.png',
    title: 'Language Service Providers',
    desc: 'Multilingual collection, transcription and validation.',
  },
];

const environments = [
  {
    icon: <FaHome size={20} color="#38bdf8" />,
    title: 'Residential',
    desc: 'Cooking, cleaning, laundry and household activities.',
  },
  {
    icon: <FaUtensils size={20} color="#fbbf24" />,
    title: 'Food & Hospitality',
    desc: 'Food preparation, packaging and kitchen workflows.',
  },
  {
    icon: <FaTruckLoading size={20} color="#34d399" />,
    title: 'Retail & Logistics',
    desc: 'Sorting, stocking, picking and packing.',
  },
  {
    icon: <FaIndustry size={20} color="#818cf8" />,
    title: 'Manufacturing',
    desc: 'Assembly, textile work and material handling.',
  },
  {
    icon: <FaTools size={20} color="#f472b6" />,
    title: 'Repair & Maintenance',
    desc: 'Tools, equipment, electronics and mechanical tasks.',
  },
  {
    icon: <FaLaptopCode size={20} color="#60a5fa" />,
    title: 'Digital Environments',
    desc: 'Software interactions and computer-based workflows.',
  },
];

const deliverySteps = [
  {
    step: 'STEP 01',
    phase: 'Scope',
    title: 'Project Scoping',
    desc: 'Define data requirements, volume, demographics, formats, quality criteria and commercial terms.',
  },
  {
    step: 'STEP 02',
    phase: 'Setup',
    title: 'Recruitment & Setup',
    desc: 'Identify suitable contributors, environments and approved recording equipment.',
  },
  {
    step: 'STEP 03',
    phase: 'Calibrate',
    title: 'Training & Calibration',
    desc: 'Prepare project guidelines, train contributors and align reviewers with acceptance criteria.',
  },
  {
    step: 'STEP 04',
    phase: 'Pilot',
    title: 'Pilot Delivery',
    desc: 'Submit a controlled sample batch for client review before production.',
  },
  {
    step: 'STEP 05',
    phase: 'Produce',
    title: 'Production & Quality Control',
    desc: 'Collect, annotate, evaluate and review data against the agreed specifications.',
  },
  {
    step: 'STEP 06',
    phase: 'Deliver',
    title: 'Delivery & Feedback',
    desc: 'Submit approved deliverables, resolve review feedback and plan subsequent batches.',
  },
];

const governancePillars = [
  {
    img: '/icons/icon-target-goal.png',
    title: 'Clear Acceptance Criteria',
    desc: 'Project-specific guidelines, validation rules and review requirements agreed before production.',
  },
  {
    img: '/icons/icon-team-success.png',
    title: 'Contributor Qualification',
    desc: 'Language, technical, demographic and equipment requirements verified against the project scope.',
  },
  {
    img: '/icons/icon-shield-check.png',
    title: 'Human Quality Review',
    desc: 'Structured checks, reviewer feedback and corrective workflows to improve consistency.',
  },
  {
    img: '/icons/icon-handshake.png',
    title: 'Consent & Data Rights',
    desc: 'Participant consent, recording permissions and data usage rights established before collection.',
  },
  {
    img: '/icons/icon-security-badge.png',
    title: 'Confidentiality & Data Protection',
    desc: 'Project-specific confidentiality agreements, access controls, secure transfer and data retention requirements.',
  },
  {
    img: '/icons/icon-server-rack.png',
    title: 'Traceable Delivery',
    desc: 'Batch identifiers, metadata, review status and quality reporting aligned with client requirements.',
  },
];

const differentiators = [
  {
    img: '/icons/icon-code-editor.png',
    title: 'Engineering-led operations',
    desc: 'Software engineering expertise for technical evaluation, data workflows and validation tools.',
  },
  {
    img: '/icons/icon-global-web.png',
    title: 'Regional recruitment',
    desc: 'Pakistan-based coordination for language, demographic and environment-specific projects.',
  },
  {
    img: '/icons/icon-rocket-launch.png',
    title: 'Pilot-first delivery',
    desc: 'Validate requirements, quality and feasibility before committing to larger volumes.',
  },
  {
    img: '/icons/icon-handshake.png',
    title: 'Flexible partnerships',
    desc: 'Project-based delivery, regional vendor partnerships and confidential subcontracting.',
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
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { linkedinUrl, instagramUrl, githubUrl } = SITE_SOCIAL;
  const copyrightText = getCopyrightText();

  const themeClass = theme === 'dark' ? styles.dark : styles.light;

  return (
    <div className={`${styles.pageRoot} ${themeClass}`}>
      <div className={styles.bgGrid} aria-hidden="true" />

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

      <main id="main-content" className={styles.mainContainer} aria-label="AI Data Services">
        <div className={styles.breadcrumbWrap}>
          <Breadcrumbs theme={theme as 'light' | 'dark'} />
        </div>

        {/* 01 Hero */}
        <section className={styles.heroSection} aria-labelledby="ai-data-hero-title">
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={styles.heroGrid}>
            <div>
              <span className={styles.eyebrowPill}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                AI DATA SERVICES
              </span>
              <h1 id="ai-data-hero-title" className={styles.heroTitle}>
                Human data for <span className={styles.heroTitleAccent}>better AI.</span>
              </h1>
              <p className={styles.heroSubtitle}>
                Data collection, annotation and model evaluation for AI labs, robotics companies and
                data partners. Pakistan-based, with project-specific workforce recruitment and
                managed delivery.
              </p>
              <div className={styles.heroActions}>
                <Link href="/contact?service=ai-data-services" className={styles.primaryBtn}>
                  Discuss a Data Project <span aria-hidden="true">→</span>
                </Link>
                <a href="#capabilities" className={styles.secondaryBtn}>
                  Explore Capabilities <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div className={styles.heroVisualCard} aria-hidden="true">
              <LottiePlayer
                src="/lottie/ai-brain.json"
                loop
                style={{ width: '100%', maxWidth: '280px', height: '240px' }}
                ariaLabel="AI brain and neural data intelligence animation"
              />
              <div className={styles.heroModalityRow}>
                <span className={styles.modalityChip}>Egocentric Video</span>
                <span className={styles.modalityChip}>RLHF &amp; Eval</span>
                <span className={styles.modalityChip}>Urdu · Punjabi · EN</span>
                <span className={styles.modalityChip}>STEM &amp; Agents</span>
              </div>
            </div>
          </div>
        </section>

        {/* 02 Trust Strip */}
        <section className={styles.trustStrip} aria-label="Regional and quality highlights">
          {trustItems.map((item) => (
            <div key={item.title} className={styles.trustItem}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.img} alt="" className={styles.trustIconImg} aria-hidden="true" />
              <div>
                <h2 className={styles.trustTitle}>{item.title}</h2>
                <p className={styles.trustDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </section>

        {/* 03 Overview */}
        <section className={styles.section} aria-labelledby="overview-title">
          <div className={styles.overviewCard}>
            <div>
              <span className={styles.eyebrow}>OVERVIEW</span>
              <h2 id="overview-title" className={styles.sectionTitle}>
                Your regional partner for AI training data.
              </h2>
              <div className={styles.overviewParagraphs}>
                <p>
                  Megicode supports AI companies, research teams and data service providers with
                  project-specific data collection, annotation and human evaluation.
                </p>
                <p>
                  Based in Pakistan, we combine software engineering expertise with contributor
                  recruitment, structured data workflows and quality control.
                </p>
                <p>
                  From small pilot datasets to recurring data operations, we align recruitment,
                  collection and delivery with your project requirements.
                </p>
              </div>
            </div>

            <div className={styles.overviewVisualBox} aria-hidden="true">
              <LottiePlayer
                src="/lottie/07_data_analytics_growth.json"
                loop
                style={{ width: '100%', maxWidth: '280px', height: '210px' }}
                ariaLabel="Structured data workflows and quality analytics animation"
              />
              <div className={styles.overviewBadgeRow}>
                <span className={styles.overviewTag}>Pilot-First</span>
                <span className={styles.overviewTag}>Engineering-Led</span>
                <span className={styles.overviewTag}>Traceable QA</span>
              </div>
            </div>
          </div>
        </section>

        {/* 04 Core Capabilities */}
        <section id="capabilities" className={styles.section} aria-labelledby="capabilities-title">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>OUR CAPABILITIES</span>
            <h2 id="capabilities-title" className={styles.sectionTitle}>
              Data for every stage of AI development.
            </h2>
            <p className={styles.sectionLead}>
              Collection, annotation and evaluation across text, audio, images, video and
              interactive environments.
            </p>
          </div>

          <div className={styles.capabilitiesGrid}>
            {capabilities.map((cap) => (
              <article
                key={cap.id}
                id={cap.id}
                className={styles.capabilityCard}
                style={{ '--cap-accent': cap.accent } as React.CSSProperties}
              >
                <div className={styles.capTopRow}>
                  <div className={styles.capIconBadge} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cap.img} alt="" className={styles.capIconImg} />
                  </div>
                  <span className={styles.capTag}>{cap.tag}</span>
                </div>
                <h3 className={styles.cardTitle}>{cap.title}</h3>
                <p className={styles.cardDesc}>{cap.desc}</p>
                <ul className={styles.bulletList}>
                  {cap.items.map((bullet) => (
                    <li key={bullet}>
                      <FaCheckCircle size={13} className={styles.bulletIcon} aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 05 Who We Serve */}
        <section className={styles.section} aria-labelledby="who-we-serve-title">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>WHO WE SERVE</span>
            <h2 id="who-we-serve-title" className={styles.sectionTitle}>
              Built for teams that need human data.
            </h2>
          </div>

          <div className={styles.threeColGrid}>
            {clientCategories.map((client) => (
              <div key={client.title} className={styles.infoCard}>
                <div className={styles.colorfulIconWrap} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={client.img} alt="" className={styles.colorfulIconImg} />
                </div>
                <h3 className={styles.infoCardTitle}>{client.title}</h3>
                <p className={styles.infoCardDesc}>{client.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 06 Regional Coverage & Languages */}
        <section className={styles.section} aria-labelledby="regional-title">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>REGIONAL CAPABILITIES</span>
            <h2 id="regional-title" className={styles.sectionTitle}>
              Local access. Global delivery.
            </h2>
          </div>

          <div className={styles.regionSplit}>
            <div className={styles.regionPanel}>
              <div className={styles.regionHubHeader}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/icons/icon-global-web.png"
                  alt=""
                  className={styles.trustIconImg}
                  aria-hidden="true"
                />
                <div>
                  <h3 className={styles.regionHubTitle}>Regional Operations Hub</h3>
                  <p className={styles.regionHubSub}>
                    Coordinated on-ground recruitment with remote global delivery.
                  </p>
                </div>
              </div>
              <div className={styles.regionList}>
                <div className={styles.regionRow}>
                  <span className={styles.regionLabel}>Pakistan</span>
                  <span className={styles.regionSub}>Primary operating region</span>
                </div>
                <div className={styles.regionRow}>
                  <span className={styles.regionLabel}>Lahore, Punjab</span>
                  <span className={styles.regionSub}>Operations and coordination base</span>
                </div>
                <div className={styles.regionRow}>
                  <span className={styles.regionLabel}>Remote delivery</span>
                  <span className={styles.regionSub}>International client collaboration</span>
                </div>
              </div>
            </div>

            <div className={styles.regionPanel}>
              <div className={styles.langGrid}>
                <div className={styles.langCard}>
                  <span className={styles.langScript} lang="ur">
                    اردو
                  </span>
                  <span className={styles.langName}>Urdu</span>
                  <span className={styles.langTag}>National · Native</span>
                </div>
                <div className={styles.langCard}>
                  <span className={styles.langScript} lang="pa">
                    پنجابی
                  </span>
                  <span className={styles.langName}>Punjabi</span>
                  <span className={styles.langTag}>Regional · Dialects</span>
                </div>
                <div className={styles.langCard}>
                  <span className={styles.langScript}>EN</span>
                  <span className={styles.langName}>English</span>
                  <span className={styles.langTag}>Technical · STEM</span>
                </div>
              </div>
              <p className={styles.disclaimerNote}>
                Additional languages, dialects, demographics and locations can be evaluated against
                project-specific recruitment requirements.
              </p>
            </div>
          </div>
        </section>

        {/* 07 Physical AI Collection Environments */}
        <section className={styles.section} aria-labelledby="environments-title">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>REAL-WORLD DATA COLLECTION</span>
            <h2 id="environments-title" className={styles.sectionTitle}>
              Real environments. Real human activities.
            </h2>
            <p className={styles.sectionLead}>
              Collection environments arranged according to project specifications, site approval
              and participant consent.
            </p>
          </div>

          <div className={styles.threeColGrid}>
            {environments.map((env) => (
              <div key={env.title} className={styles.infoCard}>
                <div className={styles.colorfulIconWrap} aria-hidden="true">
                  {env.icon}
                </div>
                <h3 className={styles.infoCardTitle}>{env.title}</h3>
                <p className={styles.infoCardDesc}>{env.desc}</p>
              </div>
            ))}
          </div>

          <p className={styles.disclaimerNote}>
            Collection locations, recording equipment and activity categories are subject to project
            approval and availability.
          </p>
        </section>

        {/* 08 Delivery Process */}
        <section className={styles.section} aria-labelledby="process-title">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>HOW WE DELIVER</span>
            <h2 id="process-title" className={styles.sectionTitle}>
              From project requirements to accepted data.
            </h2>
          </div>

          <div className={styles.processGrid}>
            {deliverySteps.map((item) => (
              <div key={item.step} className={styles.processCard}>
                <div className={styles.processHeader}>
                  <span className={styles.stepBadge}>{item.step}</span>
                  <span className={styles.phaseLabel}>{item.phase}</span>
                </div>
                <h3 className={styles.infoCardTitle}>{item.title}</h3>
                <p className={styles.infoCardDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 09 Quality & Governance */}
        <section className={styles.section} aria-labelledby="governance-title">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>QUALITY &amp; GOVERNANCE</span>
            <h2 id="governance-title" className={styles.sectionTitle}>
              Quality at every stage.
            </h2>
          </div>

          <div className={styles.threeColGrid}>
            {governancePillars.map((pillar) => (
              <div key={pillar.title} className={styles.infoCard}>
                <div className={styles.colorfulIconWrap} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pillar.img} alt="" className={styles.colorfulIconImg} />
                </div>
                <h3 className={styles.infoCardTitle}>{pillar.title}</h3>
                <p className={styles.infoCardDesc}>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 10 Why Megicode */}
        <section className={styles.section} aria-labelledby="why-megicode-title">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>WHY MEGICODE</span>
            <h2 id="why-megicode-title" className={styles.sectionTitle}>
              Engineering rigor applied to human data operations.
            </h2>
          </div>

          <div className={styles.fourColGrid}>
            {differentiators.map((diff) => (
              <div key={diff.title} className={styles.diffCard}>
                <div className={styles.colorfulIconWrap} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={diff.img} alt="" className={styles.colorfulIconImg} />
                </div>
                <h3 className={styles.infoCardTitle}>{diff.title}</h3>
                <p className={styles.infoCardDesc}>{diff.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 11 Engagement Models */}
        <section className={styles.section} aria-labelledby="engagement-title">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>ENGAGEMENT MODELS</span>
            <h2 id="engagement-title" className={styles.sectionTitle}>
              Work with us, your way.
            </h2>
          </div>

          <div className={styles.threeColGrid}>
            {engagementModels.map((model) => (
              <div
                key={model.title}
                className={`${styles.engagementCard} ${
                  model.featured ? styles.engagementFeatured : ''
                }`}
              >
                <div>
                  <span className={styles.engagementTag}>{model.tag}</span>
                  <h3 className={styles.cardTitle}>{model.title}</h3>
                  <p className={styles.cardDesc} style={{ marginTop: 10 }}>
                    {model.desc}
                  </p>
                  <ul className={styles.bulletList} style={{ marginTop: 16 }}>
                    {model.bullets.map((bullet) => (
                      <li key={bullet}>
                        <FaCheckCircle size={13} className={styles.bulletIcon} aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={model.href}
                  className={model.featured ? styles.primaryBtn : styles.secondaryBtn}
                  style={{ justifyContent: 'center' }}
                >
                  {model.ctaLabel} <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>

          <div className={styles.pricingBanner}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/icon-analytics-dashboard.png"
              alt=""
              className={styles.colorfulIconImg}
              aria-hidden="true"
            />
            <div>
              <strong>Pricing information:</strong> Pricing is available per accepted data hour,
              recording, annotation, evaluation task, dataset or contracted capacity, depending on
              project requirements.
            </div>
          </div>
        </section>

        {/* 12 FAQs */}
        <section className={styles.section} aria-labelledby="faq-title">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>FREQUENTLY ASKED QUESTIONS</span>
            <h2 id="faq-title" className={styles.sectionTitle}>
              Commercial &amp; operational details.
            </h2>
          </div>

          <div className={styles.faqList}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                >
                  <button
                    type="button"
                    className={styles.faqButton}
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.q}</span>
                    <FaChevronRight
                      size={14}
                      className={`${styles.faqChevron} ${isOpen ? styles.faqChevronOpen : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && <div className={styles.faqBody}>{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </section>

        {/* 13 Final CTA */}
        <section className={styles.section} aria-labelledby="final-cta-title">
          <div className={styles.finalCtaCard}>
            <div className={styles.finalCtaText}>
              <span className={styles.eyebrow}>LET&apos;S WORK TOGETHER</span>
              <h2 id="final-cta-title" className={styles.sectionTitle}>
                Need a reliable data partner in Pakistan?
              </h2>
              <p className={styles.sectionLead}>
                Share your project requirements, target data volume and quality standards.
                We&apos;ll assess feasibility and propose a delivery plan.
              </p>
              <a href="mailto:contact@megicode.com" className={styles.finalEmail}>
                <FaEnvelope size={15} aria-hidden="true" />
                <span>contact@megicode.com</span>
              </a>
            </div>

            <div className={styles.heroActions}>
              <Link href="/contact?service=ai-data-services" className={styles.primaryBtn}>
                Discuss a Data Project <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/contact?service=ai-data-services&engagement=partnership"
                className={styles.secondaryBtn}
              >
                Become a Partner <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 14 Global Footer */}
      <Footer
        linkedinUrl={linkedinUrl}
        instagramUrl={instagramUrl}
        githubUrl={githubUrl}
        copyrightText={copyrightText}
      />
    </div>
  );
}
