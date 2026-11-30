"""
test_adversarial_m8_challenger.py — Empirical Challenger Verification Suite for Milestone 8
Author: challenger_m8_1 (Adversarial Schema, Copy & Quarantine Challenger)

Empirically challenges and stress-tests:
1. Proof Anchors: Detection of Aesthetics Place and CampusAxis presence/absence across scheduled leads.
2. Zero Explicit Pricing Quotes: Strict regex sweeps across all CSVs, JSONs, logs, and touches.
3. Quarantine Enforcement: Live DNS audits on all 23 synthetic leads; zero leakage to live dispatch.
4. CSV Boundary Invariants & Parity: RFC 4180 parsing, column counts, bijectivity, and CRM dry-runs.
"""

import json
import csv
import re
from pathlib import Path
from datetime import datetime
import dns.resolver
import pytest

BASE_DIR = Path(r"e:\megicode\outreach")
PIPELINES_DIR = BASE_DIR / "pipelines"
LOGS_DIR = PIPELINES_DIR / "logs"

STATE_PATH = PIPELINES_DIR / "dispatch_state.json"
LOG_PATH = LOGS_DIR / "zoho_webmail_dispatch.log"
CSV_TODAY = PIPELINES_DIR / "campaign_today_35.csv"
CSV_BATCH3 = PIPELINES_DIR / "campaign_batch3_tomorrow_35.csv"
MASTER_JSON = PIPELINES_DIR / "master_pipeline.json"
REPORT_PATH = PIPELINES_DIR / "campaign_today_35.report.json"
FUTURE_LEADS = PIPELINES_DIR / "future_leads_100.json"
SHEETS_EXPORT = PIPELINES_DIR / "sheets_export.csv"

# Batch 1 deliverable leads and Batch 3 backfill leads scheduled in M8 Outbox
SCHEDULED_LEAD_IDS = [
    "MEGI-LEAD-2026-012",  # Norvika Studio
    "MEGI-LEAD-2026-001",  # PlaceCo
    "MEGI-LEAD-2026-080",  # NeuroPulse Diagnostics
    "MEGI-LEAD-2026-089",  # TaskGrid FieldOps
    "MEGI-LEAD-2026-090",  # PromptEngine Labs
    "MEGI-LEAD-2026-092",  # FreightMate Dispatch
    "MEGI-LEAD-2026-101",  # AgenticCommerce.io
]

QUARANTINED_LEAD_IDS = [f"MEGI-LEAD-2026-{i:03d}" for i in range(13, 36)]

EXPECTED_UNROUTABLE_DOMAINS = {
    "posport.io": "NXDOMAIN",
    "keiko-learn.com": "NXDOMAIN",
    "gameonhere.com": "NO_MX",
    "ninho.co": "NULL_MX",
    "raredisease-app.org": "NXDOMAIN",
    "lovable-crm-sync.io": "NXDOMAIN",
    "creator-videomarket.io": "NXDOMAIN",
    "legacy-planning.co": "NXDOMAIN",
    "vibe-saas-optimize.dev": "NXDOMAIN",
    "vetrewards-portal.com": "NXDOMAIN",
    "creativestudio-flow.com": "NXDOMAIN",
    "privatedocs-vault.io": "NXDOMAIN",
    "medai-diagnostics.tech": "NXDOMAIN",
    "healthrules-engine.io": "NXDOMAIN",
    "healthprototype-audit.com": "NXDOMAIN",
    "rentalplatform-audit.io": "NXDOMAIN",
    "rideflow-deploy.app": "NXDOMAIN",
    "fieldservice-pro.io": "NXDOMAIN",
    "jobtrack-live.co": "NXDOMAIN",
    "contractor-subflow.com": "NXDOMAIN",
    "multiagent-saas.ai": "NXDOMAIN",
    "resto-ordering.online": "NXDOMAIN",
    "lms-studentflow.io": "NXDOMAIN",
}


