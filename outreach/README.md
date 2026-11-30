# MegiCode B2B SaaS Outreach, Technical Auditing & CRM Pipeline Engine

## 1. Overview & Positioning Architecture

MegiCode operates as a premier full-cycle software engineering and AI consultancy specializing in:

- **Core Technology Stack:** Next.js 16 (App Router), TypeScript (Strict), Supabase (PostgreSQL, Row Level Security, Edge Functions), FastAPI, Turso libSQL, Tailwind CSS.
- **Core Market Positioning:** "We turn AI-generated prototypes, vibe-coded apps, and fragile MVPs into secure, investor-ready, HIPAA/SOC2-aligned production web platforms."
- **Target Client Profile (ICP):**
  1. _Early-Stage Healthcare & Telehealth SaaS Founders:_ Navigating multi-tenant clinic workflows, HIPAA compliance, patient record isolation, and provider onboarding.
  2. _Multi-Sided Marketplace SaaS Founders:_ Coordinating buyer/seller role permissions, transactional locking, and escrow flows.
  3. _AI Prototype Builders:_ Teams that rapidly scaffolded MVPs with Lovable.dev, Bolt.new, Cursor, or v0.dev and now face database security flaws, open RLS policies, and secret key leakage before provider pilots or investor demos.

### The Commercial Strategy: Low-Friction Audit Wedge

Rather than pitching high-friction $5,000–$12,000 builds to cold prospects, MegiCode leads with a high-value, fixed-price wedge:

- **The Wedge Offer:** **48-Hour Production-Readiness Audit (Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation))** delivering a structured "Keep / Fix / Rebuild" blueprint, line-by-line RLS policy verification, and zero-leakage guarantee.
- **The Core Conversion:** Once vulnerabilities are exposed through the audit report, MegiCode naturally captures the subsequent **$4,500–$12,000 Production Sprint**.

---

## 2. Domain & Mailbox Deliverability Architecture

To protect commercial continuity and eliminate the risk of blacklisting the corporate apex domain (`megicode.com`), all cold outbound campaigns execute exclusively through a dedicated, isolated infrastructure:

```text
Outreach Domain: megicode.tech ──(301 Dynamic Redirect via Cloudflare Edge)──> https://megicode.com
Primary Mailbox: ghulam@megicode.tech (Zoho Mail, 2048-bit DKIM, SPF, DMARC p=none)
Apex Corporate Domain: megicode.com (Strictly Protected for Invoicing, Client Sync, Proposals)
```

### DNS & Authentication Parameters (`megicode.tech`)

- **DNS Provider:** Cloudflare (Nameservers: `ursula.ns.cloudflare.com`, `koa.ns.cloudflare.com` | Zone ID: `adb4be021f22565b4cc446742c1ec4ab`).
- **Dynamic 301 Edge Redirect:** Cloudflare Page/Redirect rule routes all browser traffic to `megicode.tech/*` directly to `https://megicode.com/*`.
- **MX Records (Zoho Mail):**
  - Priority 10: `mx.zoho.com`
  - Priority 20: `mx2.zoho.com`
  - Priority 50: `mx3.zoho.com`
- **SPF Record:** `v=spf1 include:zohomail.com ~all` (Host: `@`, Type: `TXT`)
- **DKIM Record:** Selector `zmail._domainkey`, Type `TXT`, 2048-bit RSA public key.
- **DMARC Record:** `v=DMARC1; p=none; rua=mailto:ghulam@megicode.tech; pct=100` (Host: `_dmarc`, Type: `TXT`).

---

## 3. Flagship Production Reference: The Aesthetics Place Platform

Every cold proposal anchors credibility using MegiCode's live, verified healthcare client deployment:

- **Client & Live URL:** The Aesthetics Place (`https://aestheticsplace.pk`), founded by Dr. Qandeel Sardar.
- **Pre-Transformation State:** 100% offline clinic with manual WhatsApp booking, paper patient records, and frequent billing calculation errors.
- **Engineered Dual-Purpose Architecture:**
  1. _Public Patient Showcase:_ Responsive Next.js App Router application with a 364-entry bilingual (English/Urdu) AI chatbot knowledge base and direct WhatsApp booking.
  2. _Secure Clinical Management Portal:_ Strict Role-Based Access Control (RBAC) cryptographically separating treating physicians from receptionist administrative queues; Turso libSQL powering edge appointment rosters; MongoDB Atlas for clinical health records; short-lived signed URLs for clinical images.
