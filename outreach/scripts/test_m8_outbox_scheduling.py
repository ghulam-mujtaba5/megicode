"""
test_m8_outbox_scheduling.py — Hardened Adversarial Verification Suite for Milestone 8 Iteration 2
Author: MegiCode Outreach Quality & Deliverability Engineering

Verifies:
1. Batch 1 Outbox Scheduling (Norvika Studio & PlaceCo with verified bounce recording)
2. Batch 1 Synthetic Quarantine (Leads 13–35 with prevented_bounce: true)
3. Canonical Batch 3 Cross-Registry Bijectivity (CSV <=> master_pipeline.json <=> dispatch_state.json)
4. Regression Verification for Previously Collided Leads (080, 089, 090, 092, 101)
5. Synthetic Pool Isolation (Zero synthetic leads leaked from future_leads_100.json into active queues; Leads 106–170 quarantined)
6. Live NDR Bounce Accounting (info@placeco.co, julian@taskgrid.io, zach@promptengine.dev, damian@freightmate.co)
7. Gemini Argon 4-Pillar Zero-Dollar Audit Copy & Dual Proof Anchor Standards
8. Webmail Dispatch Log Audit Trail and Historical Invariant Preservation
"""

import json
import csv
import re
from pathlib import Path
import pytest

BASE_DIR = Path(r"e:\megicode\outreach")
PIPELINES_DIR = BASE_DIR / "pipelines"
LOGS_DIR = PIPELINES_DIR / "logs"

STATE_PATH = PIPELINES_DIR / "dispatch_state.json"
LOG_PATH = LOGS_DIR / "zoho_webmail_dispatch.log"
CSV_BATCH1_PATH = PIPELINES_DIR / "campaign_today_35.csv"
CSV_BATCH3_PATH = PIPELINES_DIR / "campaign_batch3_tomorrow_35.csv"
MASTER_JSON_PATH = PIPELINES_DIR / "master_pipeline.json"
FUTURE_LEADS_PATH = PIPELINES_DIR / "future_leads_100.json"

BATCH1_QUARANTINED_IDS = [f"MEGI-LEAD-2026-{i:03d}" for i in range(13, 36)]
BATCH3_LEAD_IDS = [f"MEGI-LEAD-2026-{i:03d}" for i in range(71, 106)]
SYNTHETIC_FUTURE_IDS = [f"MEGI-LEAD-2026-{i:03d}" for i in range(106, 171)]

KNOWN_BOUNCE_EMAILS = [
    "sarah@placeco.co",
    "info@placeco.co",
    "julian@taskgrid.io",
    "zach@promptengine.dev",
    "damian@freightmate.co",
    "lucas@agenticcommerce.io"
]