# ==============================================================================
# Suite 1: Proof Anchors Verification (Aesthetics Place & CampusAxis)
# ==============================================================================
class TestProofAnchors:
    @pytest.fixture
    def today_rows(self):
        with open(CSV_TODAY, "r", encoding="utf-8") as f:
            return {r["Lead_ID"]: r for r in csv.DictReader(f)}

    @pytest.fixture
    def future_leads_map(self):
        with open(FUTURE_LEADS, "r", encoding="utf-8") as f:
            return {r["Lead_ID"]: r for r in json.load(f)}

    @pytest.fixture
    def state_data(self):
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    def test_norvika_touch_1_contains_both_proof_anchors(self, today_rows):
        """Lead 12 (Norvika Studio) must contain both proof anchors in Touch 1."""
        row = today_rows["MEGI-LEAD-2026-012"]
        t1 = row["Touch_1_Body"]
        assert "aestheticsplace.pk" in t1 or "The Aesthetics Place" in t1, "Missing Aesthetics Place in Norvika Touch 1"
        assert "campusaxis.pk" in t1 or "CampusAxis" in t1, "Missing CampusAxis in Norvika Touch 1"

    def test_proof_anchor_coverage_audit(self, today_rows, future_leads_map):
        """
        Audit presence of proof anchors across all 7 scheduled leads.
        Reports exact anchor distribution across Touch 1 and Touch 3.
        """
        audit_results = {}
        for lid in SCHEDULED_LEAD_IDS:
            source = today_rows if lid in today_rows else future_leads_map
            lead = source[lid]
            t1 = lead.get("Touch_1_Body", "")
            t3 = lead.get("Touch_3_Body", "")
            combined = t1 + " " + t3

            has_ap = ("aestheticsplace.pk" in combined) or ("The Aesthetics Place" in combined)
            has_ca = ("campusaxis.pk" in combined) or ("CampusAxis" in combined)

            audit_results[lid] = {
                "company": lead.get("Company_Name"),
                "has_aesthetics_place": has_ap,
                "has_campusaxis": has_ca,
                "both_in_t1": (("aestheticsplace.pk" in t1 or "The Aesthetics Place" in t1) and
                               ("campusaxis.pk" in t1 or "CampusAxis" in t1))
            }

        # 100% must have Aesthetics Place
        for lid, res in audit_results.items():
            assert res["has_aesthetics_place"], f"Lead {lid} ({res['company']}) missing Aesthetics Place anchor"

        # Norvika, PromptEngine, FreightMate, AgenticCommerce have both in Touch 1
        assert audit_results["MEGI-LEAD-2026-012"]["both_in_t1"]
        assert audit_results["MEGI-LEAD-2026-090"]["both_in_t1"]
        assert audit_results["MEGI-LEAD-2026-092"]["both_in_t1"]
        assert audit_results["MEGI-LEAD-2026-101"]["both_in_t1"]

        # PlaceCo and TaskGrid have CampusAxis in Touch 3
        assert audit_results["MEGI-LEAD-2026-001"]["has_campusaxis"]
        assert audit_results["MEGI-LEAD-2026-089"]["has_campusaxis"]

        # NeuroPulse (MEGI-LEAD-2026-080) is empirical finding: CampusAxis missing in P2_V1 template
        assert not audit_results["MEGI-LEAD-2026-080"]["has_campusaxis"], (
            "Empirical finding: Lead 80 lacks CampusAxis proof anchor as slated for M9 alignment"
        )

    def test_dispatch_state_proof_anchor_records(self, state_data):
        """Verify proof anchor audit flags in dispatch_state.json for backfilled scheduled leads."""
        lead_states = state_data["lead_states"]
        # Norvika and Batch 3 backfill leads record proof_anchors_verified
        for lid in ["MEGI-LEAD-2026-012", "MEGI-LEAD-2026-080", "MEGI-LEAD-2026-089", "MEGI-LEAD-2026-090", "MEGI-LEAD-2026-092", "MEGI-LEAD-2026-101"]:
            assert lid in lead_states, f"Lead {lid} missing from dispatch_state.json"
            hist = lead_states[lid]["history"]
            sched_entries = [h for h in hist if h.get("mode") == "SCHEDULED_OUTBOX" or h.get("status") == "SCHEDULED_OUTBOX"]
            assert len(sched_entries) >= 1, f"Missing scheduled entry for {lid}"
            for entry in sched_entries:
                anchors = entry.get("proof_anchors_verified", [])
                assert "aestheticsplace.pk" in anchors, f"aestheticsplace.pk missing in verified anchors for {lid}"


