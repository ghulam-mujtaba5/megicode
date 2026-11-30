'use client';
import React from 'react';

import Link from 'next/link';

import servicePageCopy, { defaultComparisonMetrics } from './servicePageCopy';
import type { ComparisonDimension, PricingTier, ServicePageCopy } from './servicePageCopy';

const serviceCatalog = [
  {
    slug: 'ai-automation-agents',
    title: 'AI Automation & Agents',
    href: '/services/ai-automation-agents',
    summary: 'Automate leads, replies, bookings, and repetitive workflows.',
  },
  {
    slug: 'ai-saas-mvp-development',
    title: 'AI SaaS & MVP Development',
    href: '/services/ai-saas-mvp-development',
    summary: 'Turn an AI idea into a launch-ready product.',
  },
  {
    slug: 'custom-web-development',
    title: 'Custom Web Apps & Business Platforms',
    href: '/services/custom-web-development',
    summary: 'Build portals, dashboards, CRMs, and booking systems.',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Product Design',
    href: '/services/ui-ux-design',
    summary: 'Design interfaces users understand and trust.',
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud & DevOps',
    href: '/services/cloud-devops',
    summary: 'Launch faster with stable deployment and infrastructure.',
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    href: '/services/mobile-app-development',
    summary: 'Bring your platform to iOS and Android.',
  },
  {
    slug: 'data-analytics',
    title: 'Data Analytics & BI',
    href: '/services/data-analytics',
    summary: 'Turn scattered data into clear decisions.',
  },
  {
    slug: 'growth-marketing-seo',
    title: 'Growth Marketing & SEO',
    href: '/services/growth-marketing-seo',
    summary: 'Improve visibility, traffic quality, and conversions.',
  },
  {
    slug: 'technical-consulting',
    title: 'Technical Consulting',
    href: '/services/technical-consulting',
    summary: 'Get the right roadmap before you build.',
  },
];

const bestSellingSlugs = [
  'ai-automation-agents',
  'ai-saas-mvp-development',
  'custom-web-development',
];

function getServiceBySlug(slug: string) {
  return serviceCatalog.find((service) => service.slug === slug);
}

function useVisitorContext(currentSlug: string) {
  const [isReturning, setIsReturning] = React.useState(false);
  const [viewedSlugs, setViewedSlugs] = React.useState<string[]>([]);
  const [localTime, setLocalTime] = React.useState('');

  React.useEffect(() => {
    const formatTime = () => {
      setLocalTime(
        new Intl.DateTimeFormat(undefined, {
          hour: 'numeric',
          minute: '2-digit',
          timeZoneName: 'short',
        }).format(new Date())
      );
    };

    formatTime();
    const interval = window.setInterval(formatTime, 60_000);

    const hasVisited = window.localStorage.getItem('megicode:returningVisitor') === 'true';
    const previous = JSON.parse(
      window.localStorage.getItem('megicode:viewedServices') || '[]'
    ) as string[];
    const nextViewed = [currentSlug, ...previous.filter((slug) => slug !== currentSlug)].slice(
      0,
      5
    );

    window.localStorage.setItem('megicode:returningVisitor', 'true');
    window.localStorage.setItem('megicode:viewedServices', JSON.stringify(nextViewed));
    window.sessionStorage.setItem('megicode:lastService', currentSlug);

    window.setTimeout(() => {
      setIsReturning(hasVisited);
      setViewedSlugs(previous.filter((slug) => slug !== currentSlug).slice(0, 3));
    }, 0);

    return () => window.clearInterval(interval);
  }, [currentSlug]);

  return { isReturning, viewedSlugs, localTime };
}

