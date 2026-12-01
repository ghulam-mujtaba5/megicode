'use client';

import React from 'react';
import { FaEnvelope } from 'react-icons/fa';

import dynamic from 'next/dynamic';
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
import { MacBookMockup } from './MagicShowcasePrimitives';
import { ServiceHeroVisual } from './ServiceHeroVisuals';
import edStyles from './serviceEditorial.module.css';
import type { EditorialServiceConfig } from './serviceEditorialConfigs';

const LottiePlayer = dynamic(() => import('@/components/LottiePlayer/LottiePlayer'), {
  ssr: false,
});

export default function EditorialServiceTemplate({ config }: { config: EditorialServiceConfig }) {
  const { theme } = useTheme();
  const [openCalendly, calendlyModalElement] = useCalendlyModal();

  const { linkedinUrl, instagramUrl, githubUrl } = SITE_SOCIAL;
  const copyrightText = getCopyrightText();
  const themeClass = theme === 'dark' ? edStyles.dark : edStyles.light;
  const serviceCopy = servicePageCopy[config.slug];
  const variant = config.layoutVariant ?? 'open-grid';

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
        {/* 1. Editorial Hero + Substantial Service-Specific Interactive Visual */}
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
                    {config.primaryCtaLabel} <span aria-hidden="true">→</span>
                  </button>
                  <a href="#capabilities-grid" className={edStyles.secondaryBtn}>
                    Explore Capabilities <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              <ServiceHeroVisual variant={config.heroVisual} />
            </div>
          </div>
        </section>

        {/* 2. Compact Problem Narrative (No decorative filler) */}
        <section
          className={
            variant === 'dark-spotlight' ? edStyles.bandDarkEditorial : edStyles.bandContrast
          }
          aria-labelledby={`${config.slug}-problem-title`}
        >
          <div className={edStyles.inner}>
            <div className={edStyles.splitAsymmetric}>
              <div>
                <span className={edStyles.kicker}>{config.problemKicker}</span>
                <h2 id={`${config.slug}-problem-title`} className={edStyles.sectionH2}>
                  {config.problemHeading}
                </h2>
                <p className={edStyles.sectionLead}>{config.problemLead}</p>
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

        {/* 3. Discoverable Capability Rows + Brand Tech Logos */}
        <section
          id="capabilities-grid"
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

            <div className={variant === 'open-grid' ? edStyles.openCapGrid : edStyles.capRowGrid}>
              {config.capabilities.map((cap) => (
                <article
                  key={cap.id}
                  className={variant === 'open-grid' ? edStyles.openCapItem : edStyles.capRowItem}
                >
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

            <TechLogoStrip techs={config.techs} />
          </div>
        </section>

        {/* 4. Case Study / Reference Architecture */}
        <section className={edStyles.bandContrast} aria-labelledby={`${config.slug}-example-title`}>
          <div className={edStyles.inner}>
            <div className={edStyles.sectionHeader}>
              <span className={edStyles.kicker}>{config.exampleKicker}</span>
              <h2 id={`${config.slug}-example-title`} className={edStyles.sectionH2}>
                {config.exampleHeading}
              </h2>
            </div>

            <div className={edStyles.showcaseStage}>
              <div>
                <span className={edStyles.stageTag}>{config.exampleCategory}</span>
                <h3 className={edStyles.stageTitle}>{config.exampleTitle}</h3>
                <p className={edStyles.stageDesc}>{config.exampleSummary}</p>
                <div className={wfStyles.workflowMetaRow} style={{ marginBottom: 20 }}>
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

              {config.exampleImage ? (
                <MacBookMockup imageSrc={config.exampleImage} imageAlt={config.exampleTitle} />
              ) : config.exampleIllustration ? (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={config.exampleIllustration}
                    alt={config.exampleTitle}
                    style={{ width: '100%', maxWidth: 360, height: 'auto', display: 'block' }}
                  />
                </div>
              ) : (
                <div
                  style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                  aria-hidden="true"
                >
                  <LottiePlayer
                    src={config.lottieSrc}
                    loop
                    style={{ width: '100%', maxWidth: 340, height: 260 }}
                    ariaLabel={config.lottieLabel}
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
                Clear milestones, direct engineering, transparent scope.
              </h2>
            </div>

            {variant === 'zig-zag' ? (
              <div className={edStyles.zigZagTimeline} style={{ marginBottom: 56 }}>
                {config.deliverySteps.map((step, idx) => {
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
            ) : (
              <div
                className={
                  config.deliverySteps.length === 4 ? edStyles.processRail4 : edStyles.processRail
                }
                style={{ marginBottom: 48 }}
              >
                {config.deliverySteps.map((step) => (
                  <div key={step.num} className={edStyles.processItem}>
                    <span className={edStyles.processNum}>STEP {step.num}</span>
                    <h3 className={edStyles.processTitle}>{step.title}</h3>
                    <p className={edStyles.processDesc}>{step.desc}</p>
                  </div>
                ))}
              </div>
            )}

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
                      {config.primaryCtaLabel} →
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
          illustrationSrc={config.faqIllustration}
          lottieSrc={!config.faqIllustration && config.exampleImage ? config.lottieSrc : undefined}
          lottieLabel={config.lottieLabel}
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