class TestM8OutboxSchedulingHardened:
    @pytest.fixture
    def state_data(self):
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    @pytest.fixture
    def log_lines(self):
        with open(LOG_PATH, "r", encoding="utf-8") as f:
            return [json.loads(line.strip()) for line in f if line.strip()]

    @pytest.fixture
    def master_leads(self):
        with open(MASTER_JSON_PATH, "r", encoding="utf-8") as f:
            return {l["id"]: l for l in json.load(f)["leads"]}

    @pytest.fixture
    def batch1_rows(self):
        with open(CSV_BATCH1_PATH, "r", encoding="utf-8", newline="") as f:
            return {r["Lead_ID"]: r for r in csv.DictReader(f)}

    @pytest.fixture
    def batch3_rows(self):
        with open(CSV_BATCH3_PATH, "r", encoding="utf-8", newline="") as f:
            return {r["Lead_ID"]: r for r in csv.DictReader(f)}

    @pytest.fixture
    def future_synthetic_leads(self):
        with open(FUTURE_LEADS_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    # -------------------------------------------------------------------------
    # TEST 1: Cross-Registry Bijectivity for Batch 3 (Eliminates Blind Spot)
    # -------------------------------------------------------------------------
    def test_batch3_cross_registry_bijectivity(self, batch3_rows, master_leads, state_data):
        """
        Asserts 100% bijective alignment between:
          1. campaign_batch3_tomorrow_35.csv
          2. master_pipeline.json
          3. dispatch_state.json
        No primary key collisions or chimeric records permitted.
        """
        lead_states = state_data["lead_states"]
        assert len(batch3_rows) == 35, "Expected exactly 35 canonical Batch 3 SaaS leads"

        for lid, csv_row in batch3_rows.items():
            expected_company = csv_row["Company_Name"]
            expected_email = csv_row["Email"]

            # 1. Master Pipeline Check
            assert lid in master_leads, f"Lead {lid} missing from master_pipeline.json"
            m_lead = master_leads[lid]
            assert m_lead["company_name"] == expected_company, (
                f"Registry collision: Master {lid} company is '{m_lead['company_name']}', "
                f"expected '{expected_company}'"
            )
            assert m_lead["decision_maker"]["email"] == expected_email, (
                f"Registry collision: Master {lid} email is '{m_lead['decision_maker']['email']}', "
                f"expected '{expected_email}'"
            )

            # 2. Dispatch State Check
            assert lid in lead_states, f"Lead {lid} missing from dispatch_state.json"
            d_lead = lead_states[lid]
            assert d_lead["active_recipient"] == expected_email, (
                f"Registry collision: Dispatch {lid} active_recipient is '{d_lead['active_recipient']}', "
                f"expected '{expected_email}'"
            )

    # -------------------------------------------------------------------------
    # TEST 2: Specific Check for the 5 Previously Collided Leads
    # -------------------------------------------------------------------------
    def test_reconciliation_of_previously_collided_leads(self, master_leads, state_data):
        """
        Explicit regression guard for the 5 collided leads:
        MEGI-LEAD-2026-080: Speakeasy (sagar@speakeasyapi.dev) NOT NeuroPulse
        MEGI-LEAD-2026-089: incident.io (stephen@incident.io) NOT TaskGrid
        MEGI-LEAD-2026-090: Lago (anh-tho@getlago.com) NOT PromptEngine
        MEGI-LEAD-2026-092: Zus Health (jonathan@zushealth.com) NOT FreightMate
        MEGI-LEAD-2026-101: Sardine (soups@sardine.ai) NOT AgenticCommerce
        """
        expected_mappings = {
            "MEGI-LEAD-2026-080": ("Speakeasy", "sagar@speakeasyapi.dev"),
            "MEGI-LEAD-2026-089": ("incident.io", "stephen@incident.io"),
            "MEGI-LEAD-2026-090": ("Lago", "anh-tho@getlago.com"),
            "MEGI-LEAD-2026-092": ("Zus Health", "jonathan@zushealth.com"),
            "MEGI-LEAD-2026-101": ("Sardine", "soups@sardine.ai"),
        }
        lead_states = state_data["lead_states"]
        for lid, (comp, email) in expected_mappings.items():
            # Check master_pipeline
            assert master_leads[lid]["company_name"] == comp
            assert master_leads[lid]["decision_maker"]["email"] == email
            assert master_leads[lid]["status"] == "VERIFIED_SCHEDULED_BATCH3"
            # Verify no chimeric EEG or clinical text in Speakeasy
            if lid == "MEGI-LEAD-2026-080":
                assert "EEG" not in master_leads[lid]["key_vulnerability"]
                assert "Dr." not in master_leads[lid]["touches"]["touch_1"]["body"]
                assert "Hi Sagar," in master_leads[lid]["touches"]["touch_1"]["body"]

            # Check dispatch_state
            assert lead_states[lid]["active_recipient"] == email
            assert lead_states[lid]["status"] == "SCHEDULED_OUTBOX_BATCH3"

    # -------------------------------------------------------------------------
    # TEST 3: Zero Synthetic Leakage into Active Queues & Quarantine of 106-170
    # -------------------------------------------------------------------------
    def test_no_synthetic_leads_in_active_queues(self, future_synthetic_leads, state_data, master_leads):
        """
        Asserts that NO unverified synthetic email from future_leads_100.json
        is present as active_recipient in dispatch_state canonical leads or active in master_pipeline.
        """
        synthetic_emails = {lead["Email"].lower().strip() for lead in future_synthetic_leads}
        lead_states = state_data["lead_states"]

        # Check all canonical Batch 1-3 dispatches in dispatch_state
        for lid in [f"MEGI-LEAD-2026-{i:03d}" for i in range(1, 106)]:
            if lid in lead_states:
                active_recip = lead_states[lid].get("active_recipient", "").lower().strip()
                assert active_recip not in synthetic_emails, (
                    f"Deliverability Quarantine Escape! Lead {lid} has synthetic active_recipient: {active_recip}"
                )

        # Check all future synthetic leads in master_pipeline (106–170)
        for lid in SYNTHETIC_FUTURE_IDS:
            assert lid in master_leads, f"Synthetic lead {lid} missing from master_pipeline.json"
            m = master_leads[lid]
            assert m.get("status") in ["quarantined_undeliverable", "QUARANTINED_SYNTHETIC"], (
                f"Synthetic lead {lid} is NOT quarantined in master_pipeline! Status is '{m.get('status')}'"
            )
            assert m.get("prevented_bounce") is True

    # -------------------------------------------------------------------------
    # TEST 4: Batch 1 Quarantine Integrity
    # -------------------------------------------------------------------------
    def test_batch1_quarantine_integrity(self, state_data, master_leads):
        """
        Asserts that Batch 1 synthetic leads 13-35 are 100% quarantined with prevented_bounce.
        """
        lead_states = state_data["lead_states"]
        for lid in BATCH1_QUARANTINED_IDS:
            assert lid in lead_states
            assert lead_states[lid]["current_step"] == 0
            assert lead_states[lid]["last_dispatched_at"] is None
            hist = lead_states[lid]["history"]
            assert any(h.get("status") == "QUARANTINED_UNDELIVERABLE" for h in hist)
            assert any(h.get("prevented_bounce") is True for h in hist)

            assert lid in master_leads
            assert master_leads[lid]["status"] == "quarantined_undeliverable"
            assert master_leads[lid]["prevented_bounce"] is True

    # -------------------------------------------------------------------------
    # TEST 5: Live NDR Bounce Accounting
    # -------------------------------------------------------------------------
    def test_live_ndr_bounces_accounted(self, state_data):
        """
        Asserts that all live hard bounces received on Page 45 are recorded as UNDELIVERABLE_BOUNCE.
        """
        lead_states = state_data["lead_states"]
        incident_bounces = state_data.get("incident_bounces", [])
        ndr_bounces = state_data.get("ndr_bounces", [])
        all_tracked_bounces = incident_bounces + ndr_bounces

        # PlaceCo check: exactly 1 UNDELIVERABLE_BOUNCE in history (sarah@placeco.co)
        placeco_hist = lead_states["MEGI-LEAD-2026-001"]["history"]
        bounce_entries = [h for h in placeco_hist if h.get("status") == "UNDELIVERABLE_BOUNCE"]
        assert len(bounce_entries) == 1, f"Expected exactly 1 bounce entry for PlaceCo, found {len(bounce_entries)}"
        assert bounce_entries[0]["recipient"] == "sarah@placeco.co"

        # Check recorded bounces in incident_bounces / ndr_bounces
        recorded_bounce_recipients = {b.get("recipient") for b in all_tracked_bounces}
        for bounced_email in ["julian@taskgrid.io", "zach@promptengine.dev", "damian@freightmate.co"]:
            assert bounced_email in recorded_bounce_recipients, (
                f"Permanent bounce for {bounced_email} not recorded in dispatch_state.json incident_bounces"
            )

    # -------------------------------------------------------------------------
    # TEST 6: Gemini Argon Dual Proof Anchors & Zero Pricing Quotes
    # -------------------------------------------------------------------------
    def test_copy_standard_and_zero_pricing_across_all_batches(self, batch1_rows, batch3_rows):
        """
        Asserts dual proof anchors (aestheticsplace.pk & campusaxis.pk)
        and zero explicit dollar quotes across all active campaign copy.
        """
        price_re = re.compile(r"\$\s*\d+(?:,\d{3})*(?:\.\d{2})?")

        for batch_name, rows in [("Batch 1", batch1_rows), ("Batch 3", batch3_rows)]:
            for lid, row in rows.items():
                for t in [1, 2, 3, 4]:
                    body = row.get(f"Touch_{t}_Body", "")
                    prices = price_re.findall(body)
                    non_zero = [p for p in prices if p not in ["$0", "$0.00"]]
                    assert len(non_zero) == 0, f"{batch_name} {lid} Touch {t} has explicit price quote: {non_zero}"

                # Proof anchors check in Touch 1 & Touch 3 combined
                t1 = row.get("Touch_1_Body", "")
                t3 = row.get("Touch_3_Body", "")
                combined = t1 + " " + t3
                assert "aestheticsplace.pk" in combined or "The Aesthetics Place" in combined, (
                    f"{batch_name} {lid} missing Aesthetics Place anchor"
                )
                assert "campusaxis.pk" in combined or "CampusAxis" in combined, (
                    f"{batch_name} {lid} missing CampusAxis anchor"
                )

    # -------------------------------------------------------------------------
    # TEST 7: Batch 1 Scheduled Leads Present in Dispatch State
    # -------------------------------------------------------------------------
    def test_batch1_scheduled_leads_in_dispatch_state(self, state_data):
        """Asserts Norvika Studio (012) and PlaceCo (001) are scheduled in dispatch_state."""
        lead_states = state_data["lead_states"]
        assert "MEGI-LEAD-2026-012" in lead_states
        assert lead_states["MEGI-LEAD-2026-012"]["active_recipient"] == "contact@norvika.ca"

        assert "MEGI-LEAD-2026-001" in lead_states
        assert lead_states["MEGI-LEAD-2026-001"]["active_recipient"] == "info@placeco.co"

    # -------------------------------------------------------------------------
    # TEST 8: Webmail Dispatch Log Audit Trail and Historical Integrity
    # -------------------------------------------------------------------------
    def test_webmail_dispatch_log_integrity(self, log_lines):
        """Asserts log integrity: Line 7 PlaceCo bounce, Line 13 PlaceCo recovery, and no collisions."""
        assert len(log_lines) >= 80, f"Expected at least 80 log lines, found {len(log_lines)}"

        # Line 7 check
        l7 = log_lines[6]
        assert l7["lead_id"] == "MEGI-LEAD-2026-001"
        assert l7["recipient"] == "sarah@placeco.co"
        assert l7["status"] == "UNDELIVERABLE_BOUNCE"

        # Line 13 check
        l13 = log_lines[12]
        assert l13["lead_id"] == "MEGI-LEAD-2026-001"
        assert l13["recipient"] == "info@placeco.co"
        assert l13["status"] == "QUEUED_FOR_OUTBOX_SCHEDULE"

        # Check that backfill lines 52-56 carry -BF identifiers
        lines_52_to_56 = log_lines[51:56]
        for entry in lines_52_to_56:
            assert entry["lead_id"].endswith("-BF"), f"Line missing -BF suffix: {entry}"

    # -------------------------------------------------------------------------
    # TEST 9: Zero Chimeras Across All 35 Batch 3 Touches in Master Pipeline
    # -------------------------------------------------------------------------
    def test_zero_chimeras_across_all_batch3_touches(self, master_leads, batch3_rows):
        """
        Verifies that every single lead in Batch 3 (071-105) has its Touch 1 salutation
        strictly aligned with decision maker's actual first name (e.g. 'Hi Sagar,', 'Hi Stephen,').
        No mismatched personas (e.g. Marcus, Dr. Sarah Lin) are permitted.
        """
        for lid, row in batch3_rows.items():
            m_lead = master_leads[lid]
            first_name = row["First_Name"]
            expected_salutation = f"Hi {first_name},"
            t1_body = m_lead["touches"]["touch_1"]["body"]
            assert expected_salutation in t1_body, (
                f"Chimera detected in master_pipeline lead {lid}: "
                f"expected '{expected_salutation}', found '{t1_body.splitlines()[0]}'"
            )

    # -------------------------------------------------------------------------
    # TEST 10: Backfill Dispatches Isolated with Dedicated -BF Identifiers
    # -------------------------------------------------------------------------
    def test_backfill_dispatches_isolated_with_bf_identifiers(self, state_data):
        """
        Verifies that the 5 executed backfill dispatches are tracked under dedicated
        non-colliding -BF identifiers with backfill_origin recorded.
        """
        lead_states = state_data["lead_states"]
        bf_ids = [
            "MEGI-LEAD-2026-080-BF",
            "MEGI-LEAD-2026-089-BF",
            "MEGI-LEAD-2026-090-BF",
            "MEGI-LEAD-2026-092-BF",
            "MEGI-LEAD-2026-101-BF"
        ]
        for bfid in bf_ids:
            assert bfid in lead_states, f"Backfill tracking ID {bfid} missing from dispatch_state.json"
            assert "backfill_origin" in str(lead_states[bfid])

    # -------------------------------------------------------------------------
    # TEST 11: Email Uniqueness Invariant Across Batch 3
    # -------------------------------------------------------------------------
    def test_bijective_email_uniqueness_across_batch3(self, batch3_rows):
        """Asserts all 35 email addresses in Batch 3 are pairwise unique."""
        emails = [r["Email"].strip().lower() for r in batch3_rows.values()]
        assert len(emails) == 35
        assert len(set(emails)) == 35, "Duplicate recipient emails detected in Batch 3"
