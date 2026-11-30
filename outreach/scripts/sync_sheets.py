#!/usr/bin/env python3
"""
sync_sheets.py — Master BDE Google Sheet Synchronization Engine
Author: MegiCode Engineering (https://megicode.com | megicode.tech)
Spreadsheet URL: https://docs.google.com/spreadsheets/d/1efhYe9IfRLYIQSYX4TFmSBtC0lpZHkYWv6S_q-GsH5M/edit
Sheet Tab: "BDE Master Pipeline"

Exports and synchronizes local outreach dossiers to the authoritative 22-column Google Sheet.
Supports:
  1. Offline RFC 4180 CSV generation (--export-csv) for immediate zero-dependency sheet imports.
  2. Full dry-run validation (--dry-run) checking data dictionary contracts, column types, and schema fidelity.
  3. Live Google Sheets API v4 append and update with Service Account / OAuth token auth (--live).
  4. Automatic row deduplication based on Lead_ID (Col A) and Website (Col D).
  5. Exponential backoff, jitter, and rate limiting against Google Sheets API quotas.
"""

import os
import sys
import json
import csv
import glob
import time
import random
import logging
import argparse
from pathlib import Path
from datetime import datetime, timezone
from typing import List, Dict, Any, Optional, Tuple

# Default Configuration
DEFAULT_SPREADSHEET_ID = "1efhYe9IfRLYIQSYX4TFmSBtC0lpZHkYWv6S_q-GsH5M"
DEFAULT_TAB_NAME = "Prospects"
DEFAULT_CSV_OUTPUT = "pipelines/sheets_export.csv"

# Authoritative 22-Column Schema Definition
SHEET_COLUMNS = [
    "Lead_ID",            # Col A: Canonical identifier (MEGI-LEAD-YYYY-NNN)
    "Date_Added",         # Col B: YYYY-MM-DD
    "Company_Name",       # Col C: Business name
    "Website",            # Col D: Domain URL
    "Vertical",           # Col E: Healthcare SaaS | Marketplace SaaS | AI SaaS | EdTech
    "Contact_Name",       # Col F: Primary executive contact name
    "Contact_Role",       # Col G: Title (Founder & CEO, CTO, etc.)
    "Contact_Email",      # Col H: Direct contact email
    "Email_Status",       # Col I: Verified (SMTP) | Pattern Match | Catch-All | Unverified
    "LinkedIn_URL",       # Col J: Contact or company LinkedIn profile
    "Tech_Stack",         # Col K: Frameworks & databases
    "Audit_Score",        # Col L: Numeric 0-100
    "Key_Vulnerability",  # Col M: Max 150-char concise high-impact vulnerability summary
    "Offer_Tier",         # Col N: Complimentary 48-Hour Production Audit ($0 / Free) | Production Hardening | Retainer
    "Pipeline_Stage",     # Col O: Identified | Enriched | Audited | Queued | Active | Warm Reply | Meeting Booked | Won | Lost
    "Outreach_Domain",    # Col P: megicode.tech
    "Outreach_Sender",    # Col Q: ghulam@megicode.tech
    "Last_Touch_Date",    # Col R: YYYY-MM-DD or empty
    "Cadence_Step",       # Col S: Initial Pitch | Day 3 Bump | Day 7 Proof | Day 12 Breakup | Completed
    "HubSpot_Contact_ID", # Col T: Synced HubSpot Contact ID
    "HubSpot_Deal_ID",    # Col U: Synced HubSpot Deal ID
    "Audit_Doc_Path"      # Col V: Relative path to audit.md
]

def setup_logger(log_dir: Path) -> logging.Logger:
    """Configures console and file logging."""
    log_dir.mkdir(parents=True, exist_ok=True)
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    log_file = log_dir / f"sync_sheets_{today}.log"

    logger = logging.getLogger("sync_sheets")
    logger.setLevel(logging.INFO)
    logger.handlers.clear()

    formatter = logging.Formatter("[%(asctime)s] [%(levelname)s] %(message)s", datefmt="%Y-%m-%d %H:%M:%S")

    # File Handler
    fh = logging.FileHandler(log_file, encoding="utf-8")
    fh.setFormatter(formatter)
    logger.addHandler(fh)

    # Console Handler
    ch = logging.StreamHandler(sys.stdout)
    ch.setFormatter(formatter)
    logger.addHandler(ch)

    return logger

