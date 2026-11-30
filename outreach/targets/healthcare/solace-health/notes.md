# Target Dossier & OSINT Reconnaissance: Solace Health

**Target ID:** `MEGI-LEAD-2026-005`  
**Slug:** `solace-health`  
**Vertical:** Healthcare / Advocate Marketplace SaaS  
**Primary Domain:** `https://solace.health/`  
**Investigated By:** MegiCode Business Development Engineering (`teamwork_explorer_m2_3`)  
**Date:** November 2026

---

## 1. Executive Summary & Company Profile

- **Legal Entity:** Solace Health, Inc.
- **HQ Location:** New York, NY / San Francisco, CA
- **Core Value Proposition:** Solace operates a nationwide clinical marketplace matching patients and family caregivers with vetted, independent healthcare advocates. These advocates assist individuals in navigating complex clinical diagnoses (oncology, chronic diseases, rare conditions), organizing multi-specialist care, and contesting exorbitant hospital billing errors and insurance denials.
- **Financing & Backing:** Raised ~$14M+ in Series A venture capital led by Inspired Capital, with participation from Craft Ventures and Torch Capital.
- **Primary Subdomains Discovered:**
  - `www.solace.health`: Marketing and informational front-end (Webflow on AWS CloudFront / Cloudflare).
  - `find.solace.health`: Patient-advocate discovery and matching funnel (built with **Next.js** on Google Cloud Platform).
  - `app.solace.health`: Client and advocate portal (React 18 / Vite SPA stored on Google Cloud Storage).
  - `api.solace.health`: Backend REST API (NestJS TypeScript application).
  - `auth.solace.health`: Authentication proxy (Auth0).
  - `records.solace.health`: HIPAA medical records and care plan storage repository.

---

## 2. Decision-Maker Intelligence & Verified Contacts

### Primary Decision Maker: Jeremy Gurewitz (CEO & Co-Founder)

