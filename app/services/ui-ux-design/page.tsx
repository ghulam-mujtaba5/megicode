'use client';

import React from 'react';
import { FaEnvelope } from 'react-icons/fa';

import Link from 'next/link';

import { SITE_SOCIAL, getCopyrightText } from '@/lib/constants';

import { useTheme } from '@/context/ThemeContext';

import { useCalendlyModal } from '@/components/CalendlyModal';
import Footer from '@/components/Footer/Footer';
import GmIcon from '@/components/Icon/sbicon';
import NewNavBar from '@/components/NavBar_Desktop_Company/NewNavBar';
import NavBarMobile from '@/components/NavBar_Mobile/NavBar-mobile';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';

import wfStyles from '../custom-web-development/custom-web-editorial.module.css';
import { EditorialFaqAccordion, TechLogoStrip } from '../editorial/EditorialPrimitives';
import { MacBookMockup } from '../editorial/MagicShowcasePrimitives';
import { ServiceHeroVisual } from '../editorial/ServiceHeroVisuals';
import edStyles from '../editorial/serviceEditorial.module.css';
import servicePageCopy from '../servicePageCopy';

const serviceCopy = servicePageCopy['ui-ux-design'];

const painPoints = [
  {
    title: 'Complicated onboarding',
    desc: 'Users struggle to understand what to do next.',
  },
  {
    title: 'Inconsistent interfaces',
    desc: 'Different screens behave differently, making the product harder to learn.',
  },
  {
    title: 'Poor mobile experience',
    desc: "Layouts and interactions don't work properly across devices.",
  },
];

const capabilities = [
  {
    iconImg: '/icons/icon-target-goal.png',
    title: 'UX Reviews',
    desc: 'Identify where users struggle and what needs improvement.',
    deliverables: [
      'Heuristic audit',
      'User flow diagrams',
      'Information architecture',
      'Edge-case states',
    ],
  },
  {
    iconImg: '/icons/icon-wireframe-ui.png',
    title: 'Website & App Interfaces',
    desc: 'Clear, responsive designs built around real user needs.',
    deliverables: [
      'Responsive breakpoints',
      'WCAG AA contrast',
      'Clear visual hierarchy',
      'Mobile-first layouts',
    ],
  },
  {
    iconImg: '/icons/icon-code-editor.png',
    title: 'Interactive Prototypes',
    desc: 'Explore and test the experience before development.',
    deliverables: [
      'Clickable prototypes',
      'Focus & hover states',
      'Dev handoff notes',
      'React/Next.js ready',
    ],
  },
  {
    iconImg: '/service-icons/ui-ux.png',
    title: 'Design Systems',
    desc: 'Reusable components that keep your product consistent.',
    deliverables: [
      'Typography tokens',
      'Light & dark themes',
      'Component variants',
      'Spacing rules',
    ],
  },
];

const deliverySteps = [
  {
    num: '01',
    title: 'Understand',
    desc: 'Align on user goals, friction points, and core screens before visual design begins.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Structure clear flows, responsive interfaces, and accessible visual hierarchy.',
  },
  {
    num: '03',
    title: 'Test',
    desc: 'Review interactive prototypes and edge cases across desktop and mobile.',
  },
  {
    num: '04',
    title: 'Deliver',
    desc: 'Hand off organized Figma files with responsive specs ready for engineering.',
  },
];

const faqs = [
  {
    q: 'Can you redesign an existing product without rebuilding everything?',
    a: 'Yes. We can audit your highest-impact flows (onboarding, dashboard, checkout) and deliver incremental UI upgrades.',
  },
  {
    q: 'Do you design for both desktop and mobile?',
    a: 'Yes. Every layout includes responsive desktop, tablet, and mobile breakpoints plus touch-friendly targets.',
  },
  {
    q: 'What format do we receive at handoff?',
    a: 'Organized Figma files with auto-layout, variables/tokens, component variants, and interactive prototypes.',
  },
  {
    q: 'Can Megicode also implement the designs in React/Next.js?',
    a: 'Yes. Our design and engineering teams work together so nothing gets lost in translation.',
  },
];