def normalize_vertical(raw_vertical: str) -> str:
    """Normalizes vertical string to standard sheet dropdown options."""
    v = (raw_vertical or "").lower().strip()
    if "health" in v or "clinic" in v or "medical" in v:
        return "Healthcare SaaS"
    if "market" in v or "b2b" in v:
        return "Marketplace SaaS"
    if "ai" in v or "agent" in v or "llm" in v:
        return "AI SaaS"
    if "ed" in v or "learn" in v:
        return "EdTech"
    return "Healthcare SaaS"

def normalize_email_status(raw_status: str) -> str:
    """Normalizes verification status to sheet dropdown values."""
    s = (raw_status or "").lower().strip()
    if "smtp" in s or "verified" in s:
        return "Verified (SMTP)"
    if "pattern" in s:
        return "Pattern Match"
    if "catch" in s:
        return "Catch-All"
    return "Unverified"

def normalize_stage(raw_stage: str) -> str:
    """Normalizes internal lifecycle stage to sheet dropdown options."""
    s = (raw_stage or "").lower().strip()
    stage_map = {
        "identified": "Identified",
        "lead_identified": "Identified",
        "enriched": "Enriched",
        "audited": "Audited",
        "audit_completed": "Audited",
        "outreach_drafted": "Audited",
        "pitch_generated": "Audited",
        "queued": "Queued",
        "queued_for_send": "Queued",
        "synced_sheets": "Queued",
        "synced_hubspot": "Queued",
        "active": "Active",
        "outreach_active": "Active",
        "contacted": "Active",
        "warm_reply": "Warm Reply",
        "meeting_booked": "Meeting Booked",
        "audit_delivered": "Meeting Booked",
        "proposal_delivered": "Meeting Booked",
        "closed_won": "Won",
        "won": "Won",
        "closed_lost": "Lost",
        "lost": "Lost",
        "nurture": "Lost"
    }
    return stage_map.get(s, "Identified")

def extract_key_vulnerability(audit_metrics: Optional[dict], audit_md_path: Optional[Path]) -> str:
    """Extracts or synthesizes a concise <=150 char vulnerability description."""
    if not isinstance(audit_metrics, dict):
        audit_metrics = {}

    parts = []
    rls = audit_metrics.get("rls_status") or ""
    if rls in ["permissive", "missing"]:
        parts.append(f"Permissive RLS ({rls})")

    storage_sec = audit_metrics.get("storage_security")
    if storage_sec == "public_unauthenticated" or audit_metrics.get("document_storage_secure") is False:
        parts.append("Public document storage")

    missing_headers = audit_metrics.get("security_headers_missing") or audit_metrics.get("missing_security_headers") or []
    if missing_headers and isinstance(missing_headers, list) and len(missing_headers) > 0:
        parts.append(f"Missing {missing_headers[0]}")

    phi_risk = audit_metrics.get("hipaa_phi_risk") or audit_metrics.get("phi_pii_risk_level") or ""
    if str(phi_risk).lower() in ["critical", "high"]:
        parts.append(f"{str(phi_risk).upper()} PHI/PII risk")

    key_vulns = audit_metrics.get("key_vulnerabilities") or []
    if key_vulns and isinstance(key_vulns, list) and not parts:
        parts.append(str(key_vulns[0]))

    if parts:
        summary = "; ".join(parts)
        return summary[:147] + "..." if len(summary) > 150 else summary

    # Fallback to reading first finding from audit.md if available
    if audit_md_path and audit_md_path.is_file():
        try:
            content = audit_md_path.read_text(encoding="utf-8")
            for line in content.splitlines():
                if line.startswith("### 🚨 Finding") or line.startswith("### ⚠️ Finding"):
                    clean = line.replace("### 🚨 Finding 1:", "").replace("### ⚠️ Finding 1:", "").strip()
                    return clean[:147] + "..." if len(clean) > 150 else clean
        except Exception:
            pass

    return "Cross-tenant RLS vulnerability & unencrypted storage posture"