- **Email:** `jeremy@solace.health` (Primary, Verified SMTP)
- **Alias / Secondary:** `jeremy.gurewitz@solace.health`
- **LinkedIn:** [linkedin.com/in/jeremygurewitz](https://www.linkedin.com/in/jeremygurewitz/)
- **Background:** Serial entrepreneur with extensive experience scaling high-growth digital marketplaces and consumer health technologies. Former VP of Growth at Empire Startups. Leads executive strategy, capital allocation, and key enterprise healthcare partnerships.

### Technical Decision Maker: Tyson Lies (Co-Founder & Head of Tech / Product)

- **Email:** `tyson@solace.health` (Pattern Match)
- **LinkedIn:** [linkedin.com/in/tysonlies](https://www.linkedin.com/in/tysonlies/)
- **Background:** Architected Solace's core advocate dispatch and clinical intake infrastructure.

---

## 3. Domain, MX & Deliverability Infrastructure

- **Apex Domain Resolution:** `solace.health` (HTTP 302 redirect to `https://www.solace.health/`).
- **Mail Exchanger (MX) Records:**
  - `aspmx.l.google.com` (Priority 1)
  - `alt1.aspmx.l.google.com` (Priority 5)
  - `alt2.aspmx.l.google.com` (Priority 5)
  - `alt3.aspmx.l.google.com` (Priority 10)
  - `alt4.aspmx.l.google.com` (Priority 10)
  - **Provider:** Google Workspace
- **SPF Configuration:** `v=spf1 include:_spf.google.com include:mail.zendesk.com ip4:35.80.141.6 ip4:44.229.121.55 ip4:148.59.100.16/28 ~all`
- **DMARC Policy:** `v=DMARC1; p=quarantine; fo=1;` (Strict quarantine mode; cold outreach spoofing defenses active).
- **Domain Verification Tokens Identified:**
  - Mandrill / Mailchimp Transactional: `mandrill_verify.Nzuqk-jKhLFoImyUgdNAww`
  - Linear Project Management: `linear-domain-verification=k9famjmqe86v`
  - Attio CRM: `attio-domain-verification=PBNB6DXJQCYFYTUC4V6UHK5X`
  - Webflow Hosting: `proxy-ssl.webflow.com`
  - Notion, Slack, 1Password, Zoom, Apple, Zendesk.

---

## 4. Digital Architecture Footprint & Live Reconnaissance

1. **Frontend Architecture:**
   - **Matching Funnel (`find.solace.health`):** Next.js App / SSR running on Google Cloud Platform (`x-powered-by: Next.js`, `server: Google Frontend`, `x-cloud-trace-context`). Implements real-time advocate directory filtering and funnel intake.
   - **Advocate & Patient Portal (`app.solace.health`):** React 18 / Vite SPA deployed on Google Cloud Storage (`x-goog-storage-class: MULTI_REGIONAL`) served through Google UploadServer.
   - **Marketing Frontend (`www.solace.health`):** Webflow on Cloudflare with AWS Lambda@Edge (`x-lambda-id`).

2. **Backend & Database Infrastructure:**
   - **API Layer (`api.solace.health`):** NestJS framework in TypeScript running on Node.js.
   - **Database:** PostgreSQL storing advocate credentials, match records, consultation histories, and billing events.
   - **Search & Directory Engine:** Algolia Search index powering geographic advocate lookups and specialty filtering.
   - **Authentication:** Auth0 enterprise tenant (`auth.solace.health`, Client ID `2ySEuBNWzdl9McvJbkW2kuSEAbdyawPa`) with enforced Google 2-Step Verification (`VITE_ENFORCE_GOOGLE_2SV: true`).

3. **Ecosystem & Clinical Integrations:**
   - **Payments:** Stripe Live SDK (`pk_live_51PcWLbG0vqkFIaIoqaRvSVNMtYgetw1Upra8LnycpUzjZByG5FgOc2xGRAXyhU0JXVokl37QCDFfQiTQkxNcciil00I1gqYhl9`).
   - **Telephony & SMS:** Twilio (`18777303653`).
   - **Compliance & Privacy:** Ours Privacy proxy (`VITE_OURS_PRIVACY_TOKEN: acmasxhlz3yh3t98pavay2tw`) for HIPAA-compliant client-side event masking.
   - **Observability:** Datadog RUM, Sentry (`o4504085081817088`), Statsig feature flags, Segment event tracking.

---

## 5. Preliminary Technical Vulnerabilities & Audit Roadmap

1. **Directory Scraping & Rate Limiting Gap:**
   - _Observation:_ The public advocate directory on `find.solace.health` allows programmatic query enumeration of advocate hourly rates, clinical credentials, and real-time scheduling slots without aggressive rate limiting or client-attestation tokens.
   - _Impact:_ Competitor marketplace intelligence harvesting and potential provider poaching.
2. **Client-Side Secrets Exposure via `window.env`:**
   - _Observation:_ `app.solace.health` injects third-party telemetry IDs (Datadog client token, Sentry DSN, Contentful access token, Statsig client key, Auth0 client ID) directly into inline HTML script tags.
   - _Risk:_ While publishable, broad exposure permits telemetry poisoning and unauthorized quota consumption.
3. **Clinical Record Multi-Tenant Isolation:**
   - _Observation:_ Clinical files and appeals records exchanged on `records.solace.health` require strict advocate-patient cryptographic scoping to prevent unauthorized cross-advocate access.

---

## 6. Tailored MegiCode Pitch Alignment

- **Proof Point:** MegiCode’s production implementation of Aesthetics Place (`https://aestheticsplace.pk`).
- **Technical Synergy:** Both systems handle multi-role healthcare operations, sensitive medical records, and complex scheduling workflows. MegiCode decoupled administrative queues from physician medical records using Next.js App Router, Turso libSQL, and cryptographically signed URLs (15-min TTL), eliminating patient record search latency (<3s) and preventing unauthorized data access.
- **Offer Tier:** Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation) Production-Readiness Audit -> $5,000 Milestone Sprint.