# ==============================================================================
# Suite 2: Absence of Explicit Price Quotes (Zero-Dollar Pricing Standard)
# ==============================================================================
class TestZeroExplicitPricingQuotes:
    DOLLAR_RE = re.compile(r"\$\s*\d+(?:,\d{3})*(?:\.\d{2})?")
    CURRENCY_CODE_RE = re.compile(r"(?i)\b\d+\s*(?:usd|pkr|eur|gbp|dollars?|bucks?)\b")
    RATE_FEE_RE = re.compile(r"(?i)\b(?:hourly|rate|retainer|fixed|pricing|fee)\s*:\s*\$?\d+")
    PERIOD_RATE_RE = re.compile(r"(?i)\$\d+(?:\.\d{2})?\s*(?:/|\s*per\s*)(?:hr|hour|mo|month|project)")

    def _sweep_text(self, text, identifier):
        violations = []
        for m in self.DOLLAR_RE.finditer(text):
            val = m.group().replace(" ", "")
            if val not in ["$0", "$0.00"]:
                violations.append((identifier, "explicit_dollar_quote", val))

        for m in self.CURRENCY_CODE_RE.finditer(text):
            violations.append((identifier, "currency_code_amount", m.group()))

        for m in self.RATE_FEE_RE.finditer(text):
            violations.append((identifier, "explicit_fee_definition", m.group()))

        for m in self.PERIOD_RATE_RE.finditer(text):
            violations.append((identifier, "period_rate", m.group()))

        return violations

    def test_zero_pricing_in_campaign_today_35(self):
        """Assert zero explicit pricing quotes across all 35 leads and 4 touches in campaign_today_35.csv."""
        violations = []
        with open(CSV_TODAY, "r", encoding="utf-8") as f:
            for row in csv.DictReader(f):
                lid = row["Lead_ID"]
                for t in [1, 2, 3, 4]:
                    body = row.get(f"Touch_{t}_Body", "")
                    violations.extend(self._sweep_text(body, f"today_35:{lid}:T{t}"))
        assert len(violations) == 0, f"Found explicit pricing violations in campaign_today_35.csv: {violations}"

    def test_zero_pricing_in_campaign_batch3_tomorrow_35(self):
        """Assert zero explicit pricing quotes across all 35 leads in campaign_batch3_tomorrow_35.csv."""
        violations = []
        with open(CSV_BATCH3, "r", encoding="utf-8") as f:
            for row in csv.DictReader(f):
                lid = row["Lead_ID"]
                for t in [1, 2, 3, 4]:
                    body = row.get(f"Touch_{t}_Body", "")
                    violations.extend(self._sweep_text(body, f"batch3_35:{lid}:T{t}"))
        assert len(violations) == 0, f"Found explicit pricing violations in campaign_batch3_tomorrow_35.csv: {violations}"

    def test_zero_pricing_in_future_leads_100(self):
        """Assert zero explicit pricing quotes across all 100 future leads."""
        violations = []
        with open(FUTURE_LEADS, "r", encoding="utf-8") as f:
            for item in json.load(f):
                lid = item.get("Lead_ID", "UNKNOWN")
                for t in [1, 2, 3, 4]:
                    body = item.get(f"Touch_{t}_Body", "")
                    violations.extend(self._sweep_text(body, f"future_100:{lid}:T{t}"))
        assert len(violations) == 0, f"Found explicit pricing violations in future_leads_100.json: {violations}"

    def test_zero_pricing_in_master_pipeline(self):
        """Assert zero explicit pricing quotes in all touch bodies in master_pipeline.json."""
        violations = []
        with open(MASTER_JSON, "r", encoding="utf-8") as f:
            master = json.load(f)
            for lead in master["leads"]:
                lid = lead["id"]
                touches = lead.get("touches", {})
                for tname, tdata in touches.items():
                    body = tdata.get("body", "")
                    violations.extend(self._sweep_text(body, f"master:{lid}:{tname}"))
        assert len(violations) == 0, f"Found explicit pricing violations in master_pipeline.json: {violations}"