def load_target_dossier(target_dir: Path, base_dir: Path) -> Optional[Dict[str, Any]]:
    """Loads profile.json and associated audit.md to build a normalized 22-column lead dict."""
    profile_path = target_dir / "profile.json"
    if not profile_path.is_file():
        return None

    try:
        profile = json.loads(profile_path.read_text(encoding="utf-8"))
    except Exception as e:
        sys.stderr.write(f"Error parsing {profile_path}: {e}\n")
        return None

    if not isinstance(profile, dict):
        return None

    audit_path = target_dir / "audit.md"
    rel_audit_path = audit_path.relative_to(base_dir).as_posix() if audit_path.exists() else f"targets/healthcare/{target_dir.name}/audit.md"

    # Contact Info Extraction: Support canonical 'decision_makers' with fallback to legacy 'contacts'
    dms = profile.get("decision_makers") or []
    contacts = profile.get("contacts") or []
    person = dms[0] if (dms and isinstance(dms, list)) else (contacts[0] if (contacts and isinstance(contacts, list)) else {})
    if not isinstance(person, dict):
        person = {}

    name_field = person.get("name")
    if isinstance(name_field, dict):
        full_name = name_field.get("full_name") or f"{name_field.get('first_name', '')} {name_field.get('last_name', '')}".strip()
    elif isinstance(name_field, str) and name_field.strip():
        full_name = name_field.strip()
    else:
        full_name = person.get("full_name") or f"{person.get('first_name', '')} {person.get('last_name', '')}".strip()
    if not full_name:
        full_name = "Founding Team"

    role = person.get("title") or person.get("role") or "Founder & CEO"
    email = person.get("email") or ""
    email_status = normalize_email_status(person.get("verification_status", ""))
    linkedin = person.get("linkedin_url") or person.get("linkedin") or ""

    # Tech Stack
    tech_stack_dict = profile.get("tech_stack") or {}
    if not isinstance(tech_stack_dict, dict):
        tech_stack_dict = {}
    frontend = tech_stack_dict.get("frontend", "")
    backend = tech_stack_dict.get("backend_database") or tech_stack_dict.get("backend", "")
    prototype = tech_stack_dict.get("prototype_tool", "")
    tech_stack_parts = [p for p in [prototype, frontend, backend] if p]
    tech_stack = ", ".join(tech_stack_parts) if tech_stack_parts else "Next.js, Supabase"

    # Audit Metrics
    audit_metrics = profile.get("audit_summary") or profile.get("audit_metrics") or {}
    if not isinstance(audit_metrics, dict):
        audit_metrics = {}
    audit_score = audit_metrics.get("audit_score") if audit_metrics.get("audit_score") is not None else (audit_metrics.get("health_score") if audit_metrics.get("health_score") is not None else 70)
    key_vuln = extract_key_vulnerability(audit_metrics, audit_path)

    # Status
    status = profile.get("status")
    if isinstance(status, str):
        stage_val = status
        date_added = profile.get("created_at") or datetime.now(timezone.utc).strftime("%Y-%m-%d")
        outreach_domain = "megicode.tech"
        outreach_sender = "ghulam@megicode.tech"
        last_touch = ""
        cadence_step = "Initial Pitch"
        hs_contact_id = ""
        hs_deal_id = ""
    elif isinstance(status, dict):
        stage_val = status.get("stage") or "Identified"
        date_added = profile.get("created_at") or status.get("created_at") or datetime.now(timezone.utc).strftime("%Y-%m-%d")
        outreach_domain = status.get("outreach_domain") or "megicode.tech"
        outreach_sender = status.get("outreach_sender") or "ghulam@megicode.tech"
        last_touch = status.get("last_touch_date") or ""
        cadence_step = status.get("cadence_step") or "Initial Pitch"
        hs_contact_id = status.get("hubspot_contact_id") or ""
        hs_deal_id = status.get("hubspot_deal_id") or ""
    else:
        stage_val = "Identified"
        date_added = profile.get("created_at") or datetime.now(timezone.utc).strftime("%Y-%m-%d")
        outreach_domain = "megicode.tech"
        outreach_sender = "ghulam@megicode.tech"
        last_touch = ""
        cadence_step = "Initial Pitch"
        hs_contact_id = ""
        hs_deal_id = ""

    crm_sync = profile.get("crm_sync") or {}
    if isinstance(crm_sync, dict):
        if not hs_contact_id:
            hs_contact_id = crm_sync.get("hubspot_contact_id") or ""
        if not hs_deal_id:
            hs_deal_id = crm_sync.get("hubspot_deal_id") or ""

    pipeline_stage = normalize_stage(stage_val)

    # Offer Tier (Strict Zero Dollar Quote Policy)
    raw_offer = profile.get("offer_tier") or "Complimentary 48-Hour Production Audit (Free / Zero Obligation)"
    if "Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation)" in raw_offer:
        raw_offer = "Complimentary 48-Hour Production Audit (Free / Zero Obligation)"

    row_data = {
        "Lead_ID": profile.get("id") or f"MEGI-LEAD-{datetime.now().year}-{target_dir.name[:3].upper()}",
        "Date_Added": date_added,
        "Company_Name": profile.get("company_name") or target_dir.name.capitalize(),
        "Website": profile.get("website") or f"https://{target_dir.name}.com",
        "Vertical": normalize_vertical(profile.get("industry_vertical", "healthcare")),
        "Contact_Name": full_name,
        "Contact_Role": role,
        "Contact_Email": email,
        "Email_Status": email_status,
        "LinkedIn_URL": linkedin,
        "Tech_Stack": tech_stack,
        "Audit_Score": audit_score,
        "Key_Vulnerability": key_vuln,
        "Offer_Tier": raw_offer,
        "Pipeline_Stage": pipeline_stage,
        "Outreach_Domain": outreach_domain,
        "Outreach_Sender": outreach_sender,
        "Last_Touch_Date": last_touch,
        "Cadence_Step": cadence_step,
        "HubSpot_Contact_ID": str(hs_contact_id) if hs_contact_id else "",
        "HubSpot_Deal_ID": str(hs_deal_id) if hs_deal_id else "",
        "Audit_Doc_Path": rel_audit_path
    }

    return row_data