export function OurProcess({
  steps,
  theme,
}: {
  steps: { title: string; desc: string; icon?: string | React.ReactNode }[];
  theme?: string;
}) {
  const isDark = theme === 'dark';
  return (
    <section style={{ marginTop: 32, marginBottom: 32 }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#4573df', marginBottom: 18 }}>
        Our Process
      </h2>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        {steps.map((step, i) => (
          <div
            key={i}
            style={{ flex: 1, minWidth: 120, textAlign: 'center', position: 'relative' }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                margin: '0 auto 8px',
                borderRadius: '50%',
                background: isDark ? '#2a2f45' : '#e3e6ea',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px #4573df22',
                fontSize: 26,
              }}
            >
              {step.icon ? (
                typeof step.icon === 'string' ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={step.icon} alt={step.title} style={{ width: 28, height: 28 }} />
                ) : (
                  step.icon
                )
              ) : (
                <span role="img" aria-label="step">
                  🔹
                </span>
              )}
            </div>
            <div
              style={{ fontWeight: 700, color: '#4573df', fontSize: '1.05rem', marginBottom: 4 }}
            >
              {step.title}
            </div>
            <div style={{ fontSize: '0.98rem', color: isDark ? '#c8ccd4' : '#444', opacity: 0.85 }}>
              {step.desc}
            </div>
            {i < steps.length - 1 && (
              <div
                style={{
                  position: 'absolute',
                  right: -6,
                  top: 24,
                  width: 12,
                  height: 2,
                  background: '#4573df55',
                  zIndex: 0,
                }}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

type EvidenceInsight = {
  label: string;
  title: string;
  sourceContext: string;
  execution: string;
  shippedProof: string;
};

function getEvidenceInsight(proof: string): EvidenceInsight {
  if (/bill gates|automation/i.test(proof)) {
    return {
      label: 'Workflow evidence',
      title: 'Automation only works when the process is already mapped clearly.',
      sourceContext:
        'The point is not to replace judgment with blind bots. The real value comes from removing repeated handoffs, late replies, copy-paste work, and missed follow-ups.',
      execution:
        'Megicode maps the workflow first, then adds AI agents, logs, fallbacks, human review points, and tool integrations so automation stays controlled.',
      shippedProof:
        'Relevant build: clinic platform with WhatsApp booking, patient records, billing flow, reminders, and operational handoffs.',
    };
  }

  if (/mit|genai|ai pilots/i.test(proof)) {
    return {
      label: 'AI product evidence',
      title: 'AI features create value when they are part of the product workflow.',
      sourceContext:
        'Most weak AI pilots fail because the model sits outside the real user journey. Useful AI needs data, permissions, UX, measurement, and fallback paths.',
      execution:
        'Megicode scopes the MVP around one core job, then adds LLM features where they improve speed, decisions, search, scoring, summaries, or support.',
      shippedProof:
        'Relevant build: student platform serving 136,000+ active students with resources, calculators, reviews, and community workflows.',
    };
  }

  if (/pwc|speed|convenience|easy experiences/i.test(proof)) {
    return {
      label: 'Platform evidence',
      title: 'Custom software should make daily work faster, not just look custom.',
      sourceContext:
        'Buyers and teams reward speed, convenience, and clarity. A portal or dashboard must remove friction from the real business process.',
      execution:
        'Megicode models roles, data, approvals, reports, and customer touchpoints before UI so the platform fits operations instead of forcing workarounds.',
      shippedProof:
        'Relevant builds: clinic operations platform and CampusAxis-style student platform with admin, records, resources, and user-facing flows.',
    };
  }

  if (/stanford|credible websites/i.test(proof)) {
    return {
      label: 'UX evidence',
      title: 'Trust is designed through clarity, hierarchy, and useful signals.',
      sourceContext:
        'Users judge credibility quickly. Confusing screens, weak proof, unclear actions, and inconsistent components make the product feel risky.',
      execution:
        'Megicode redesigns flows around buyer intent, task clarity, states, responsive behavior, and reusable interface systems developers can ship.',
      shippedProof:
        'Relevant build: growth-agency website with funnel narrative, proof placement, pricing clarity, and booking-focused conversion paths.',
    };
  }

  if (/dora|failure rate|recovery|delivery/i.test(proof)) {
    return {
      label: 'Delivery evidence',
      title: 'Reliable launches depend on release discipline, not last-minute fixes.',
      sourceContext:
        'Strong teams measure delivery speed, change failure, recovery, and reliability because product trust depends on stable releases.',
      execution:
        'Megicode sets up deployment paths, environments, monitoring, rollback thinking, and release checks so the product can grow without fragile operations.',
      shippedProof:
        'Relevant delivery: SaaS and platform launches with production hosting, admin access, data flows, and post-launch maintenance readiness.',
    };
  }

  if (/53%|mobile visits|3 seconds/i.test(proof)) {
    return {
      label: 'Mobile evidence',
      title: 'Mobile users leave when speed and task flow are not designed first.',
      sourceContext:
        'Mobile performance and tap-level clarity matter because users decide before they read every detail.',
      execution:
        'Megicode plans navigation, loading states, core journeys, backend sync, notifications, and app-store readiness around repeated customer use.',
      shippedProof:
        'Relevant pattern: platform extensions where customer and staff workflows need fast access, clean states, and reliable backend connection.',
    };
  }

  if (/mckinsey|core workflows|data/i.test(proof)) {
    return {
      label: 'Decision evidence',
      title: 'Analytics works when it answers operational questions directly.',
      sourceContext:
        'Dashboards fail when they become chart collections. Leaders need one trusted view that explains performance, bottlenecks, and next actions.',
      execution:
        'Megicode connects sources, defines KPIs, cleans reporting logic, and builds dashboards around the decisions teams make every week.',
      shippedProof:
        'Relevant pattern: admin and reporting layers for platforms where records, bookings, users, and business activity need clear visibility.',
    };
  }

  if (/cb insights|execution|product-market fit/i.test(proof)) {
    return {
      label: 'Roadmap evidence',
      title: 'The first technical decision can shape the entire product cost.',
      sourceContext:
        'Execution risk grows when founders start with the wrong scope, stack, vendor, architecture, or release order.',
      execution:
        'Megicode turns business goals into MVP scope, architecture options, risk review, budget logic, and a build sequence before heavy spending.',
      shippedProof:
        'Relevant proof: product roadmaps and platform builds where scope, roles, launch path, and maintainability were planned before development.',
    };
  }

  return {
    label: 'Growth evidence',
    title: 'Traffic becomes valuable only when the page helps buyers decide.',
    sourceContext:
      'SEO should connect search intent, page structure, proof, messaging, and conversion actions instead of chasing visits alone.',
    execution:
      'Megicode improves technical SEO, funnel narrative, analytics, proof placement, and CTAs so qualified visitors know what to do next.',
    shippedProof:
      'Relevant build: growth agency website with conversion-focused sections, proof, pricing clarity, and booking flow.',
  };
}

export function ServiceProofStrip({ proof, theme }: { proof: string; theme?: string }) {
  const isDark = theme === 'dark';
  const evidence = getEvidenceInsight(proof);
  const cardBg = isDark ? 'rgba(38,43,52,0.88)' : 'rgba(255,255,255,0.9)';
  const text = isDark ? '#dbe6fb' : '#334155';
  const muted = isDark ? '#aeb9c9' : '#5f6f83';

  return (
    <section
      aria-label="Service proof point"
      style={{
        width: 'min(1120px, calc(100% - 32px))',
        margin: '-0.5rem auto 2.6rem',
        padding: '1.1rem',
        borderRadius: 24,
        border: isDark ? '1px solid rgba(123,160,255,0.22)' : '1px solid rgba(69,115,223,0.16)',
        background: isDark
          ? 'linear-gradient(135deg, rgba(29,33,39,0.96), rgba(38,43,52,0.92))'
          : 'linear-gradient(135deg, #ffffff, #f8fafc)',
        boxShadow: isDark ? '0 24px 58px rgba(0,0,0,0.24)' : '0 22px 52px rgba(69,115,223,0.11)',
        color: text,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(135deg, rgba(69,115,223,0.1), transparent 42%), radial-gradient(circle at 92% 12%, rgba(45,79,162,0.13), transparent 32%)',
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            flexWrap: 'wrap',
            marginBottom: '1rem',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              color: '#4573df',
              fontSize: '0.76rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '0.42rem 0.72rem',
              borderRadius: 999,
              background: isDark ? 'rgba(69,115,223,0.16)' : 'rgba(69,115,223,0.09)',
              border: isDark
                ? '1px solid rgba(123,160,255,0.22)'
                : '1px solid rgba(69,115,223,0.12)',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#4573df',
                boxShadow: '0 0 0 5px rgba(69,115,223,0.12)',
              }}
            />
            {evidence.label}
          </span>
          <span style={{ color: muted, fontSize: '0.9rem', fontWeight: 700 }}>{proof}</span>
        </div>

        <h2
          style={{
            margin: '0 0 1rem',
            color: isDark ? '#f8fafc' : '#1d2127',
            fontSize: 'clamp(1.25rem, 2.2vw, 1.75rem)',
            lineHeight: 1.22,
            letterSpacing: 0,
          }}
        >
          {evidence.title}
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
            gap: '0.85rem',
          }}
        >
          {[
            ['Market reality', evidence.sourceContext],
            ['Megicode approach', evidence.execution],
            ['Relevant proof', evidence.shippedProof],
          ].map(([title, body], index) => (
            <article
              key={title}
              style={{
                minHeight: 156,
                padding: '1rem',
                borderRadius: 18,
                background: cardBg,
                border: isDark
                  ? '1px solid rgba(123,160,255,0.16)'
                  : '1px solid rgba(69,115,223,0.11)',
                boxShadow: isDark
                  ? '0 12px 28px rgba(0,0,0,0.16)'
                  : '0 12px 28px rgba(69,115,223,0.07)',
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  background: index === 1 ? '#2d4fa2' : '#4573df',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  marginBottom: '0.75rem',
                }}
              >
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3
                style={{
                  margin: '0 0 0.45rem',
                  color: isDark ? '#f1f5f9' : '#0f172a',
                  fontSize: '0.98rem',
                  lineHeight: 1.28,
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  margin: 0,
                  color: muted,
                  fontSize: '0.9rem',
                  lineHeight: 1.58,
                }}
              >
                {body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicePersonalizationPanel({
  currentSlug,
  currentTitle,
  primaryCta,
  onConsultationClick,
  theme,
}: {
  currentSlug: string;
  currentTitle: string;
  primaryCta: string;
  onConsultationClick: () => void;
  theme?: string;
}) {
  const { isReturning, viewedSlugs, localTime } = useVisitorContext(currentSlug);
  const isDark = theme === 'dark';
  const heading = isDark ? '#f8fafc' : '#1d2127';
  const text = isDark ? '#dbe6fb' : '#334155';
  const panel = isDark
    ? 'linear-gradient(135deg, rgba(29,33,39,0.96), rgba(36,41,54,0.92))'
    : 'linear-gradient(135deg, #ffffff, #f8fafc)';
  const quickLinks = isReturning
    ? viewedSlugs.map(getServiceBySlug).filter(Boolean)
    : bestSellingSlugs.map(getServiceBySlug).filter(Boolean);

  return (
    <section
      aria-label="Personalized service guidance"
      style={{
        width: 'min(1120px, calc(100% - 32px))',
        margin: '0 auto 2.5rem',
        border: isDark ? '1px solid rgba(123,160,255,0.22)' : '1px solid rgba(69,115,223,0.16)',
        borderRadius: 22,
        padding: '1.25rem',
        background: panel,
        boxShadow: isDark ? '0 18px 48px rgba(0,0,0,0.22)' : '0 18px 48px rgba(69,115,223,0.08)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: '1rem',
          alignItems: 'center',
        }}
      >
        <div>
          <p
            style={{
              margin: '0 0 0.35rem',
              color: '#4573df',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {isReturning ? 'Welcome back' : 'New here? Start with the proven paths'}
          </p>
          <h2
            style={{
              margin: 0,
              color: heading,
              fontSize: 'clamp(1.25rem, 2vw, 1.7rem)',
              lineHeight: 1.2,
              letterSpacing: 0,
            }}
          >
            {isReturning
              ? `Continue exploring ${currentTitle} with a faster next step.`
              : 'Choose the outcome you want, then book the right consultation.'}
          </h2>
          <p style={{ margin: '0.75rem 0 0', color: text, lineHeight: 1.6, fontWeight: 620 }}>
            Local time: {localTime || 'detecting...'} · Remote-first delivery · Serving clients
            across Pakistan &amp; Europe.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <button
            type="button"
            onClick={onConsultationClick}
            style={{
              borderRadius: 999,
              padding: '0.9rem 1.35rem',
              background: isDark ? 'rgba(255,255,255,0.055)' : 'rgba(255,255,255,0.82)',
              border: '1px solid rgba(255, 152, 0, 0.72)',
              color: isDark ? '#f8fafc' : '#1d2127',
              fontWeight: 800,
              fontSize: '0.98rem',
              cursor: 'pointer',
              boxShadow: isDark ? '0 14px 30px rgba(0,0,0,0.2)' : '0 14px 30px rgba(15,23,42,0.1)',
              width: 'fit-content',
            }}
          >
            {isReturning ? primaryCta : 'Get a Free AI Consultation'}
          </button>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
            {quickLinks.map(
              (service) =>
                service && (
                  <Link
                    key={service.slug}
                    href={service.href}
                    style={{
                      borderRadius: 999,
                      padding: '0.55rem 0.8rem',
                      border: isDark
                        ? '1px solid rgba(123,160,255,0.26)'
                        : '1px solid rgba(69,115,223,0.18)',
                      color: '#4573df',
                      background: isDark ? 'rgba(123,160,255,0.08)' : 'rgba(69,115,223,0.08)',
                      textDecoration: 'none',
                      fontWeight: 750,
                      fontSize: '0.84rem',
                    }}
                  >
                    {service.title}
                  </Link>
                )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceConversionPanel({
  copy,
  primaryCta,
  onConsultationClick,
  theme,
}: {
  copy: ServicePageCopy;
  primaryCta: string;
  onConsultationClick: () => void;
  theme?: string;
}) {
  const isDark = theme === 'dark';
  return (
    <section
      aria-label="Service action prompt"
      style={{
        width: 'min(1120px, calc(100% - 32px))',
        margin: '2.5rem auto',
        borderRadius: 24,
        padding: '1.4rem',
        background: 'linear-gradient(135deg, #4573df, #2d4fa2)',
        color: '#ffffff',
        boxShadow: isDark ? '0 22px 52px rgba(0,0,0,0.28)' : '0 22px 52px rgba(69,115,223,0.18)',
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ maxWidth: 720 }}>
          <p
            style={{
              margin: '0 0 0.35rem',
              fontWeight: 850,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontSize: '0.78rem',
              color: 'rgba(255,255,255,0.78)',
            }}
          >
            Outcome first
          </p>
          <h2
            style={{
              margin: 0,
              fontSize: 'clamp(1.35rem, 2.2vw, 2rem)',
              lineHeight: 1.18,
              letterSpacing: 0,
              color: '#ffffff',
            }}
          >
            {copy.abVariant}
          </h2>
        </div>
        <button
          type="button"
          onClick={onConsultationClick}
          style={{
            border: '1px solid rgba(255, 152, 0, 0.72)',
            borderRadius: 999,
            padding: '0.95rem 1.45rem',
            background: 'rgba(255,255,255,0.08)',
            color: '#ffffff',
            fontWeight: 850,
            fontSize: '0.98rem',
            cursor: 'pointer',
            boxShadow: '0 16px 32px rgba(0,0,0,0.22)',
          }}
        >
          {primaryCta}
        </button>
      </div>
    </section>
  );
}

export function ServiceUsabilityBlocks({ copy, theme }: { copy: ServicePageCopy; theme?: string }) {
  const isDark = theme === 'dark';
  const cardBackground = isDark ? 'rgba(36,41,54,0.92)' : 'rgba(255,255,255,0.88)';
  const border = isDark ? '1px solid rgba(123,160,255,0.18)' : '1px solid rgba(69,115,223,0.14)';
  const text = isDark ? '#dbe6fb' : '#334155';
  const heading = isDark ? '#f8fafc' : '#1d2127';

  return (
    <section
      aria-labelledby="service-usefulness-title"
      style={{
        width: '100%',
        margin: '3rem 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
        gap: '1.5rem',
        alignItems: 'stretch',
      }}
    >
      <div
        style={{
          border,
          borderRadius: 22,
          padding: '2rem',
          background: isDark
            ? 'linear-gradient(145deg, rgba(29,33,39,0.96), rgba(36,41,54,0.9))'
            : 'linear-gradient(145deg, #ffffff, #f8fafc)',
          boxShadow: isDark ? '0 18px 44px rgba(0,0,0,0.22)' : '0 18px 44px rgba(69,115,223,0.08)',
        }}
      >
        <p
          style={{
            margin: '0 0 0.55rem',
            color: '#4573df',
            fontWeight: 800,
            fontSize: '0.82rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          Where this helps
        </p>
        <h2
          id="service-usefulness-title"
          style={{
            margin: '0 0 1rem',
            color: heading,
            fontSize: 'clamp(1.6rem, 2.4vw, 2.35rem)',
            lineHeight: 1.15,
            letterSpacing: 0,
          }}
        >
          {copy.useCaseHeading}
        </h2>
        <div style={{ display: 'grid', gap: '0.8rem', marginTop: '1.35rem' }}>
          {copy.useCases.map((item) => (
            <div
              key={item}
              style={{
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'flex-start',
                color: text,
                fontWeight: 650,
                lineHeight: 1.55,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: '#4573df',
                  marginTop: '0.45rem',
                  flexShrink: 0,
                }}
              />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: '1rem',
        }}
      >
        {copy.outcomes.map((outcome) => (
          <article
            key={outcome.title}
            style={{
              border,
              borderRadius: 18,
              padding: '1.35rem',
              background: cardBackground,
              boxShadow: isDark
                ? '0 14px 34px rgba(0,0,0,0.16)'
                : '0 14px 34px rgba(69,115,223,0.07)',
              minHeight: 190,
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: 'rgba(69,115,223,0.12)',
                border: '1px solid rgba(69,115,223,0.18)',
                marginBottom: '1rem',
              }}
            />
            <h3
              style={{
                margin: '0 0 0.6rem',
                color: heading,
                fontSize: '1.08rem',
                lineHeight: 1.3,
                letterSpacing: 0,
              }}
            >
              {outcome.title}
            </h3>
            <p
              style={{
                margin: 0,
                color: text,
                fontSize: '0.95rem',
                lineHeight: 1.6,
                fontWeight: 560,
              }}
            >
              {outcome.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ServiceDecisionGuide({ copy, theme }: { copy: ServicePageCopy; theme?: string }) {
  const isDark = theme === 'dark';
  const panel = isDark ? 'rgba(29,33,39,0.96)' : 'rgba(255,255,255,0.92)';
  const border = isDark ? '1px solid rgba(123,160,255,0.2)' : '1px solid rgba(69,115,223,0.14)';
  const text = isDark ? '#dbe6fb' : '#334155';
  const heading = isDark ? '#f8fafc' : '#1d2127';

  return (
    <section
      aria-labelledby="decision-guide-title"
      style={{
        margin: '4rem 0',
        border,
        borderRadius: 24,
        background: panel,
        boxShadow: isDark ? '0 18px 48px rgba(0,0,0,0.22)' : '0 18px 48px rgba(69,115,223,0.08)',
        padding: '2rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '1.5rem',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ maxWidth: 680 }}>
          <p
            style={{
              margin: '0 0 0.45rem',
              color: '#4573df',
              fontWeight: 800,
              fontSize: '0.82rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            Decision guide
          </p>
          <h2
            id="decision-guide-title"
            style={{
              margin: 0,
              color: heading,
              fontSize: 'clamp(1.5rem, 2.2vw, 2.1rem)',
              lineHeight: 1.2,
              letterSpacing: 0,
            }}
          >
            Make sure this is the right move before you spend.
          </h2>
        </div>
        <p
          style={{
            margin: 0,
            maxWidth: 420,
            color: text,
            fontSize: '1rem',
            lineHeight: 1.65,
            fontWeight: 650,
          }}
        >
          {copy.abVariant}
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '1rem',
        }}
      >
        <div
          style={{
            border,
            borderRadius: 16,
            padding: '1.25rem',
            background: isDark ? 'rgba(36,41,54,0.72)' : '#f8fafc',
          }}
        >
          <h3 style={{ margin: '0 0 0.9rem', color: heading, fontSize: '1rem', letterSpacing: 0 }}>
            Good fit when
          </h3>
          {copy.decisionGuide.goodFit.map((item) => (
            <p
              key={item}
              style={{ margin: '0 0 0.65rem', color: text, lineHeight: 1.55, fontWeight: 600 }}
            >
              {item}
            </p>
          ))}
        </div>
        <div
          style={{
            border,
            borderRadius: 16,
            padding: '1.25rem',
            background: isDark ? 'rgba(36,41,54,0.52)' : '#ffffff',
          }}
        >
          <h3 style={{ margin: '0 0 0.9rem', color: heading, fontSize: '1rem', letterSpacing: 0 }}>
            Avoid if
          </h3>
          {copy.decisionGuide.notFor.map((item) => (
            <p
              key={item}
              style={{ margin: '0 0 0.65rem', color: text, lineHeight: 1.55, fontWeight: 600 }}
            >
              {item}
            </p>
          ))}
        </div>
      </div>

      {/* GEO & AI Search Key Takeaway Capsule */}
      <div
        style={{
          marginTop: '1.5rem',
          padding: '1.25rem 1.5rem',
          borderRadius: 16,
          background: isDark ? 'rgba(69,115,223,0.08)' : '#eff6ff',
          border: isDark ? '1px solid rgba(69,115,223,0.25)' : '1px solid #bfdbfe',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.1rem' }} aria-hidden="true">
            💡
          </span>
          <span
            style={{
              fontSize: '0.85rem',
              fontWeight: 800,
              color: '#2563eb',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            Key Takeaway & Delivery Standards
          </span>
        </div>
        <p
          style={{
            margin: 0,
            fontSize: '0.96rem',
            lineHeight: 1.6,
            color: text,
            fontWeight: 560,
          }}
        >
          {copy.mainSalesPitch} {copy.supportingLine} Megicode provides complete source code
          ownership, production deployment, and direct architectural engineering.
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingTop: '0.5rem',
            borderTop: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.06)',
            fontSize: '0.85rem',
            color: isDark ? '#93c5fd' : '#1d4ed8',
            fontWeight: 700,
          }}
        >
          <span>⚡ Turnaround: 2–6 Weeks</span>
          <span>🛡️ 100% IP & Code Ownership</span>
          <span>🚀 Architecture: Next.js, AI APIs & Cloud</span>
          <span>🤝 Direct Founder Consultation</span>
        </div>
      </div>
    </section>
  );
}

export function EngagementModels({ theme }: { theme?: string } = {}) {
  const isDark = theme === 'dark';
  return (
    <section style={{ marginTop: 32, marginBottom: 32 }}>
      <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#4573df', marginBottom: 10 }}>
        Engagement Models
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <span style={{ fontSize: '1.3rem' }} aria-label="Fixed Price" role="img">
            📊
          </span>
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '1.05rem',
                color: isDark ? '#e0e4ec' : '#232946',
              }}
            >
              Fixed Price
            </div>
            <div
              style={{
                color: isDark ? '#a8b0c0' : '#3a4a5d',
                fontWeight: 600,
                fontSize: '0.99rem',
                marginTop: 2,
              }}
            >
              Defined scope, predictable budget, and milestone-based billing. Best for projects with
              clear requirements and risk management needs.
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <span style={{ fontSize: '1.3rem' }} aria-label="Dedicated Team" role="img">
            🤝
          </span>
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '1.05rem',
                color: isDark ? '#e0e4ec' : '#232946',
              }}
            >
              Dedicated Team
            </div>
            <div
              style={{
                color: isDark ? '#a8b0c0' : '#3a4a5d',
                fontWeight: 600,
                fontSize: '0.99rem',
                marginTop: 2,
              }}
            >
              Scalable, cross-functional team extension. Direct access to certified Megicode
              experts, rapid onboarding, and seamless enterprise collaboration.
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <span style={{ fontSize: '1.3rem' }} aria-label="Time & Material" role="img">
            ⏱️
          </span>
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '1.05rem',
                color: isDark ? '#e0e4ec' : '#232946',
              }}
            >
              Time & Material
            </div>
            <div
              style={{
                color: isDark ? '#a8b0c0' : '#3a4a5d',
                fontWeight: 600,
                fontSize: '0.99rem',
                marginTop: 2,
              }}
            >
              Agile, transparent billing for evolving requirements. Ideal for innovation, R&D, and
              projects with dynamic scope.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MethodologyAndCommunication({ theme }: { theme?: string } = {}) {
  const isDark = theme === 'dark';
  return (
    <section style={{ marginTop: 32, marginBottom: 32 }}>
      <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#4573df', marginBottom: 10 }}>
        Methodology & Communication
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <span style={{ fontSize: '1.3rem' }} aria-label="Agile, CMMI L3+" role="img">
            ⚡
          </span>
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '1.05rem',
                color: isDark ? '#e0e4ec' : '#232946',
              }}
            >
              Agile, CMMI L3+
            </div>
            <div
              style={{
                color: isDark ? '#a8b0c0' : '#3a4a5d',
                fontWeight: 600,
                fontSize: '0.99rem',
                marginTop: 2,
              }}
            >
              Iterative, sprint-based delivery with continuous improvement. CMMI L3+ for process
              maturity and global best practices in enterprise IT.
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <span style={{ fontSize: '1.3rem' }} aria-label="Transparent Updates" role="img">
            📢
          </span>
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '1.05rem',
                color: isDark ? '#e0e4ec' : '#232946',
              }}
            >
              Transparent Updates
            </div>
            <div
              style={{
                color: isDark ? '#a8b0c0' : '#3a4a5d',
                fontWeight: 600,
                fontSize: '0.99rem',
                marginTop: 2,
              }}
            >
              Weekly demos, open communication, and real-time dashboards for full project
              transparency and stakeholder alignment.
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <span style={{ fontSize: '1.3rem' }} aria-label="Jira, Figma, GitHub" role="img">
            🛠️
          </span>
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '1.05rem',
                color: isDark ? '#e0e4ec' : '#232946',
              }}
            >
              Jira, Figma, GitHub
            </div>
            <div
              style={{
                color: isDark ? '#a8b0c0' : '#3a4a5d',
                fontWeight: 600,
                fontSize: '0.99rem',
                marginTop: 2,
              }}
            >
              Enterprise-grade tools for project tracking, secure design collaboration, and code
              quality assurance.
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <span style={{ fontSize: '1.3rem' }} aria-label="Risk Management & Governance" role="img">
            🛡️
          </span>
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '1.05rem',
                color: isDark ? '#e0e4ec' : '#232946',
              }}
            >
              Risk Management & Governance
            </div>
            <div
              style={{
                color: isDark ? '#a8b0c0' : '#3a4a5d',
                fontWeight: 600,
                fontSize: '0.99rem',
                marginTop: 2,
              }}
            >
              Proactive risk identification, regulatory compliance (GDPR, ISO 27001), and executive
              reporting for enterprise assurance.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceFAQs({ faqs, theme }: { faqs: { q: string; a: string }[]; theme?: string }) {
  const [open, setOpen] = React.useState<number | null>(null);
  const isDark = theme === 'dark';
  return (
    <section style={{ marginTop: 32, marginBottom: 32 }}>
      <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#4573df', marginBottom: 10 }}>
        FAQs
      </h2>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        {faqs.map((faq, i) => (
          <div
            key={i}
            style={{
              marginBottom: 12,
              borderRadius: 8,
              background: isDark ? '#1e2233' : '#e3e6ea',
              boxShadow: '0 1px 4px #4573df11',
            }}
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                textAlign: 'left',
                padding: '0.7rem 1rem',
                fontWeight: 700,
                color: '#4573df',
                fontSize: '1.01rem',
                cursor: 'pointer',
              }}
            >
              {faq.q}
            </button>
            {open === i && (
              <div
                style={{
                  padding: '0 1rem 0.7rem 1rem',
                  color: isDark ? '#c8ccd4' : '#444',
                  fontSize: '0.98rem',
                }}
              >
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServiceAnswerCapsule({
  slug,
  copy,
  theme,
}: {
  slug?: string;
  copy?: ServicePageCopy;
  theme?: string;
}) {
  const isDark = theme === 'dark';
  const copyMap: Record<string, ServicePageCopy> = servicePageCopy;
  const resolvedCopy = copy || (slug ? copyMap[slug] : undefined);
  if (!resolvedCopy) return null;

  const definition =
    resolvedCopy.answerCapsule?.definition ||
    resolvedCopy.definitionBlock ||
    `${resolvedCopy.mainSalesPitch} ${resolvedCopy.supportingLine}`;

  const targetAudience =
    resolvedCopy.answerCapsule?.targetAudience ||
    'Growing businesses, SaaS founders, and operational leaders.';

  const deliveryScope =
    resolvedCopy.answerCapsule?.deliveryScope ||
    (resolvedCopy.useCases
      ? resolvedCopy.useCases.join(', ')
      : 'Production architecture, custom engineering, automated testing, and deployment.');

  const roiBenchmark =
    resolvedCopy.answerCapsule?.roiBenchmark ||
    'Streamlined workflows with measurable reduction in manual operational overhead.';

  const turnaround = resolvedCopy.answerCapsule?.turnaround || '2–6 Weeks';
  const ownership = resolvedCopy.answerCapsule?.ownership || '100% Full IP & Source Code Ownership';

  const cardBg = isDark
    ? 'linear-gradient(135deg, rgba(20, 26, 38, 0.95), rgba(30, 41, 59, 0.92))'
    : 'linear-gradient(135deg, #ffffff, #f0f7ff)';
  const border = isDark
    ? '1px solid rgba(69, 115, 223, 0.35)'
    : '1px solid rgba(69, 115, 223, 0.25)';
  const textColor = isDark ? '#e2e8f0' : '#1e293b';
  const headingColor = isDark ? '#f8fafc' : '#0f172a';

  return (
    <section
      aria-label="Direct Answer Capsule and Service Definition"
      itemScope
      itemType="https://schema.org/Service"
      style={{
        width: 'min(1120px, calc(100% - 32px))',
        margin: '2rem auto 2.5rem',
        borderRadius: 24,
        padding: '1.75rem 2rem',
        background: cardBg,
        border,
        boxShadow: isDark
          ? '0 20px 50px rgba(0, 0, 0, 0.35), 0 0 30px rgba(69, 115, 223, 0.15)'
          : '0 20px 50px rgba(69, 115, 223, 0.12), 0 4px 12px rgba(69, 115, 223, 0.05)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 320,
          height: 320,
          background:
            'radial-gradient(circle at top right, rgba(69, 115, 223, 0.18), transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            flexWrap: 'wrap',
            marginBottom: '1rem',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.4rem 0.85rem',
              borderRadius: 999,
              background: isDark
                ? 'linear-gradient(135deg, rgba(69, 115, 223, 0.25), rgba(45, 79, 162, 0.35))'
                : 'linear-gradient(135deg, #dbeafe, #eff6ff)',
              border: isDark ? '1px solid rgba(123, 160, 255, 0.4)' : '1px solid #93c5fd',
              color: isDark ? '#93c5fd' : '#1d4ed8',
              fontSize: '0.78rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#3b82f6',
                boxShadow: '0 0 10px #3b82f6',
              }}
            />
            Direct Answer Capsule / AI Overview Definition
          </span>
          <span
            style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              color: isDark ? '#38bdf8' : '#0284c7',
            }}
          >
            ⚡ Verified Service Authority
          </span>
        </div>

        <p
          itemProp="description"
          style={{
            margin: '0 0 1.5rem',
            fontSize: 'clamp(1.05rem, 1.35vw, 1.22rem)',
            lineHeight: 1.68,
            color: headingColor,
            fontWeight: 650,
            letterSpacing: '-0.01em',
          }}
        >
          {definition}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
            gap: '1rem',
            paddingTop: '1.25rem',
            borderTop: isDark
              ? '1px solid rgba(255, 255, 255, 0.1)'
              : '1px solid rgba(69, 115, 223, 0.15)',
          }}
        >
          <div
            style={{
              padding: '0.85rem 1rem',
              borderRadius: 14,
              background: isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.85)',
              border: isDark
                ? '1px solid rgba(255, 255, 255, 0.06)'
                : '1px solid rgba(69, 115, 223, 0.1)',
            }}
          >
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                color: '#4573df',
                letterSpacing: '0.05em',
                marginBottom: 4,
              }}
            >
              Target Audience
            </div>
            <div
              style={{ fontSize: '0.88rem', color: textColor, fontWeight: 600, lineHeight: 1.45 }}
            >
              {targetAudience}
            </div>
          </div>

          <div
            style={{
              padding: '0.85rem 1rem',
              borderRadius: 14,
              background: isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.85)',
              border: isDark
                ? '1px solid rgba(255, 255, 255, 0.06)'
                : '1px solid rgba(69, 115, 223, 0.1)',
            }}
          >
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                color: '#4573df',
                letterSpacing: '0.05em',
                marginBottom: 4,
              }}
            >
              Delivery Scope & Turnaround
            </div>
            <div
              style={{ fontSize: '0.88rem', color: textColor, fontWeight: 600, lineHeight: 1.45 }}
            >
              {deliveryScope} ·{' '}
              <strong style={{ color: isDark ? '#38bdf8' : '#0369a1' }}>{turnaround}</strong>
            </div>
          </div>

          <div
            style={{
              padding: '0.85rem 1rem',
              borderRadius: 14,
              background: isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.85)',
              border: isDark
                ? '1px solid rgba(255, 255, 255, 0.06)'
                : '1px solid rgba(69, 115, 223, 0.1)',
            }}
          >
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                color: '#4573df',
                letterSpacing: '0.05em',
                marginBottom: 4,
              }}
            >
              ROI Benchmark & IP Guarantee
            </div>
            <div
              style={{ fontSize: '0.88rem', color: textColor, fontWeight: 600, lineHeight: 1.45 }}
            >
              {roiBenchmark} ·{' '}
              <strong style={{ color: isDark ? '#4ade80' : '#16a34a' }}>{ownership}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicePricingBenchmarks({
  slug,
  theme,
  onConsultationClick,
}: {
  slug?: string;
  theme?: string;
  onConsultationClick?: () => void;
}) {
  const isDark = theme === 'dark';
  const resolvedSlug = slug || 'custom-web-development';
  const copyMap: Record<string, ServicePageCopy> = servicePageCopy;
  const resolvedCopy = copyMap[resolvedSlug];
  const tiers =
    resolvedCopy?.pricingTiers || servicePageCopy['custom-web-development'].pricingTiers;

  const containerBg = isDark
    ? 'linear-gradient(145deg, rgba(23, 28, 40, 0.96), rgba(30, 41, 59, 0.94))'
    : 'linear-gradient(145deg, #ffffff, #f8fafc)';
  const border = isDark
    ? '1px solid rgba(123, 160, 255, 0.22)'
    : '1px solid rgba(69, 115, 223, 0.18)';
  const headingColor = isDark ? '#f8fafc' : '#0f172a';
  const textColor = isDark ? '#cbd5e1' : '#334155';

  return (
    <section
      aria-labelledby="pricing-benchmarks-heading"
      style={{
        width: 'min(1120px, calc(100% - 32px))',
        margin: '3.5rem auto',
        padding: '2.25rem 1.75rem',
        borderRadius: 24,
        background: containerBg,
        border,
        boxShadow: isDark
          ? '0 24px 60px rgba(0, 0, 0, 0.3)'
          : '0 20px 50px rgba(69, 115, 223, 0.1)',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto 2.5rem' }}>
        <p
          style={{
            margin: '0 0 0.5rem',
            color: '#4573df',
            fontWeight: 800,
            fontSize: '0.82rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          Transparent Investment & Timelines
        </p>
        <h2
          id="pricing-benchmarks-heading"
          style={{
            margin: '0 0 0.85rem',
            color: headingColor,
            fontSize: 'clamp(1.6rem, 2.5vw, 2.3rem)',
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
          }}
        >
          Fixed-Price Pricing & Turnaround Benchmarks
        </h2>
        <p
          style={{
            margin: 0,
            color: textColor,
            fontSize: '1rem',
            lineHeight: 1.6,
            fontWeight: 550,
          }}
        >
          Every package includes 100% source code ownership, direct principal engineering, and
          milestone-based payments with zero hidden agency markups.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '1.5rem',
          alignItems: 'stretch',
        }}
      >
        {tiers.map((tier: PricingTier) => {
          const isPopular = tier.isPopular;
          const cardBg = isDark
            ? isPopular
              ? 'linear-gradient(145deg, rgba(37, 50, 78, 0.95), rgba(24, 32, 50, 0.95))'
              : 'rgba(28, 35, 49, 0.85)'
            : isPopular
              ? 'linear-gradient(145deg, #f0f7ff, #ffffff)'
              : '#ffffff';

          const cardBorder = isPopular
            ? isDark
              ? '2px solid #4573df'
              : '2px solid #2563eb'
            : isDark
              ? '1px solid rgba(255, 255, 255, 0.1)'
              : '1px solid rgba(69, 115, 223, 0.18)';

          return (
            <article
              key={tier.name}
              style={{
                borderRadius: 20,
                padding: '1.85rem 1.6rem',
                background: cardBg,
                border: cardBorder,
                boxShadow: isPopular
                  ? isDark
                    ? '0 16px 40px rgba(69, 115, 223, 0.25)'
                    : '0 16px 40px rgba(37, 99, 235, 0.15)'
                  : isDark
                    ? '0 8px 24px rgba(0, 0, 0, 0.2)'
                    : '0 8px 24px rgba(0, 0, 0, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                transform: isPopular ? 'scale(1.02)' : 'none',
                transition: 'all 0.2s ease-in-out',
                cursor: 'pointer',
              }}
            >
              {isPopular && (
                <div
                  style={{
                    position: 'absolute',
                    top: -13,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                    color: '#ffffff',
                    padding: '0.28rem 0.95rem',
                    borderRadius: 999,
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.35)',
                  }}
                >
                  Most Popular Scope
                </div>
              )}

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: '0.75rem',
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      color: headingColor,
                      fontSize: '1.25rem',
                      fontWeight: 750,
                    }}
                  >
                    {tier.name}
                  </h3>
                  <span
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: 750,
                      color: '#4573df',
                      background: isDark ? 'rgba(69, 115, 223, 0.15)' : 'rgba(69, 115, 223, 0.1)',
                      padding: '0.25rem 0.6rem',
                      borderRadius: 8,
                    }}
                  >
                    ⏱️ {tier.timeline}
                  </span>
                </div>

                <div style={{ marginBottom: '1.1rem' }}>
                  <span
                    style={{
                      fontSize: '2.2rem',
                      fontWeight: 850,
                      color: headingColor,
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {tier.price}
                  </span>
                </div>

                <p
                  style={{
                    margin: '0 0 1.35rem',
                    fontSize: '0.92rem',
                    lineHeight: 1.55,
                    color: textColor,
                  }}
                >
                  {tier.description}
                </p>

                <div
                  style={{
                    borderTop: isDark
                      ? '1px solid rgba(255, 255, 255, 0.08)'
                      : '1px solid rgba(0, 0, 0, 0.06)',
                    paddingTop: '1.1rem',
                    marginBottom: '1.5rem',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      color: '#4573df',
                      letterSpacing: '0.06em',
                      marginBottom: '0.75rem',
                    }}
                  >
                    Package Deliverables
                  </div>
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'grid',
                      gap: '0.65rem',
                    }}
                  >
                    {tier.deliverables.map((item: string) => (
                      <li
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.6rem',
                          fontSize: '0.88rem',
                          color: isDark ? '#e2e8f0' : '#334155',
                          fontWeight: 550,
                          lineHeight: 1.45,
                        }}
                      >
                        <span
                          style={{
                            color: '#22c55e',
                            fontSize: '0.95rem',
                            flexShrink: 0,
                            marginTop: 1,
                          }}
                        >
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onConsultationClick) {
                      onConsultationClick();
                    } else {
                      window.location.href = `/contact?service=${resolvedSlug}`;
                    }
                  }}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1.25rem',
                    borderRadius: 999,
                    border: isPopular
                      ? 'none'
                      : isDark
                        ? '1px solid rgba(69, 115, 223, 0.4)'
                        : '1px solid rgba(69, 115, 223, 0.3)',
                    background: isPopular
                      ? 'linear-gradient(135deg, #2563eb, #1d4ed8)'
                      : isDark
                        ? 'rgba(69, 115, 223, 0.12)'
                        : '#f1f5f9',
                    color: isPopular ? '#ffffff' : isDark ? '#93c5fd' : '#1e40af',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    boxShadow: isPopular ? '0 8px 20px rgba(37, 99, 235, 0.3)' : 'none',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {tier.ctaText || 'Book Free Intro Call'} →
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {resolvedSlug === 'ai-automation-agents' && (
        <div
          style={{
            marginTop: '1.75rem',
            padding: '1.5rem 1.6rem',
            borderRadius: 18,
            background: isDark ? 'rgba(28, 35, 49, 0.88)' : '#f8fafc',
            border: isDark
              ? '1px solid rgba(123, 160, 255, 0.24)'
              : '1px solid rgba(69, 115, 223, 0.2)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
          }}
        >
          <div style={{ flex: '1 1 340px' }}>
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#4573df',
                marginBottom: '0.35rem',
              }}
            >
              Industry-Specific Package · Healthcare &amp; Clinics
            </div>
            <h3 style={{ margin: '0 0 0.4rem', color: headingColor, fontSize: '1.15rem' }}>
              Clinic AI Receptionist &amp; Booking Automation — From $1,250 setup + $150/mo
            </h3>
            <p style={{ margin: 0, color: textColor, fontSize: '0.9rem', lineHeight: 1.55 }}>
              2–3 week setup covering WhatsApp &amp; web inquiry capture, patient intake scripts,
              appointment reminders, and staff handoff. Telephony, WhatsApp, and AI usage billed
              separately.
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onConsultationClick) {
                onConsultationClick();
              } else {
                window.location.href = '/contact?service=clinic-ai-receptionist';
              }
            }}
            style={{
              padding: '0.8rem 1.35rem',
              borderRadius: 999,
              border: isDark
                ? '1px solid rgba(69, 115, 223, 0.45)'
                : '1px solid rgba(69, 115, 223, 0.35)',
              background: isDark ? 'rgba(69, 115, 223, 0.14)' : '#ffffff',
              color: isDark ? '#93c5fd' : '#1e40af',
              fontWeight: 800,
              fontSize: '0.9rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Scope Clinic Automation →
          </button>
        </div>
      )}

      <div
        style={{
          marginTop: '2rem',
          padding: '1rem 1.25rem',
          borderRadius: 16,
          background: isDark ? 'rgba(69, 115, 223, 0.08)' : '#eff6ff',
          border: isDark ? '1px solid rgba(69, 115, 223, 0.2)' : '1px solid #bfdbfe',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.85rem',
          fontWeight: 700,
          color: isDark ? '#93c5fd' : '#1e40af',
        }}
      >
        <span>🛡️ 100% Fixed-Price Scope Guarantee</span>
        <span>⚡ 1–8 Week Sprint Turnaround</span>
        <span>🔑 100% Source Code & IP Ownership</span>
        <span>🤝 Direct Principal Engineer on Every Build</span>
      </div>
    </section>
  );
}

export function ServiceComparisonMatrix({ slug, theme }: { slug?: string; theme?: string }) {
  const isDark = theme === 'dark';
  const resolvedSlug = slug || 'custom-web-development';
  const copyMap: Record<string, ServicePageCopy> = servicePageCopy;
  const resolvedCopy = copyMap[resolvedSlug];
  const metrics = resolvedCopy?.comparisonMetrics || defaultComparisonMetrics;

  const containerBg = isDark
    ? 'linear-gradient(145deg, rgba(23, 28, 40, 0.96), rgba(30, 41, 59, 0.94))'
    : 'linear-gradient(145deg, #ffffff, #f8fafc)';
  const border = isDark
    ? '1px solid rgba(123, 160, 255, 0.22)'
    : '1px solid rgba(69, 115, 223, 0.18)';
  const headingColor = isDark ? '#f8fafc' : '#0f172a';
  const textColor = isDark ? '#cbd5e1' : '#334155';

  return (
    <section
      aria-labelledby="comparison-matrix-heading"
      style={{
        width: 'min(1120px, calc(100% - 32px))',
        margin: '3.5rem auto',
        padding: '2.25rem 1.75rem',
        borderRadius: 24,
        background: containerBg,
        border,
        boxShadow: isDark
          ? '0 24px 60px rgba(0, 0, 0, 0.3)'
          : '0 20px 50px rgba(69, 115, 223, 0.1)',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 2.25rem' }}>
        <p
          style={{
            margin: '0 0 0.5rem',
            color: '#4573df',
            fontWeight: 800,
            fontSize: '0.82rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          Delivery Model Evaluation
        </p>
        <h2
          id="comparison-matrix-heading"
          style={{
            margin: '0 0 0.85rem',
            color: headingColor,
            fontSize: 'clamp(1.6rem, 2.5vw, 2.3rem)',
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
          }}
        >
          Megicode vs. Agencies vs. Freelancers vs. In-House
        </h2>
        <p
          style={{
            margin: 0,
            color: textColor,
            fontSize: '1rem',
            lineHeight: 1.6,
            fontWeight: 550,
          }}
        >
          Compare engineering speed, architecture quality, cost predictability, and IP ownership
          across development models.
        </p>
      </div>

      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table
          style={{
            width: '100%',
            minWidth: 700,
            borderCollapse: 'separate',
            borderSpacing: 0,
            borderRadius: 18,
            overflow: 'hidden',
            border: isDark
              ? '1px solid rgba(255, 255, 255, 0.1)'
              : '1px solid rgba(69, 115, 223, 0.18)',
          }}
        >
          <thead>
            <tr
              style={{
                background: isDark ? 'rgba(30, 41, 59, 0.9)' : '#eff6ff',
                textAlign: 'left',
              }}
            >
              <th
                style={{
                  padding: '1.1rem 1.2rem',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  color: isDark ? '#94a3b8' : '#475569',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  width: '24%',
                  borderBottom: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #bfdbfe',
                }}
              >
                Dimension
              </th>
              <th
                style={{
                  padding: '1.1rem 1.2rem',
                  fontSize: '0.94rem',
                  fontWeight: 850,
                  color: '#ffffff',
                  background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                  width: '28%',
                  borderBottom: '1px solid #1e40af',
                }}
              >
                🚀 Megicode
                <span
                  style={{
                    display: 'block',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    opacity: 0.9,
                    marginTop: 2,
                  }}
                >
                  Principal-Led Sprint
                </span>
              </th>
              <th
                style={{
                  padding: '1.1rem 1.2rem',
                  fontSize: '0.88rem',
                  fontWeight: 750,
                  color: isDark ? '#cbd5e1' : '#334155',
                  width: '24%',
                  borderBottom: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #bfdbfe',
                }}
              >
                Traditional Agency
              </th>
              <th
                style={{
                  padding: '1.1rem 1.2rem',
                  fontSize: '0.88rem',
                  fontWeight: 750,
                  color: isDark ? '#cbd5e1' : '#334155',
                  width: '24%',
                  borderBottom: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #bfdbfe',
                }}
              >
                Freelancers / In-House
              </th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((row: ComparisonDimension, idx: number) => {
              const isEven = idx % 2 === 0;
              const rowBg = isEven
                ? isDark
                  ? 'rgba(30, 41, 59, 0.4)'
                  : 'rgba(248, 250, 252, 0.8)'
                : isDark
                  ? 'rgba(23, 28, 40, 0.4)'
                  : '#ffffff';

              return (
                <tr
                  key={row.dimension}
                  style={{
                    background: rowBg,
                    borderBottom: isDark
                      ? '1px solid rgba(255, 255, 255, 0.06)'
                      : '1px solid rgba(0, 0, 0, 0.05)',
                  }}
                >
                  <td
                    style={{
                      padding: '1.1rem 1.2rem',
                      fontWeight: 750,
                      color: headingColor,
                      fontSize: '0.92rem',
                      borderBottom: isDark
                        ? '1px solid rgba(255, 255, 255, 0.06)'
                        : '1px solid rgba(0, 0, 0, 0.05)',
                    }}
                  >
                    {row.dimension}
                  </td>
                  <td
                    style={{
                      padding: '1.1rem 1.2rem',
                      fontWeight: 650,
                      color: isDark ? '#93c5fd' : '#1e40af',
                      fontSize: '0.9rem',
                      lineHeight: 1.45,
                      background: isDark ? 'rgba(37, 99, 235, 0.12)' : 'rgba(219, 234, 254, 0.45)',
                      borderLeft: '2px solid #3b82f6',
                      borderRight: '1px solid rgba(59, 130, 246, 0.2)',
                      borderBottom: isDark
                        ? '1px solid rgba(255, 255, 255, 0.06)'
                        : '1px solid rgba(0, 0, 0, 0.05)',
                    }}
                  >
                    <span style={{ display: 'inline-block', marginRight: 6, color: '#22c55e' }}>
                      ✓
                    </span>
                    {row.megicode}
                  </td>
                  <td
                    style={{
                      padding: '1.1rem 1.2rem',
                      fontWeight: 550,
                      color: isDark ? '#94a3b8' : '#64748b',
                      fontSize: '0.88rem',
                      lineHeight: 1.45,
                      borderBottom: isDark
                        ? '1px solid rgba(255, 255, 255, 0.06)'
                        : '1px solid rgba(0, 0, 0, 0.05)',
                    }}
                  >
                    <span style={{ display: 'inline-block', marginRight: 6, color: '#ef4444' }}>
                      ✕
                    </span>
                    {row.agency}
                  </td>
                  <td
                    style={{
                      padding: '1.1rem 1.2rem',
                      fontWeight: 550,
                      color: isDark ? '#94a3b8' : '#64748b',
                      fontSize: '0.88rem',
                      lineHeight: 1.45,
                      borderBottom: isDark
                        ? '1px solid rgba(255, 255, 255, 0.06)'
                        : '1px solid rgba(0, 0, 0, 0.05)',
                    }}
                  >
                    <span style={{ display: 'inline-block', marginRight: 6, color: '#f59e0b' }}>
                      ⚠️
                    </span>
                    {row.freelancer || row.inHouse}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
