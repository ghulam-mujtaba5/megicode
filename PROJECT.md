# Project: MegiCode Cold Outreach Deliverability & Zoho Mail Outbox Automation

## Architecture

- **Environment**: Python 3.12 + `dnspython 2.8.0` + `email_validator 2.2.0` on Windows 11.
- **Pipeline Data**: `e:\megicode\outreach\pipelines\`
  - `campaign_today_35.csv` (Batch 1: Leads 1–35)
  - `campaign_tomorrow_35.csv` (Batch 2: Leads 36–70)
  - `campaign_batch3_tomorrow_35.csv` (Batch 3: Leads 71–105)
  - `master_pipeline.json` (Unified 170-lead CRM registry)
  - `dispatch_state.json` (Outbox dispatch tracking engine)
- **Email Verification Engine**: `e:\megicode\outreach\scripts\verify_recipients.py`
  - Multi-tier deliverability checking: RFC 5322 syntax validation, resilient DNS MX resolution (Google/Cloudflare DNS), RFC 7505 Null MX detection, and adaptive pre-flight SMTP banner probing with ISP egress protection.
- **Zoho Mail Outbox Scheduling Engine**:
  - Chrome DevTools MCP attached to active authenticated Webmail session for `ghulam@megicode.tech` on Page 45 (`https://mail.zoho.com/zm/#mail/folder/outbox`).
  - Native "Send Later" DOM interaction pipeline using verified React component testids:
    `new-btn-opt` (Compose) → `com_To_field` (Recipient) → `input[placeholder="Subject"]` (Subject) → `iframe.ze_area` (Body) → `com_send_later` (Schedule modal) → `presetDateList` / `custom` (Timer) → `com_schrec_send` ("Schedule and Send").
- **Copy Standard**: Gemini Argon 4-Pillar Zero-Dollar Audit standard with mandatory proof anchors (**The Aesthetics Place** `aestheticsplace.pk` and **CampusAxis** `campusaxis.pk`) with ZERO explicit price quotes.

---

## Feature Inventory

| #   | Feature                                              | Description                                                                                                                                                                                               | Milestone | Source                                |
| --- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------------- |
| F1  | Automated Email Verification Script                  | Standalone Python CLI (`verify_recipients.py`) performing RFC syntax check, DNS MX resolution, and pre-flight SMTP probe; supports `--csv`, `--annotate-csv`, `--export-deliverable`, and `--json-report` | M6        | ORIGINAL_REQUEST §R2                  |
| F2  | Pipeline Deliverability Audit & Filtering            | Full deliverability evaluation across Batch 1, Batch 2, and Batch 3; flags invalid mailboxes and creates clean deliverable rosters to protect `megicode.tech` domain reputation                           | M6        | ORIGINAL_REQUEST §R2                  |
| F3  | PlaceCo Bounced Lead Investigation & Recovery        | Discovered root cause of `550 NoSuchUser` (`sarah@placeco.co`); recovered verified published corporate address `info@placeco.co`; updated salutation to PlaceCo Leadership Team                           | M7        | ORIGINAL_REQUEST §R3                  |
| F4  | PlaceCo Pipeline Parity Synchronization              | Update `campaign_today_35.csv`, `master_pipeline.json`, and `dispatch_state.json` to reflect verified `info@placeco.co` contact details and reset status for scheduling                                   | M7        | ORIGINAL_REQUEST §R3                  |
| F5  | Zoho Mail Outbox Send Later Scheduling (Batch 1)     | Queue all remaining Batch 1 leads (Leads 12–35) and recovered PlaceCo lead into Zoho Mail Outbox with valid Send Later timestamps at progressive intervals                                                | M8        | ORIGINAL_REQUEST §R1                  |
| F6  | Gemini Argon 4-Pillar Copy & Proof Anchor Compliance | Ensure all scheduled outreach messages strictly adhere to the 4-pillar zero-dollar audit structure with Aesthetics Place and CampusAxis anchors and 0 explicit price quotes                               | M8        | ORIGINAL_REQUEST §R1                  |
| F7  | Batch 3 Preparation & Alignment                      | Review Batch 3 (`campaign_batch3_tomorrow_35.csv`), add missing CampusAxis proof anchors to Touch 3, and ensure readiness for next-day Outbox queueing                                                    | M9        | ORIGINAL_REQUEST Note from user       |
| F8  | End-to-End Outreach Pipeline Verification            | Final verification across all pipeline files, Outbox delivery countdown timers (`SCO`), and bijectivity check between CSV, JSON, and live webmail state                                                   | M9        | ORIGINAL_REQUEST §Acceptance Criteria |