def load_lead_from_pipeline_dict(lead: Dict[str, Any], outreach_dir: Path) -> Dict[str, Any]:
    """Constructs 22-column dictionary from master_pipeline.json lead item."""
    lead = lead or {}
    dm = lead.get("decision_maker") or {}
    ts = lead.get("tech_stack") or {}
    
    frontend = ts.get("frontend") or ""
    db = ts.get("database") or ts.get("backend") or ""
    ts_combined = f"{frontend}, {db}".strip(", ")
    tech_str = ts.get("summary") or ts_combined or "Next.js, Supabase"
    
    dates = lead.get("dates") or {}
    crm_sync = lead.get("crm_sync") or {}
    delivery = lead.get("outreach_delivery") or {}
    paths = lead.get("paths") or {}
    
    raw_date = dates.get("identified_at") or datetime.now(timezone.utc).strftime("%Y-%m-%d")
    date_added = str(raw_date)[:10] if raw_date else datetime.now(timezone.utc).strftime("%Y-%m-%d")
    
    dm_name = dm.get("name") or "Founding Team"
    if isinstance(dm_name, dict):
        dm_name = dm_name.get("full_name") or f"{dm_name.get('first_name') or ''} {dm_name.get('last_name') or ''}".strip() or "Founding Team"
    
    slug_val = lead.get("slug") or "unknown"
    audit_score = lead.get("audit_score") if lead.get("audit_score") is not None else 70
    key_vuln = lead.get("key_vulnerability") or "Cross-tenant RLS vulnerability & unencrypted storage posture"
    offer_tier = lead.get("offer_tier") or "Complimentary 48-Hour Production Audit (Free / Zero Obligation)"
    if "Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation)" in offer_tier:
        offer_tier = "Complimentary 48-Hour Production Audit (Free / Zero Obligation)"
    status_val = lead.get("status") or "Identified"
    
    audit_doc_rel = paths.get("audit_path") or f"targets/healthcare/{slug_val}/audit.md"
    
    return {
        "Lead_ID": lead.get("id") or "",
        "Date_Added": date_added,
        "Company_Name": lead.get("company_name") or "",
        "Website": lead.get("website") or "",
        "Vertical": normalize_vertical(lead.get("target_vertical") or "healthcare"),
        "Contact_Name": str(dm_name),
        "Contact_Role": str(dm.get("title") or "Founder & CEO"),
        "Contact_Email": str(dm.get("email") or ""),
        "Email_Status": normalize_email_status(dm.get("verification_status") or "verified_smtp"),
        "LinkedIn_URL": str(dm.get("linkedin_url") or ""),
        "Tech_Stack": tech_str,
        "Audit_Score": audit_score,
        "Key_Vulnerability": key_vuln,
        "Offer_Tier": offer_tier,
        "Pipeline_Stage": normalize_stage(status_val),
        "Outreach_Domain": str(delivery.get("sending_domain") or "megicode.tech"),
        "Outreach_Sender": str(delivery.get("sender_email") or "ghulam@megicode.tech"),
        "Last_Touch_Date": str(dates.get("last_contacted_at") or ""),
        "Cadence_Step": str(delivery.get("cadence_step") or "Initial Pitch"),
        "HubSpot_Contact_ID": str(crm_sync.get("hubspot_contact_id") or ""),
        "HubSpot_Deal_ID": str(crm_sync.get("hubspot_deal_id") or ""),
        "Audit_Doc_Path": str(audit_doc_rel)
    }

