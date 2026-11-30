# Target Dossier & OSINT Reconnaissance: Legion Health

**Target ID:** `MEGI-LEAD-2026-006`  
**Slug:** `legion-health`  
**Vertical:** Healthcare / Telepsychiatry B2B SaaS  
**Primary Domain:** `https://legion.health/` (Redirects to `https://legionhealth.com/`)  
**Investigated By:** MegiCode Business Development Engineering (`teamwork_explorer_m2_3`)  
**Date:** November 2026

---

## 1. Executive Summary & Company Profile

- **Legal Entity:** Legion Health, Inc.
- **HQ Location:** Austin, Texas
- **Batch / Acceleration:** Y Combinator Summer 2021 (YC S21)
- **Core Value Proposition:** Legion Health operates a high-reliability B2B telepsychiatry marketplace and clinical operations infrastructure platform. It enables primary care practices, digital health companies, and healthcare systems to offer integrated mental health services with board-certified psychiatrists and psychiatric nurse practitioners in under 72 hours.
- **Financing & Backing:** Raised ~$3.5M+ in venture capital from Y Combinator, SV Angel, Liquid 2 Ventures, Pioneer Fund, and prominent healthcare angels.
- **Primary Subdomains Discovered:**
  - `legionhealth.com`: Marketing site (Framer on Cloudflare).
  - `app.legionhealth.com`: Provider clinical intake and organization dashboard (built with **Next.js App Router** on Vercel).
  - `api.legion.health`: Direct backend API endpoint pointing to Supabase PostgreSQL (`cpoqsljccwdiddumjzqj.supabase.co`).

---

## 2. Decision-Maker Intelligence & Verified Contacts

### Primary Decision Maker: Yash Patel (Co-Founder & CEO)

