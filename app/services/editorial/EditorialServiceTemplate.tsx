'use client';

import React, { useState } from 'react';
import { FaChevronRight, FaEnvelope } from 'react-icons/fa';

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

import wfStyles from '../custom-web-development/custom-web-editorial.module.css';
import servicePageCopy from '../servicePageCopy';
import { EditorialFaqAccordion, TechLogoStrip } from './EditorialPrimitives';
import edStyles from './serviceEditorial.module.css';
import type { EditorialServiceConfig } from './serviceEditorialConfigs';

const LottiePlayer = dynamic(() => import('@/components/LottiePlayer/LottiePlayer'), {
  ssr: false,
});

export default function EditorialServiceTemplate({ config }: { config: EditorialServiceConfig }) {
  const { theme } = useTheme();
  const [openCalendly, calendlyModalElement] = useCalendlyModal();
  const [activeStage, setActiveStage] = useState(0);
  const [activeCap, setActiveCap] = useState(0);

  const { linkedinUrl, instagramUrl, githubUrl } = SITE_SOCIAL;
  const copyrightText = getCopyrightText();
  const themeClass = theme === 'dark' ? edStyles.dark : edStyles.light;

  const serviceCopy = servicePageCopy[config.slug];
  const currentStage = config.demoStages[activeStage];
  const currentCap = config.capabilities[activeCap];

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

      <main id="main-content" aria-label={config.kicker}>
        {/* 1. Editorial Hero + Open Interactive Demonstration */}
        <section
          className={`${edStyles.heroBand} ${edStyles.heroTexture}`}
          aria-labelledby={`${config.slug}-hero-title`}
        >
          <div className={edStyles.inner}>
            <div className={edStyles.breadcrumbRow}>
              <Breadcrumbs theme={theme as 'light' | 'dark'} />
            </div>

            <div className={edStyles.heroGrid}>
              <div>
                <span className={edStyles.kicker}>{config.kicker}</span>
                <h1 id={`${config.slug}-hero-title`} className={edStyles.heroH1}>
                  {config.heroTitlePrefix}
                  <span className={edStyles.heroHighlight}>{config.heroTitleHighlight}</span>
                </h1>
                <p className={edStyles.heroLead}>{config.heroLead}</p>
                <div className={edStyles.actionRow}>
                  <button type="button" onClick={openCalendly} className={edStyles.primaryBtn}>
                    {serviceCopy?.primaryCta || 'Book Free Consultation'}{' '}
                    <span aria-hidden="true">→</span>
                  </button>
                  <a href="#capabilities-explorer" className={edStyles.secondaryBtn}>
                    Explore Capabilities <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              {/* Open, non-boxy interactive demonstration */}
              <div className={wfStyles.workflowWidget} aria-label={config.demoHeading}>
                <div className={wfStyles.workflowHeader}>
                  <span className={wfStyles.workflowTitle}>{config.demoHeading}</span>
                  <span className={wfStyles.workflowBadge}>{config.demoBadge}</span>
                </div>

                <div
                  className={wfStyles.workflowSteps}
                  role="tablist"
                  aria-label={config.demoHeading}
                >
                  {config.demoStages.map((stage, idx) => {
                    const isActive = activeStage === idx;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveStage(idx)}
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
                  <h2 className={wfStyles.workflowDetailTitle}>{currentStage.title}</h2>
                  <p className={wfStyles.workflowDetailDesc}>{currentStage.desc}</p>
                  <div className={wfStyles.workflowMetaRow}>
                    {currentStage.tags.map((tag) => (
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

        {/* 2. Recognizable Customer Problem + Purposeful Lottie */}
        <section className={edStyles.bandContrast} aria-labelledby={`${config.slug}-problem-title`}>
          <div className={edStyles.inner}>
            <div className={edStyles.splitAsymmetric}>
              <div>
                <span className={edStyles.kicker}>{config.problemKicker}</span>
                <h2 id={`${config.slug}-problem-title`} className={edStyles.sectionH2}>
                  {config.problemHeading}
                </h2>
                <p className={edStyles.sectionLead}>{config.problemLead}</p>
                <div style={{ marginTop: 28, maxWidth: 260 }} aria-hidden="true">
                  <LottiePlayer
                    src={config.lottieSrc}
                    loop
                    style={{ width: '100%', height: 190 }}
                    ariaLabel={config.lottieLabel}
                  />
                </div>
              </div>

              <div className={edStyles.narrativeList}>
                {config.painPoints.map((pt) => (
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
          aria-labelledby={`${config.slug}-explorer-title`}
        >
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>CAPABILITIES</span>
              <h2 id={`${config.slug}-explorer-title`} className={edStyles.sectionH2}>
                {config.capabilitiesHeading}
              </h2>
              <p className={edStyles.sectionLead}>{config.capabilitiesLead}</p>
            </div>

            <div className={edStyles.explorerGrid}>
              <div className={edStyles.tabList} role="tablist" aria-label="Service capabilities">
                {config.capabilities.map((cap, idx) => {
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

            <TechLogoStrip techs={config.techs} />
          </div>
        </section>

        {/* 4. Case Study / Technical Example */}
        <section className={edStyles.bandContrast} aria-labelledby={`${config.slug}-example-title`}>
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>{config.exampleKicker}</span>
              <h2 id={`${config.slug}-example-title`} className={edStyles.sectionH2}>
                {config.exampleHeading}
              </h2>
            </div>

            <div
              className={edStyles.showcaseStage}
              style={!config.exampleImage ? { gridTemplateColumns: '1fr' } : undefined}
            >
              <div>
                <span className={edStyles.stageTag}>{config.exampleCategory}</span>
                <h3 className={edStyles.stageTitle}>{config.exampleTitle}</h3>
                <p className={edStyles.stageDesc}>{config.exampleSummary}</p>
                <div className={wfStyles.workflowMetaRow} style={{ marginBottom: 24 }}>
                  {config.exampleTags.map((tag) => (
                    <span key={tag} className={wfStyles.workflowMetaPill}>
                      {tag}
                    </span>
                  ))}
                </div>
                {config.exampleHref && (
                  <Link href={config.exampleHref} className={edStyles.secondaryBtn}>
                    Read Case Study <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>

              {config.exampleImage && (
                <div className={edStyles.showcaseMediaWrap}>
                  <Image
                    src={config.exampleImage}
                    alt={config.exampleTitle}
                    width={900}
                    height={560}
                    unoptimized
                    priority
                    className={edStyles.showcaseImg}
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. Delivery Process & Commercial Engagement Options */}
        <section className={edStyles.bandOpen} aria-labelledby={`${config.slug}-delivery-title`}>
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>HOW WE DELIVER</span>
              <h2 id={`${config.slug}-delivery-title`} className={edStyles.sectionH2}>
                Clear milestones, direct engineering, full ownership.
              </h2>
            </div>

            <div className={edStyles.processRail} style={{ marginBottom: 64 }}>
              {config.deliverySteps.map((step) => (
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
                      <div className={edStyles.pricingTopRow}>
                        <span className={edStyles.stageTag}>{tier.timeline}</span>
                        {tier.isPopular && (
                          <span className={edStyles.pricingBadge}>Most Common</span>
                        )}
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
            ) : null}
          </div>
        </section>

        {/* 6. Divider-Only FAQs */}
        <EditorialFaqAccordion
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          heading="Practical answers before we scope."
          faqs={config.faqs}
        />

        {/* 7. Final Conversion Band */}
        <section className={edStyles.ctaBand} aria-labelledby={`${config.slug}-cta-title`}>
          <div className={edStyles.inner}>
            <div className={edStyles.ctaSplit}>
              <div style={{ maxWidth: 640 }}>
                <span className={edStyles.kicker}>START YOUR PROJECT</span>
                <h2 id={`${config.slug}-cta-title`} className={edStyles.sectionH2}>
                  {config.ctaHeading}
                </h2>
                <p className={edStyles.sectionLead}>{config.ctaLead}</p>
                <a href="mailto:contact@megicode.com" className={edStyles.directEmail}>
                  <FaEnvelope size={15} aria-hidden="true" />
                  <span>contact@megicode.com</span>
                </a>
              </div>

              <div className={edStyles.actionRow}>
                <button type="button" onClick={openCalendly} className={edStyles.primaryBtn}>
                  Book Free Consultation →
                </button>
                <Link href={`/contact?service=${config.slug}`} className={edStyles.secondaryBtn}>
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