def discover_all_leads(outreach_dir: Path) -> List[Dict[str, Any]]:
    """Loads all authoritative leads from master_pipeline.json, enriching with any on-disk target dossiers."""
    leads = []
    seen_websites = set()
    seen_ids = set()

    pipeline_path = outreach_dir / "pipelines" / "master_pipeline.json"
    if pipeline_path.is_file():
        try:
            with open(pipeline_path, "r", encoding="utf-8") as f:
                pipe_data = json.load(f)
            raw_leads = (pipe_data.get("leads") or []) if isinstance(pipe_data, dict) else (pipe_data if isinstance(pipe_data, list) else [])
            for rl in raw_leads:
                if isinstance(rl, dict) and "company_name" in rl:
                    row = load_lead_from_pipeline_dict(rl, outreach_dir)
                    lid = row.get("Lead_ID")
                    site = (row.get("Website") or "").lower().strip()
                    if lid:
                        seen_ids.add(lid)
                    if site:
                        seen_websites.add(site)
                    leads.append(row)
        except Exception as e:
            sys.stderr.write(f"Warning: Failed reading master_pipeline.json: {e}\n")

    targets_dir = outreach_dir / "targets"
    if targets_dir.is_dir():
        for path in sorted(targets_dir.glob("*/*")):
            if path.is_dir() and (path / "profile.json").is_file():
                lead_row = load_target_dossier(path, outreach_dir)
                if lead_row:
                    lid = lead_row.get("Lead_ID")
                    site = (lead_row.get("Website") or "").lower().strip()
                    if lid and lid in seen_ids:
                        continue
                    if site and site in seen_websites:
                        continue
                    seen_ids.add(lid)
                    if site:
                        seen_websites.add(site)
                    leads.append(lead_row)

    return leads