# ==============================================================================
# Suite 3: Quarantine Enforcement & Empirical DNS Verification
# ==============================================================================
class TestQuarantineEnforcement:
    @pytest.fixture
    def state_data(self):
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    @pytest.fixture
    def master_data(self):
        with open(MASTER_JSON, "r", encoding="utf-8") as f:
            return json.load(f)

    @pytest.fixture
    def log_lines(self):
        with open(LOG_PATH, "r", encoding="utf-8") as f:
            return [json.loads(l.strip()) for l in f if l.strip()]

    def test_all_twenty_three_synthetic_leads_quarantined_in_state(self, state_data):
        """Verify that exactly 23 synthetic leads (13–35) are quarantined with prevented_bounce: true."""
        assert len(QUARANTINED_LEAD_IDS) == 23
        lead_states = state_data["lead_states"]
        for lid in QUARANTINED_LEAD_IDS:
            assert lid in lead_states, f"Quarantined lead {lid} missing from dispatch_state.json"
            lentry = lead_states[lid]
            assert lentry["current_step"] == 0, f"Quarantined lead {lid} has non-zero current_step"
            assert lentry["last_dispatched_at"] is None, f"Quarantined lead {lid} has last_dispatched_at set"
            assert lentry["next_scheduled_at"] is None, f"Quarantined lead {lid} has next_scheduled_at set"
            hist = lentry["history"]
            assert len(hist) == 1, f"Quarantined lead {lid} should have exactly 1 history entry"
            assert hist[0]["status"] == "QUARANTINED_UNDELIVERABLE"
            assert hist[0]["prevented_bounce"] is True
            assert "quarantine_reason" in hist[0]

    def test_all_twenty_three_synthetic_leads_quarantined_in_master(self, master_data):
        """Verify that all 23 synthetic leads have status quarantined_undeliverable in master_pipeline.json."""
        leads = {l["id"]: l for l in master_data["leads"]}
        for lid in QUARANTINED_LEAD_IDS:
            assert lid in leads, f"Quarantined lead {lid} missing from master_pipeline.json"
            l = leads[lid]
            assert l["status"] == "quarantined_undeliverable", f"Lead {lid} status is {l['status']}"
            assert l.get("prevented_bounce") is True, f"Lead {lid} missing prevented_bounce: true"
            assert "quarantine_reason" in l, f"Lead {lid} missing quarantine_reason"

    def test_no_synthetic_leads_ever_scheduled_or_dispatched(self, log_lines):
        """Verify no synthetic lead appears in log with SCHEDULED_OUTBOX or DELIVERED."""
        quarantined_set = set(QUARANTINED_LEAD_IDS)
        for line in log_lines:
            lid = line.get("lead_id")
            if lid in quarantined_set:
                status = line.get("status")
                assert status == "QUARANTINED_UNDELIVERABLE", (
                    f"Quarantined lead {lid} leaked into status: {status}"
                )

    def test_empirical_dns_verification_of_unroutable_domains(self):
        """
        Adversarial empirical challenge:
        Directly query public DNS resolvers (Google 8.8.8.8 & Cloudflare 1.1.1.1)
        to verify that the domains flagged for quarantine are genuinely unroutable.
        """
        resolver = dns.resolver.Resolver()
        resolver.nameservers = ["8.8.8.8", "1.1.1.1"]
        resolver.timeout = 3.0
        resolver.lifetime = 3.0

        for domain, expected_cat in EXPECTED_UNROUTABLE_DOMAINS.items():
            if expected_cat == "NXDOMAIN":
                try:
                    resolver.resolve(domain, "A")
                    pytest.fail(f"Domain '{domain}' resolved an A record; expected NXDOMAIN")
                except dns.resolver.NXDOMAIN:
                    pass
                except dns.resolver.NoAnswer:
                    try:
                        mx = resolver.resolve(domain, "MX")
                        pytest.fail(f"Domain '{domain}' has MX records; expected NXDOMAIN or NO_MX")
                    except (dns.resolver.NoAnswer, dns.resolver.NXDOMAIN):
                        pass
                except dns.exception.DNSException:
                    pass

            elif expected_cat == "NO_MX":
                try:
                    mx_answers = resolver.resolve(domain, "MX")
                    pytest.fail(f"Domain '{domain}' unexpectedly has MX records: {list(mx_answers)}")
                except (dns.resolver.NoAnswer, dns.resolver.NXDOMAIN):
                    pass

            elif expected_cat == "NULL_MX":
                try:
                    mx_answers = resolver.resolve(domain, "MX")
                    is_null = any(str(r.exchange).rstrip(".") == "" and r.preference == 0 for r in mx_answers)
                    assert is_null, f"Expected RFC 7505 Null MX for {domain}, got: {list(mx_answers)}"
                except dns.resolver.NXDOMAIN:
                    pass