- **Email:** `yash@legion.health` (Primary, Verified SMTP)
- **Alias / Secondary:** `yash.patel@legion.health`
- **LinkedIn:** [linkedin.com/in/yash-patel-legion](https://www.linkedin.com/in/yash-patel-legion/)
- **Background:** Ex-Bain & Company healthcare and private equity consultant, Stanford / UPenn alumnus, YC S21 founder. Leads enterprise clinical contracts, healthcare compliance, and commercial operations.

### Technical Decision Maker: Cameron Hecht (Co-Founder & CTO)

- **Email:** `cameron@legion.health` (Pattern Match)
- **LinkedIn:** [linkedin.com/in/cameronhecht](https://www.linkedin.com/in/cameronhecht/)
- **Background:** Lead architect of Legion’s API, EHR integration pipelines, and Supabase infrastructure.

---

## 3. Domain, MX & Deliverability Infrastructure

- **Apex Domain Resolution:** `legion.health` (HTTP 301 permanent redirect to `https://legionhealth.com/`).
- **Mail Exchanger (MX) Records:**
  - `aspmx.l.google.com` (Priority 1)
  - `alt1.aspmx.l.google.com` (Priority 5)
  - `alt2.aspmx.l.google.com` (Priority 5)
  - `alt3.aspmx.l.google.com` (Priority 10)
  - `alt4.aspmx.l.google.com` (Priority 10)
  - **Provider:** Google Workspace
- **SPF Configuration:** `v=spf1 a mx include:_spf.google.com ~all`
- **DMARC Policy:** `v=DMARC1; p=quarantine` (Strict quarantine mode active).
- **Domain Verification Tokens Identified:**
  - Oneleet Compliance Platform: `oneleet-domain-verification-5cd92db8-ca54-463d-a91d-84e8a64e442f` (Continuous SOC 2 & HIPAA audit verification)
  - Anthropic Claude API: `anthropic-domain-verification-cthkv3=VzHczWnxMY2VZg6Yui3hGahvU`
  - OpenAI GPT API: `openai-domain-verification=dv-LJujgQYzLBB20bx4U5Z2KChJ`
  - PlanetScale Database: `planet-scale-domain-verification-3s0wvq=k9fqAj6NiMjydxZK4dRfufRpq`
  - Stripe Billing: `stripe-verification=bfdf659fc2d015fb316af38d7248e23bfea08fedc28206fee60b249563e1a599`
  - Slack, Apple, Amazon Business.

---

## 4. Digital Architecture Footprint & Live Reconnaissance

1. **Frontend Architecture:**
   - **Clinical & Partner Web App (`app.legionhealth.com`):** Built with **Next.js App Router** (React Server Components, `x-powered-by: Next.js`, `Vary: rsc, next-router-state-tree, next-router-prefetch`, deployed on **Vercel** with deployment identifier `dpl_2zUtRujKp4p8jmYbwEddU5abDjEU`). Includes strict HTTPS transport security (`Strict-Transport-Security: max-age=63072000`).
   - **Marketing Frontend (`legionhealth.com`):** Framer on Cloudflare (`Server: Framer/ad3cf8f`, Framer Site ID `8c0cbe8ded5d59909a0982b749bf0d1d4a93e84a04d3b2634ab9bf87a0947e35`).

2. **Backend & Database Infrastructure:**
   - **Supabase Backend (`api.legion.health`):** CNAME directly resolves to `cpoqsljccwdiddumjzqj.supabase.co`. Serves PostgREST, Supabase Auth, and real-time WebSocket subscriptions.
   - **Database Scaling:** PlanetScale serverless MySQL/relational cluster integration.
   - **Product Analytics:** PostHog product tracking (`ph_bootstrap_data` cookie with anonymous distinctID and feature flag caching).

3. **EHR & AI Integrations:**
   - **EHR Interoperability:** Healthie EHR API, FHIR/HL7 clinical protocols for real-time provider appointment scheduling and medical record interchange.
   - **Clinical AI Models:** Anthropic Claude and OpenAI APIs for clinical note drafting, transcription structuring, and psychiatric intake synthesis.
   - **Compliance Engine:** Oneleet automated SOC 2 Type II and HIPAA continuous monitoring platform.

---

## 5. Preliminary Technical Vulnerabilities & Audit Roadmap

1. **Supabase PostgREST Direct Exposure & RLS Hardening:**
   - _Observation:_ Direct public CNAME of `api.legion.health` to Supabase (`cpoqsljccwdiddumjzqj.supabase.co`) exposes PostgREST endpoints directly to web traffic.
   - _Risk:_ In multi-provider telepsychiatry, if PostgreSQL Row Level Security (RLS) policies rely on client-provided clinic IDs rather than cryptographically validated JWT claims (`auth.jwt() -> app_metadata`), partner clinic A can query psychiatric consultation notes belonging to clinic B.
2. **EHR Webhook Ingestion Idempotency & Replay Protection:**
   - _Observation:_ High-volume intake synchronization with Healthie EHR requires strict message deduplication queues and HMAC signature verification to prevent duplicate booking entries.
3. **Clinical AI Intake PHI Redaction Middleware:**
   - _Observation:_ Integrating Claude and OpenAI for psychiatric session summaries requires deterministic client-side PII scrubbing before prompts touch third-party model inference endpoints.

---

## 6. Tailored MegiCode Pitch Alignment

- **Proof Point:** MegiCode’s production implementation of Aesthetics Place (`https://aestheticsplace.pk`).
- **Technical Synergy:** Aesthetics Place required strict segregation between medical practitioner treatment records and front-desk reception queues with zero-leakage RLS policies and sub-3s record queries.
- **Core Pitch Proposition:** A non-intrusive 48-Hour Technical Audit reviewing Legion’s Next.js App Router + Supabase RLS isolation, Healthie EHR webhook queue resilience, and PHI tokenization pipelines.
- **Offer Tier:** Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation) Production-Readiness Audit -> $5,000 Milestone Sprint.