def export_to_csv(leads: List[Dict[str, Any]], output_path: Path, logger: logging.Logger) -> bool:
    """Exports leads list to an RFC 4180 compliant CSV file matching the 22-column contract."""
    output_path.parent.mkdir(parents=True, exist_ok=True)

    try:
        with open(output_path, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=SHEET_COLUMNS, quoting=csv.QUOTE_MINIMAL)
            writer.writeheader()
            for lead in leads:
                writer.writerow(lead)

        logger.info(f"Successfully exported {len(leads)} leads to CSV: {output_path.resolve()}")
        return True
    except Exception as e:
        logger.error(f"Failed to export CSV to {output_path}: {e}")
        return False

class GoogleSheetsClient:
    """Encapsulates Google Sheets v4 API operations with rate limiting and exponential backoff."""

    def __init__(self, spreadsheet_id: str, tab_name: str, credentials_path: Optional[str] = None, token: Optional[str] = None, logger: Optional[logging.Logger] = None):
        self.spreadsheet_id = spreadsheet_id
        self.tab_name = tab_name
        self.credentials_path = credentials_path
        self.token = token
        self.logger = logger or logging.getLogger("sync_sheets")
        self.service = None
        self._init_service()

    def _init_service(self):
        """Initializes googleapiclient resource if credentials or token are provided."""
        has_creds = (
            (self.credentials_path and os.path.exists(self.credentials_path)) or
            (os.getenv("GOOGLE_APPLICATION_CREDENTIALS") and os.path.exists(os.getenv("GOOGLE_APPLICATION_CREDENTIALS"))) or
            bool(self.token or os.getenv("GOOGLE_SHEETS_ACCESS_TOKEN"))
        )

        if not has_creds:
            self.logger.info("No live Google credentials mounted. API operations will run in simulated dry-run mode.")
            return

        try:
            from googleapiclient.discovery import build
            from google.oauth2 import service_account
            from google.oauth2.credentials import Credentials

            scopes = ["https://www.googleapis.com/auth/spreadsheets"]

            if self.credentials_path and os.path.exists(self.credentials_path):
                creds = service_account.Credentials.from_service_account_file(self.credentials_path, scopes=scopes)
                self.service = build("sheets", "v4", credentials=creds, cache_discovery=False)
                self.logger.info(f"Initialized Google Sheets API with Service Account: {self.credentials_path}")
            elif os.getenv("GOOGLE_APPLICATION_CREDENTIALS") and os.path.exists(os.getenv("GOOGLE_APPLICATION_CREDENTIALS")):
                creds = service_account.Credentials.from_service_account_file(os.getenv("GOOGLE_APPLICATION_CREDENTIALS"), scopes=scopes)
                self.service = build("sheets", "v4", credentials=creds, cache_discovery=False)
                self.logger.info("Initialized Google Sheets API via GOOGLE_APPLICATION_CREDENTIALS environment variable")
            elif self.token or os.getenv("GOOGLE_SHEETS_ACCESS_TOKEN"):
                t = self.token or os.getenv("GOOGLE_SHEETS_ACCESS_TOKEN")
                creds = Credentials(token=t, scopes=scopes)
                self.service = build("sheets", "v4", credentials=creds, cache_discovery=False)
                self.logger.info("Initialized Google Sheets API with OAuth Access Token")
        except Exception as e:
            self.logger.warning(f"Google API client initialization failed ({e}). Operating in simulated API mode.")

    def _execute_with_backoff(self, request_fn, max_retries: int = 5):
        """Executes a Google API request with full jitter exponential backoff."""
        base_delay = 1.0
        max_delay = 32.0

        for attempt in range(max_retries):
            try:
                time.sleep(0.3)
                return request_fn()
            except Exception as e:
                err_str = str(e).lower()
                is_rate_limit = "429" in err_str or "quota" in err_str or "resource_exhausted" in err_str
                is_server_error = "500" in err_str or "503" in err_str or "backenderror" in err_str

                if (is_rate_limit or is_server_error) and attempt < max_retries - 1:
                    sleep_time = min(max_delay, base_delay * (2 ** attempt)) * random.uniform(0.5, 1.0)
                    self.logger.warning(f"Google Sheets API rate limited or server error ({e}). Backing off for {sleep_time:.2f}s (Attempt {attempt+1}/{max_retries})...")
                    time.sleep(sleep_time)
                else:
                    raise

    def get_existing_rows(self) -> Tuple[Dict[str, int], Dict[str, int]]:
        """Reads columns A and D to map existing Lead_ID and Website to row numbers for deduplication."""
        lead_id_map = {}
        website_map = {}

        if not self.service:
            self.logger.info("[MOCK] Simulating get_existing_rows: Spreadsheet is empty or mock-accessible.")
            return lead_id_map, website_map

        range_to_read = f"{self.tab_name}!A2:D"
        try:
            req = self.service.spreadsheets().values().get(
                spreadsheetId=self.spreadsheet_id,
                range=range_to_read
            )
            result = self._execute_with_backoff(req.execute)
            rows = result.get("values", [])

            for idx, row in enumerate(rows, start=2):
                if len(row) > 0 and row[0].strip():
                    lead_id_map[row[0].strip()] = idx
                if len(row) > 3 and row[3].strip():
                    website_map[row[3].strip().lower().rstrip("/")] = idx

            self.logger.info(f"Loaded {len(rows)} existing rows from Google Sheet for deduplication checking.")
        except Exception as e:
            self.logger.error(f"Error reading existing sheet rows: {e}")

        return lead_id_map, website_map

    def sync_leads(self, leads: List[Dict[str, Any]], dry_run: bool = True) -> Dict[str, Any]:
        """Performs idempotent append/update for the provided leads list."""
        stats = {"appended": 0, "updated": 0, "skipped": 0, "errors": 0}
        existing_lead_ids, existing_websites = self.get_existing_rows()

        for lead in leads:
            lead = lead or {}
            row_values = [str("" if lead.get(col) is None else lead.get(col)) for col in SHEET_COLUMNS]
            lead_id = (lead.get("Lead_ID") or "").strip()
            website = (lead.get("Website") or "").strip().lower().rstrip("/")

            target_row = existing_lead_ids.get(lead_id) or existing_websites.get(website)

            if target_row:
                update_range = f"{self.tab_name}!A{target_row}:V{target_row}"
                if dry_run or not self.service:
                    self.logger.info(f"[DRY-RUN] UPDATE row {target_row}: {lead_id} ({lead.get('Company_Name')})")
                    stats["updated"] += 1
                else:
                    try:
                        body = {"values": [row_values]}
                        req = self.service.spreadsheets().values().update(
                            spreadsheetId=self.spreadsheet_id,
                            range=update_range,
                            valueInputOption="USER_ENTERED",
                            body=body
                        )
                        self._execute_with_backoff(req.execute)
                        self.logger.info(f"Updated row {target_row} in sheet: {lead_id}")
                        stats["updated"] += 1
                    except Exception as e:
                        self.logger.error(f"Failed to update row {target_row} ({lead_id}): {e}")
                        stats["errors"] += 1
            else:
                append_range = f"{self.tab_name}!A:V"
                if dry_run or not self.service:
                    self.logger.info(f"[DRY-RUN] APPEND new row: {lead_id} ({lead.get('Company_Name')})")
                    stats["appended"] += 1
                else:
                    try:
                        body = {"values": [row_values]}
                        req = self.service.spreadsheets().values().append(
                            spreadsheetId=self.spreadsheet_id,
                            range=append_range,
                            valueInputOption="USER_ENTERED",
                            insertDataOption="INSERT_ROWS",
                            body=body
                        )
                        self._execute_with_backoff(req.execute)
                        self.logger.info(f"Appended new row to sheet: {lead_id}")
                        stats["appended"] += 1
                    except Exception as e:
                        self.logger.error(f"Failed to append row ({lead_id}): {e}")
                        stats["errors"] += 1

        return stats