- **Verified Production Metrics:**
  - Patient Record Lookup: Minutes → **Under 3 Seconds**.
  - Billing Errors: **100% Eliminated** via automated calculations.
  - Appointment Booking: Chaotic personal WhatsApp → **Centralized Digital Queue**.
  - Patient Acquisition: Zero web presence → **Primary acquisition channel in region**.

---

## 4. Local File System Directory Layout

The `e:\megicode\outreach\` directory is structured for isolation, repeatable auditing, and CRM sync:

```text
e:\megicode\outreach\
├── README.md                      # Operations manual & workflow protocol
├── config\                        # Deliverability rules & template suite
│   ├── settings.json              # Daily limits, domain configs, API quotas
│   └── templates\                 # Outreach email & audit markdown templates
│       ├── technical_audit_template.md     # Non-intrusive preliminary audit template
│       ├── pitch_subject_lines.json        # A/B test subject lines by pain point
│       ├── pitch_healthcare_saas.md        # Tailored pitch for healthcare SaaS
│       ├── pitch_marketplace_saas.md       # Tailored pitch for marketplaces
│       ├── pitch_ai_prototype_rescue.md    # Tailored pitch for Lovable/v0 builders
│       ├── followup_day3_gentle_bump.md    # Touch 2: 3-point checklist value add
│       ├── followup_day7_case_study.md     # Touch 3: Aesthetics Place deep dive
│       └── followup_day12_breakup.md       # Touch 4: Polite closing touch
├── targets\                       # Target database partitioned by vertical
│   ├── healthcare\                # Healthcare & Telehealth SaaS
│   │   ├── placeco\               # Target slug
│   │   │   ├── profile.json       # Structured lead metadata & verified contacts
│   │   │   ├── audit.md           # Customized preliminary technical audit
│   │   │   ├── pitch.md           # Personalized email pitch & multi-touch cadence
│   │   │   └── notes.md           # Raw recon logs, DNS dumps, bundle strings
│   │   ├── careforce-ai\
│   │   ├── bask-health\
│   │   ├── juniver\
│   │   ├── solace-health\
│   │   └── legion-health\
│   └── marketplaces\              # Multi-sided Marketplaces & AI SaaS
│       └── <target_slug>\
├── pipelines\                     # Master pipeline registries & sync states
│   ├── master_pipeline.json       # Central local database of all targets & statuses
│   ├── sync_queue.json            # FIFO queue for items pending CRM sync
│   └── logs\                      # Execution and synchronization audit logs
└── scripts\                       # Automated CLI utilities for pipeline sync & auditing
    ├── sync_hubspot.py            # HubSpot CRM API sync script (dry-run & live)
    ├── sync_sheets.py             # Google Sheets API & CSV updater
    ├── validate_dossiers.py       # Dossier & schema validator CLI
    ├── audit_recon.py             # Automated passive bundle & header recon tool
    └── validate_emails.py         # SMTP handshake & MX record validation tool
```

---

## 5. End-to-End Operational Workflow

```mermaid
flowchart TD
    W1[1. OSINT Discovery & Enrichment] --> W2[2. Passive Technical Reconnaissance]
    W2 --> W3[3. Target Dossier Generation]
    W3 --> W4[4. Pipeline Cataloging & Enqueueing]
    W4 --> W5[5. HubSpot CRM & Google Sheet Sync]
    W5 --> W6[6. Multi-Touch Sequence Dispatch]
```

### Step 1: OSINT Discovery & Enrichment

1. Scan Upwork, public freelance boards, YC Co-founder matching, and Google dorks for teams seeking Next.js and Supabase engineers for healthcare/marketplace MVPs.
2. Uncover company names, domains, and founders using unique UI terms and location clues.
3. Verify MX records and direct contact emails using Hunter.io, Anymail Finder, Apollo.io, or ZeroBounce.

### Step 2: Passive Technical Reconnaissance

1. Fetch HTTP response headers (`curl -I https://target.com`) to evaluate CSP, HSTS, X-Frame-Options.
2. Inspect client-side JavaScript bundles (`_next/static/chunks/`) for exposed API keys, source maps, and PostgREST endpoint structures.
3. Check document storage posture (public S3/Supabase buckets vs. private signed URLs).
4. Strictly observe ethical boundaries: **NO penetration testing, NO SQL injection, NO authenticated bypass attempts**.