---

## Milestones

| #   | Name                                            | Scope                                                                                                                                                                                    | Dependencies | Status      |
| --- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- |
| M6  | Automated Email Verification Engine & Audit     | Deploy `verify_recipients.py` CLI tool, execute syntax/MX verification on Batch 1, Batch 2, and Batch 3, generate annotated CSVs, and isolate deliverable leads                          | none         | DONE        |
| M7  | PlaceCo Lead Recovery & Pipeline Parity         | Recover PlaceCo contact to `info@placeco.co`, update `campaign_today_35.csv`, `master_pipeline.json`, and `dispatch_state.json`, and prepare for outbox scheduling                       | M6           | DONE        |
| M8  | Zoho Mail Outbox Send Later Execution (Batch 1) | Queue remaining Batch 1 leads (Leads 12–35 + PlaceCo) in Zoho Mail Outbox via Send Later, ensure 100% Argon copy compliance with proof anchors and 0 price quotes, and record timestamps | M6, M7       | IN_PROGRESS |
| M9  | Batch 3 Alignment & Comprehensive E2E Gate      | Align Batch 3 copy, audit live Zoho Outbox queue state and delivery timers, verify pipeline synchronization, and obtain final gate approvals                                             | M8           | PLANNED     |

---

## Interface Contracts

### Email Verification CLI Contract (`scripts/verify_recipients.py`)

```bash
python scripts/verify_recipients.py --email "<email1>,<email2>"
python scripts/verify_recipients.py --csv <input_csv> --annotate-csv <annotated_csv> --export-deliverable <clean_csv> --json-report <report_json> [--skip-smtp] [--timeout 3.0]
```

Outputs standard deliverability categories:

- `DELIVERABLE` (Status: `DELIVERABLE_MX_ACTIVE` or `DELIVERABLE_SMTP_CONFIRMED`)
- `RISKY/CATCH_ALL` (Status: `RISKY_CATCH_ALL`)
- `UNDELIVERABLE/INVALID` (Status: `UNDELIVERABLE_NXDOMAIN`, `UNDELIVERABLE_NO_MX`, `UNDELIVERABLE_NULL_MX`, `INVALID_SYNTAX`)
- `UNVERIFIABLE_TIMEOUT` (Status: `UNVERIFIABLE_TIMEOUT`)

### Pipeline Schema Contract (`campaign_today_35.csv` & `master_pipeline.json`)

```json
{
  "id": "MEGI-LEAD-2026-001",
  "company": "PlaceCo",
  "decision_maker": {
    "name": "PlaceCo Leadership Team",
    "email": "info@placeco.co",
    "verified": true,
    "recovery_note": "Recovered from live website https://placeco.co/about replacing bounced sarah@placeco.co"
  },
  "status": "scheduled_outbox",
  "scheduled_time": "2026-11-10T13:08:00+05:00"
}
```

---

## Code Layout

- `e:\megicode\outreach\scripts\verify_recipients.py` — Email Verification CLI & Engine
- `e:\megicode\outreach\pipelines\campaign_today_35.csv` — Batch 1 Active Campaign Leads
- `e:\megicode\outreach\pipelines\campaign_tomorrow_35.csv` — Batch 2 Campaign Leads
- `e:\megicode\outreach\pipelines\campaign_batch3_tomorrow_35.csv` — Batch 3 Campaign Leads
- `e:\megicode\outreach\pipelines\master_pipeline.json` — Master Pipeline 170-Lead Registry
- `e:\megicode\outreach\pipelines\dispatch_state.json` — Outbox Dispatch State Tracking
- `e:\megicode\outreach\pipelines\logs\zoho_webmail_dispatch.log` — Live Webmail Audit Log
- `e:\megicode\outreach\GEMINI_ARGON_4_PILLAR_CAMPAIGN_MATRIX.md` — 4-Pillar Copy & Proof Standard