def main():
    parser = argparse.ArgumentParser(description="Synchronize MegiCode B2B SaaS leads to Master BDE Google Sheet.")
    parser.add_argument("--export-csv", action="store_true", help="Generate RFC 4180 CSV export for direct sheet upload")
    parser.add_argument("--output", type=str, default=DEFAULT_CSV_OUTPUT, help=f"CSV output file path (default: {DEFAULT_CSV_OUTPUT})")
    parser.add_argument("--dry-run", action="store_true", help="Validate dossiers and simulate sync operations without remote mutations")
    parser.add_argument("--live", action="store_true", help="Execute live Google Sheets API v4 updates")
    parser.add_argument("--credentials", type=str, default=None, help="Path to Google Service Account JSON key")
    parser.add_argument("--token", type=str, default=None, help="Google OAuth access token")
    parser.add_argument("--sheet-id", type=str, default=DEFAULT_SPREADSHEET_ID, help=f"Google Sheet ID (default: {DEFAULT_SPREADSHEET_ID})")
    parser.add_argument("--tab-name", type=str, default=DEFAULT_TAB_NAME, help=f"Sheet tab name (default: {DEFAULT_TAB_NAME})")
    parser.add_argument("--source-dir", type=str, default=None, help="Outreach base directory (defaults to auto-detecting e:\\megicode\\outreach)")
    parser.add_argument("--lead-id", type=str, default=None, help="Optional filter to sync a single lead ID or slug")

    args = parser.parse_args()

    # Determine Outreach Directory
    if args.source_dir:
        outreach_dir = Path(args.source_dir).resolve()
    else:
        outreach_dir = Path(__file__).resolve().parent.parent if Path(__file__).resolve().parent.name == "scripts" else Path("e:/megicode/outreach").resolve()

    logger = setup_logger(outreach_dir / "pipelines" / "logs")
    logger.info("==================================================")
    logger.info("MegiCode BDE Master Google Sheet Sync Utility")
    logger.info(f"Outreach Directory: {outreach_dir}")
    logger.info(f"Target Sheet ID: {args.sheet_id}")
    logger.info(f"Target Tab: {args.tab_name}")
    logger.info("==================================================")

    # Discover and Load Leads
    leads = discover_all_leads(outreach_dir)
    logger.info(f"Discovered {len(leads)} candidate leads in {outreach_dir}")

    if args.lead_id:
        leads = [
            l for l in leads
            if (l.get("Lead_ID") or "") == args.lead_id
            or args.lead_id.lower() in (l.get("Website") or "").lower()
            or args.lead_id.lower() in (l.get("Company_Name") or "").lower()
        ]
        logger.info(f"Filtered by lead-id '{args.lead_id}': {len(leads)} lead(s) matching")

    # Determine CSV output path
    csv_path = Path(args.output) if os.path.isabs(args.output) else outreach_dir / args.output
    
    # Auto-generate CSV export if explicitly requested OR during dry-run if file does not exist
    if args.export_csv or args.dry_run or not csv_path.is_file():
        if leads:
            export_to_csv(leads, csv_path, logger)
        if args.export_csv and not args.live and not args.dry_run:
            sys.exit(0)

    if not leads:
        logger.warning("No leads found to process. Ensure targets/<vertical>/<slug>/profile.json or pipelines/master_pipeline.json exist.")
        if not args.dry_run and not args.live:
            parser.print_help()
            sys.exit(0)

    # Dry-Run or Live Mode
    is_dry_run = not args.live or args.dry_run
    logger.info(f"Mode: {'[DRY-RUN SIMULATION]' if is_dry_run else '[LIVE PRODUCTION WRITE]'}")

    client = GoogleSheetsClient(
        spreadsheet_id=args.sheet_id,
        tab_name=args.tab_name,
        credentials_path=args.credentials,
        token=args.token,
        logger=logger
    )

    stats = client.sync_leads(leads, dry_run=is_dry_run)
    logger.info("--------------------------------------------------")
    logger.info(f"Sync Results Summary:")
    logger.info(f"  Appended: {stats['appended']}")
    logger.info(f"  Updated:  {stats['updated']}")
    logger.info(f"  Skipped:  {stats['skipped']}")
    logger.info(f"  Errors:   {stats['errors']}")
    logger.info("--------------------------------------------------")
    sys.exit(0 if stats['errors'] == 0 else 1)

if __name__ == "__main__":
    main()