### Step 3: Target Dossier Generation

1. Create directory `targets/<vertical>/<slug>/`.
2. Generate `profile.json` conforming to the JSON schema.
3. Draft `audit.md` using `config/templates/technical_audit_template.md`.
4. Draft `pitch.md` selecting appropriate subject lines from `config/templates/pitch_subject_lines.json` and body copy from vertical pitch templates.
5. Record raw recon artifacts in `notes.md`.

### Step 4: Pipeline Cataloging & Enqueueing

1. Register target into `pipelines/master_pipeline.json`.
2. Push sync job to `pipelines/sync_queue.json`.

### Step 5: CRM & Spreadsheet Synchronization

1. Run `python scripts/sync_hubspot.py --dry-run` to validate CRM payloads.
2. Run `python scripts/sync_sheets.py --dry-run` to validate Google Sheet 22-column records.
3. Execute with `--live` flag to sync with MegiCode HubSpot Portal `247868772` and Master BDE Google Sheet.

### Step 6: Multi-Touch Sequence Dispatch

1. Dispatch Initial Pitch (Day 0) adhering to daily send limits.
2. Schedule follow-ups:
   - Day 3: Gentle Technical Bump (3-point checklist).
   - Day 7: Aesthetics Place Case Study (RBAC & signed URLs).
   - Day 12: Clean Breakup.

---

## 6. CLI Scripts & Execution Usage

### HubSpot CRM Synchronization (`sync_hubspot.py`)

```powershell
# Validate JSON schemas and print dry-run payloads without touching API
python e:\megicode\outreach\scripts\sync_hubspot.py --dry-run

# Upsert contacts and deals directly to HubSpot Portal 247868772
python e:\megicode\outreach\scripts\sync_hubspot.py --live

# Target a specific lead by slug
python e:\megicode\outreach\scripts\sync_hubspot.py --slug placeco --dry-run
```

### Google Sheets Synchronization (`sync_sheets.py`)

```powershell
# Generate and validate 22-column CSV export matching Master BDE Sheet format
python e:\megicode\outreach\scripts\sync_sheets.py --export-csv e:\megicode\outreach\pipelines\sheets_export.csv

# Perform dry-run validation
python e:\megicode\outreach\scripts\sync_sheets.py --dry-run

# Perform live Google Sheets API sync
python e:\megicode\outreach\scripts\sync_sheets.py --live
```

### Dossier & Schema Validation (`validate_dossiers.py`)

```powershell
# Validate all pipelines, queues, and target dossiers against JSON schemas
python e:\megicode\outreach\scripts\validate_dossiers.py
```

---

## 7. Deliverability Guardrails & Safety Parameters

To ensure an inbox placement rate > 98% and prevent blacklisting:

1. **Daily Send Ceiling:** Strictly capped at **35 cold emails per day per inbox**.
2. **Total Send Cap (Warmup + Cold):** Never exceed **50 total sends per day per inbox**.
3. **Send Spacing:** Minimum interval between outgoing messages is **180–360 seconds** (randomized jitter).
4. **Spam Complaint Ceiling:**
   - Target spam complaint rate: `< 0.05%`.
   - Hard emergency shutoff: `>= 0.08%` (immediately halt cold sending for 7 days).
5. **Warmup Ramp Schedule:**
   - Week 1: 5–8 warmup emails/day, 0 cold emails.
   - Week 2: 10–15 warmup emails/day, 0 cold emails.
   - Week 3: 20–25 warmup emails/day, 3–5 targeted cold emails.
   - Week 4+: 30–35 warmup emails/day, 10–15 targeted cold emails.
6. **Formatting Standards:**
   - Plain text preferred (minimal styling, no attachments, no large images).
   - Maximum 2 links per email (`https://calendly.com/megicode/30min` and `https://aestheticsplace.pk` or `https://megicode.com`).
   - Prohibited spam trigger words: "Guaranteed", "Free trial", "100% discount", "Urgent", "Risk-free", "Act now".