export default function UiUxDesignPage() {
  const { theme } = useTheme();
  const [openCalendly, calendlyModalElement] = useCalendlyModal();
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

      <main id="main-content" aria-label="UI/UX Design">
        {/* 1. Editorial Hero + Interactive Before/After Comparison */}
        <section
          className={`${edStyles.heroBand} ${edStyles.heroTexture}`}
          aria-labelledby="uiux-hero-title"
        >
          <div className={edStyles.inner}>
            <div className={edStyles.breadcrumbRow}>
              <Breadcrumbs theme={theme as 'light' | 'dark'} />
            </div>

            <div className={edStyles.heroGrid}>
              <div>
                <span className={edStyles.kicker}>UI/UX &amp; PRODUCT DESIGN</span>
                <h1 id="uiux-hero-title" className={edStyles.heroH1}>
                  Make every click <span className={edStyles.heroHighlight}>count.</span>
                </h1>
                <p className={edStyles.heroLead}>
                  Design websites and apps that are easy to understand, navigate and use.
                </p>
                <div className={edStyles.actionRow}>
                  <button type="button" onClick={openCalendly} className={edStyles.primaryBtn}>
                    Discuss Your Design <span aria-hidden="true">→</span>
                  </button>
                  <a href="#uiux-capabilities" className={edStyles.secondaryBtn}>
                    Explore Deliverables <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              <ServiceHeroVisual variant="ui-ux" />
            </div>
          </div>
        </section>

        {/* 2. Problem Narrative */}
        <section className={edStyles.bandContrast} aria-labelledby="uiux-problem-title">
          <div className={edStyles.inner}>
            <div className={edStyles.splitAsymmetric}>
              <div>
                <span className={edStyles.kicker}>WHY INTERFACES CREATE FRICTION</span>
                <h2 id="uiux-problem-title" className={edStyles.sectionH2}>
                  Don&apos;t make users figure it out.
                </h2>
                <p className={edStyles.sectionLead}>
                  Confusing navigation, complicated forms and inconsistent screens get in the way of
                  what users came to do.
                </p>
              </div>

              <div>
                <blockquote className={edStyles.pullQuoteBlock} style={{ margin: '0 0 28px' }}>
                  <span className={edStyles.pullQuoteMark} aria-hidden="true">
                    “
                  </span>
                  <p className={edStyles.pullQuoteText}>
                    Interface clarity is not a cosmetic layer added after engineering—it is how
                    users form trust in the first ten seconds.
                  </p>
                  <footer className={edStyles.pullQuoteMeta}>
                    Megicode Product Design Standard — Component-Ready Handoff
                  </footer>
                </blockquote>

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
          </div>
        </section>

        {/* 3. Discoverable 2x2 Capability Rows */}
        <section
          id="uiux-capabilities"
          className={edStyles.bandOpen}
          aria-labelledby="uiux-cap-title"
        >
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>WHAT WE DESIGN</span>
              <h2 id="uiux-cap-title" className={edStyles.sectionH2}>
                Design built for real shipping teams.
              </h2>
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

            <TechLogoStrip techs={['Figma', 'React', 'Next.js', 'TypeScript']} />
          </div>
        </section>

        {/* 4. Shipped Interface Showcase */}
        <section className={edStyles.bandContrast} aria-labelledby="uiux-showcase-title">
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>SHIPPED DESIGN WORK</span>
              <h2 id="uiux-showcase-title" className={edStyles.sectionH2}>
                Designed with a purpose.
              </h2>
            </div>

            <div className={edStyles.showcaseStage}>
              <div>
                <span className={edStyles.stageTag}>Client Project · Responsive Web UI</span>
                <h3 className={edStyles.stageTitle}>Wajdan Digital Alchemy</h3>
                <p className={edStyles.stageDesc}>
                  A responsive agency website that presents its offer, services and consultation
                  process.
                </p>
                <div className={wfStyles.workflowMetaRow} style={{ marginBottom: 20 }}>
                  {['Figma', 'Design System', 'Mobile-First', 'Responsive UI'].map((tag) => (
                    <span key={tag} className={wfStyles.workflowMetaPill}>
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/projects/wajdan-growth-system-website"
                  className={edStyles.secondaryBtn}
                >
                  Read Case Study <span aria-hidden="true">→</span>
                </Link>
              </div>

              <MacBookMockup
                imageSrc="/images/wajdan.png"
                imageAlt="Wajdan Digital Alchemy responsive web interface"
              />
            </div>
          </div>
        </section>

        {/* 5. Delivery & Commercial Options */}
        <section className={edStyles.bandOpen} aria-labelledby="uiux-delivery-title">
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>HOW WE WORK</span>
              <h2 id="uiux-delivery-title" className={edStyles.sectionH2}>
                From user needs to working design.
              </h2>
            </div>

            <div className={edStyles.processRail} style={{ marginBottom: 48 }}>
              {deliverySteps.map((step) => (
                <div key={step.num} className={edStyles.processItem}>
                  <span className={edStyles.processNum}>STEP {step.num}</span>
                  <h3 className={edStyles.processTitle}>{step.title}</h3>
                  <p className={edStyles.processDesc}>{step.desc}</p>
                </div>
              ))}
            </div>

            {serviceCopy?.pricingTiers?.length ? (
              <div className={edStyles.pricingGrid}>
                {serviceCopy.pricingTiers.map((tier) => (
                  <article
                    key={tier.name}
                    className={`${edStyles.pricingCol} ${
                      tier.isPopular ? edStyles.pricingColFeatured : ''
                    }`}
                  >
                    <div>
                      <span className={edStyles.stageTag}>
                        {tier.price.toLowerCase() === 'free'
                          ? tier.timeline
                          : `${tier.timeline} (Scope-dependent)`}
                      </span>
                      <h3 className={edStyles.pricingTitle}>{tier.name}</h3>
                      <div className={edStyles.pricingAmount}>
                        {tier.price.toLowerCase() === 'free' ? tier.price : `From ${tier.price}`}
                      </div>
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
                      Discuss Design Scope →
                    </button>
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {/* 6. Divider-Only FAQs */}
        <EditorialFaqAccordion
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          heading="Practical answers before we start."
          faqs={faqs}
          lottieSrc="/lottie/design-ux.json"
          lottieLabel="UI/UX product design animation"
        />

        {/* 7. Final Conversion Band */}
        <section className={edStyles.ctaBand} aria-labelledby="uiux-cta-title">
          <div className={edStyles.inner}>
            <div className={edStyles.ctaSplit}>
              <div style={{ maxWidth: 640 }}>
                <span className={edStyles.kicker}>START YOUR DESIGN SPRINT</span>
                <h2 id="uiux-cta-title" className={edStyles.sectionH2}>
                  Let&apos;s make your product easier to use.
                </h2>
                <p className={edStyles.sectionLead}>
                  Share your product or idea and we will propose a focused UX/UI sprint.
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
                <Link href="/contact?service=ui-ux-design" className={edStyles.secondaryBtn}>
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