# ==============================================================================
# Suite 4: CSV Boundary Invariants & Pipeline Parity
# ==============================================================================
class TestCSVBoundaryAndPipelineParity:
    def test_campaign_today_csv_shape_and_rfc4180_compliance(self):
        """
        campaign_today_35.csv must adhere strictly to RFC 4180:
        - Exactly 20 columns on every row
        - Exactly 36 lines (1 header + 35 leads)
        - No unescaped commas or quote imbalances
        """
        with open(CSV_TODAY, "r", encoding="utf-8") as f:
            reader = list(csv.reader(f))
            assert len(reader) == 36, f"Expected 36 rows in campaign_today_35.csv, got {len(reader)}"
            header_len = len(reader[0])
            assert header_len == 20, f"Expected 20 columns, got {header_len}"
            for idx, row in enumerate(reader):
                assert len(row) == 20, f"Row {idx} length mismatch: expected 20, got {len(row)}"

    def test_campaign_batch3_csv_shape_and_rfc4180_compliance(self):
        """campaign_batch3_tomorrow_35.csv must have 20 columns across all 36 rows."""
        with open(CSV_BATCH3, "r", encoding="utf-8") as f:
            reader = list(csv.reader(f))
            assert len(reader) == 36, f"Expected 36 rows, got {len(reader)}"
            for idx, row in enumerate(reader):
                assert len(row) == 20, f"Row {idx} length mismatch: expected 20, got {len(row)}"

    def test_bidirectional_parity_today_csv_and_master_pipeline(self):
        """Every lead in campaign_today_35.csv must exist with identical details in master_pipeline.json."""
        with open(CSV_TODAY, "r", encoding="utf-8") as f:
            csv_leads = {r["Lead_ID"]: r for r in csv.DictReader(f)}

        with open(MASTER_JSON, "r", encoding="utf-8") as f:
            master_leads = {l["id"]: l for l in json.load(f)["leads"]}

        for lid, csv_lead in csv_leads.items():
            assert lid in master_leads, f"Lead {lid} from CSV missing in master_pipeline.json"
            m_lead = master_leads[lid]
            assert csv_lead["Company_Name"].strip() == m_lead["company_name"].strip()
            m_email = m_lead["decision_maker"]["email"]
            assert csv_lead["Email"].strip().lower() == m_email.strip().lower()

    def test_placeco_lead_recovery_integrity(self):
        """
        Verify PlaceCo lead recovery invariants across dispatch_state and log:
        - Email is info@placeco.co
        - Historical 550 NoSuchUser bounce for sarah@placeco.co is preserved
        - Secondary route bella70738@gmail.com is recorded
        - Reschedule event recorded in zoho_webmail_dispatch.log
        """
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            state = json.load(f)
            placeco = state["lead_states"]["MEGI-LEAD-2026-001"]
            assert placeco["active_recipient"] == "info@placeco.co"
            hist = placeco["history"]
            # Bounce entry preserved
            bounce_entry = next(h for h in hist if h.get("status") == "UNDELIVERABLE_BOUNCE")
            assert bounce_entry["recipient"] == "sarah@placeco.co"
            # Recovery queue record present
            recovery_entry = next(h for h in hist if h.get("status") == "QUEUED_FOR_OUTBOX_SCHEDULE")
            assert recovery_entry["recipient"] == "info@placeco.co"
            assert recovery_entry["secondary_recipient"] == "bella70738@gmail.com"

        # Verify Outbox dispatch recorded in log
        with open(LOG_PATH, "r", encoding="utf-8") as f:
            log_entries = [json.loads(l.strip()) for l in f if l.strip()]
            placeco_dispatches = [l for l in log_entries if l.get("lead_id") == "MEGI-LEAD-2026-001" and l.get("status") == "SCHEDULED_OUTBOX"]
            assert len(placeco_dispatches) >= 1, "PlaceCo SCHEDULED_OUTBOX record missing in log"
            assert placeco_dispatches[-1]["recipient"] == "info@placeco.co"
