'use client';

import { useEffect } from 'react';

interface WebMCPToolDefinition {
  name: string;
  title?: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, unknown>;
    required?: string[];
  };
  execute: (args: Record<string, unknown>) => Promise<unknown>;
  readOnlyHint?: boolean;
  consequentialHint?: boolean;
  untrustedContentHint?: boolean;
}

interface ModelContextContainer {
  registerTool: (tool: WebMCPToolDefinition) => Promise<void> | void;
  unregisterTool?: (name: string) => Promise<void> | void;
}

function getModelContext(): ModelContextContainer | null {
  if (typeof window === 'undefined') return null;
  const doc = document as Document & { modelContext?: ModelContextContainer };
  if (doc.modelContext && typeof doc.modelContext.registerTool === 'function') {
    return doc.modelContext;
  }
  const nav = navigator as Navigator & { modelContext?: ModelContextContainer };
  if (nav.modelContext && typeof nav.modelContext.registerTool === 'function') {
    return nav.modelContext;
  }
  return null;
}

const SERVICE_SLUGS = [
  'ai-automation-agents',
  'ai-saas-mvp-development',
  'custom-web-development',
  'ui-ux-design',
  'cloud-devops',
  'mobile-app-development',
  'data-analytics',
  'growth-marketing-seo',
  'technical-consulting',
  'ai-data-services',
] as const;

export default function WebMCPProvider() {
  useEffect(() => {
    const modelContext = getModelContext();
    if (!modelContext) return;

    const registeredNames: string[] = [];

    const tools: WebMCPToolDefinition[] = [
      {
        name: 'megicode_list_services',
        title: 'List Megicode Services',
        description:
          'List all software engineering, AI automation, SaaS MVP, UI/UX, Cloud/DevOps, Mobile, Analytics, Technical SEO, Technical Consulting, and AI Data Services offered by Megicode with URLs and starting price benchmarks.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
        readOnlyHint: true,
        consequentialHint: false,
        execute: async () => {
          const [{ default: servicesData }, { default: servicePageCopy }] = await Promise.all([
            import('@/app/services/servicesData'),
            import('@/app/services/servicePageCopy'),
          ]);
          return servicesData.map((svc) => {
            const copy = servicePageCopy[svc.slug];
            return {
              slug: svc.slug,
              title: svc.title,
              description: svc.description,
              url: svc.canonical,
              features: svc.features,
              startingPrice: copy?.pricingTiers?.[0]?.price ?? 'Scoped per project',
            };
          });
        },
      },
      {
        name: 'megicode_get_service_details',
        title: 'Get Megicode Service Details',
        description:
          'Retrieve detailed scope, capabilities, pricing tiers, deliverables, and turnaround estimates for a specific Megicode service by slug.',
        inputSchema: {
          type: 'object',
          properties: {
            slug: {
              type: 'string',
              enum: [...SERVICE_SLUGS],
              description: 'The URL slug of the Megicode service.',
            },
          },
          required: ['slug'],
        },
        readOnlyHint: true,
        consequentialHint: false,
        execute: async (args) => {
          const slug = typeof args.slug === 'string' ? args.slug : '';
          const [{ default: servicesData }, { default: servicePageCopy }] = await Promise.all([
            import('@/app/services/servicesData'),
            import('@/app/services/servicePageCopy'),
          ]);
          const service = servicesData.find((item) => item.slug === slug);
          if (!service) {
            return { error: `Unknown service slug "${slug}".`, availableSlugs: SERVICE_SLUGS };
          }
          const copy = servicePageCopy[slug];
          return {
            slug: service.slug,
            title: service.title,
            description: service.description,
            url: service.canonical,
            features: service.features,
            technologies: service.techs,
            summary: copy?.answerCapsule ?? null,
            pricingTiers: copy?.pricingTiers ?? null,
          };
        },
      },
      {
        name: 'megicode_get_company_profile',
        title: 'Get Megicode Company Profile',
        description:
          'Get verified company information for Megicode, including headquarters, global remote delivery, shipped case studies, and contact details.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
        readOnlyHint: true,
        consequentialHint: false,
        execute: async () => ({
          name: 'Megicode',
          website: 'https://www.megicode.com',
          email: 'contact@megicode.com',
          headquarters: 'Lahore, Punjab, Pakistan',
          deliveryModel: 'Remote delivery for startups and businesses worldwide',
          specializations: [
            'AI & Workflow Automation',
            'SaaS & MVP Development',
            'Custom Business Software & Portals',
            'UI/UX Product Design',
            'Cloud & DevOps',
            'Cross-Platform Mobile Apps (React Native & Flutter)',
            'Data & Analytics',
            'Technical SEO & Website Optimization',
            'Software & Technical Consulting',
            'AI Data Collection, Annotation & Evaluation (Pakistan)',
          ],
          shippedCaseStudies: [
            {
              name: 'The Aesthetics Place',
              url: 'https://www.megicode.com/projects/aesthetics-clinic-platform',
              summary: 'Full-stack clinic operations, patient intake, booking, and billing portal.',
            },
            {
              name: 'CampusAxis',
              url: 'https://www.megicode.com/projects/campusaxis-university-portal',
              summary: 'In-house student platform with academic tools and production analytics.',
            },
            {
              name: 'Wajdan Digital Alchemy',
              url: 'https://www.megicode.com/projects/wajdan-growth-system-website',
              summary: 'Responsive agency website with structured offer and consultation flow.',
            },
          ],
        }),
      },
      {
        name: 'megicode_prepare_consultation_link',
        title: 'Prepare Consultation Link',
        description:
          'Generate a direct consultation or inquiry URL on megicode.com pre-filled with the relevant service category so the user can review and submit.',
        inputSchema: {
          type: 'object',
          properties: {
            service: {
              type: 'string',
              enum: [...SERVICE_SLUGS],
              description: 'Optional service slug to pre-select on the contact page.',
            },
          },
        },
        readOnlyHint: true,
        consequentialHint: false,
        execute: async (args) => {
          const service = typeof args.service === 'string' ? args.service : '';
          const isKnown = (SERVICE_SLUGS as readonly string[]).includes(service);
          const url = isKnown
            ? `https://www.megicode.com/contact?service=${encodeURIComponent(service)}`
            : 'https://www.megicode.com/contact';
          return {
            contactUrl: url,
            email: 'contact@megicode.com',
            note: 'Free 20-30 minute introductory consultation available with no obligation.',
          };
        },
      },
    ];

    let cancelled = false;

    const registerAll = async () => {
      for (const tool of tools) {
        if (cancelled) break;
        try {
          await modelContext.registerTool(tool);
          registeredNames.push(tool.name);
        } catch {
          // Ignore registration errors if a browser preview rejects duplicate or unsupported hints
        }
      }
    };

    void registerAll();

    return () => {
      cancelled = true;
      if (typeof modelContext.unregisterTool === 'function') {
        for (const name of registeredNames) {
          try {
            void modelContext.unregisterTool(name);
          } catch {
            // Ignore cleanup errors on unmount
          }
        }
      }
    };
  }, []);

  return null;
}
