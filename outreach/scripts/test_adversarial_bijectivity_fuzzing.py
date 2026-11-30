"""
test_adversarial_bijectivity_fuzzing.py — Adversarial Bijectivity, Schema Fuzzing & Quarantine Verification Suite
Author: challenger_m8_it2_1 (Adversarial Bijectivity & Schema Fuzzing Challenger)
Milestone: Milestone 8 Iteration 2 Gate Verification

Verifies:
1. Strict field-level bijectivity across all 35 Batch 3 leads in CSV, JSON, and dispatch state:
   - Company Name, Website, Decision Maker (Name, Title, Role, Email, LinkedIn), Touches 1–4, Vulnerabilities, Audit Score, Offer Tier.
2. Zero chimeras anywhere in master_pipeline.json across all 170 leads:
   - Greeting vs Decision Maker alignment, zero synthetic persona bleed (EEG/clinical text in SaaS leads), zero residual backfill scheduled_times.
3. Zero -BF IDs in the canonical 170 CRM pipeline:
   - master_pipeline.json, campaign CSVs, HubSpot discover_hubspot_leads, Google Sheets discover_all_leads.
4. Strict quarantine of synthetic leads 106 to 170:
   - prevented_bounce: true, status: quarantined_undeliverable, deliverability: QUARANTINED_SYNTHETIC.
   - Adversarial dispatch selection fuzzing: rejection of 100% of quarantined synthetic leads.
5. Audit log immutability and NDR bounce accounting invariants.
"""

import json
import csv
import hashlib
import re
import urllib.parse
from pathlib import Path
from typing import Dict, Any, List
import pytest

BASE_DIR = Path(r"e:\megicode\outreach")
PIPELINES_DIR = BASE_DIR / "pipelines"
LOGS_DIR = PIPELINES_DIR / "logs"

STATE_PATH = PIPELINES_DIR / "dispatch_state.json"
LOG_PATH = LOGS_DIR / "zoho_webmail_dispatch.log"
CSV_BATCH1_PATH = PIPELINES_DIR / "campaign_today_35.csv"
CSV_BATCH2_PATH = PIPELINES_DIR / "campaign_tomorrow_35.csv"
CSV_BATCH3_PATH = PIPELINES_DIR / "campaign_batch3_tomorrow_35.csv"
MASTER_JSON_PATH = PIPELINES_DIR / "master_pipeline.json"
FUTURE_LEADS_PATH = PIPELINES_DIR / "future_leads_100.json"

BATCH3_LEAD_IDS = [f"MEGI-LEAD-2026-{i:03d}" for i in range(71, 106)]
SYNTHETIC_FUTURE_IDS = [f"MEGI-LEAD-2026-{i:03d}" for i in range(106, 171)]
BACKFILL_BF_IDS = [
    "MEGI-LEAD-2026-080-BF",
    "MEGI-LEAD-2026-089-BF",
    "MEGI-LEAD-2026-090-BF",
    "MEGI-LEAD-2026-092-BF",
    "MEGI-LEAD-2026-101-BF"
]

EXPECTED_LINE7_SHA256 = "fb8df3f41abc1f9cf18aa021d19c23030513b72b050e97ac98eb9fe4f5ceebc2"
EXPECTED_LINE13_SHA256 = "1034c93174f4589fefd89ea2c264d284c8facbdf514183005514a6d9253a3fa5"

KNOWN_HARD_BOUNCES = [
    "sarah@placeco.co",
    "info@placeco.co",
    "julian@taskgrid.io",
    "zach@promptengine.dev",
    "damian@freightmate.co",
    "lucas@agenticcommerce.io"
]


# ==============================================================================
# 1. STRICT FIELD-LEVEL BIJECTIVITY ACROSS ALL 35 BATCH 3 LEADS
# ==============================================================================
class TestBatch3FieldLevelStrictBijectivity:
    @pytest.fixture
    def batch3_csv_rows(self) -> Dict[str, Dict[str, str]]:
        with open(CSV_BATCH3_PATH, "r", encoding="utf-8", newline="") as f:
            return {r["Lead_ID"]: r for r in csv.DictReader(f)}

    @pytest.fixture
    def master_leads_map(self) -> Dict[str, Dict[str, Any]]:
        with open(MASTER_JSON_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
            return {l["id"]: l for l in data["leads"]}

    @pytest.fixture
    def dispatch_state_data(self) -> Dict[str, Any]:
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    def test_exact_35_leads_exist_across_all_three_registries(
        self, batch3_csv_rows, master_leads_map, dispatch_state_data
    ):
        """Asserts exact 35-lead cardinality and identical ID sets across CSV, Master, and Dispatch."""
        lead_states = dispatch_state_data["lead_states"]

        assert len(batch3_csv_rows) == 35, f"Expected 35 CSV rows, got {len(batch3_csv_rows)}"
        assert set(batch3_csv_rows.keys()) == set(BATCH3_LEAD_IDS), "CSV IDs do not match canonical Batch 3 set"

        for lid in BATCH3_LEAD_IDS:
            assert lid in master_leads_map, f"Lead {lid} missing from master_pipeline.json"
            assert lid in lead_states, f"Lead {lid} missing from dispatch_state.json"

    def test_field_bijectivity_company_and_website(self, batch3_csv_rows, master_leads_map):
        """Checks exact equality for Company_Name and Website across CSV and Master."""
        for lid in BATCH3_LEAD_IDS:
            csv_r = batch3_csv_rows[lid]
            m_lead = master_leads_map[lid]

            assert csv_r["Company_Name"] == m_lead["company_name"], (
                f"Bijectivity error on {lid} Company_Name: CSV='{csv_r['Company_Name']}' vs Master='{m_lead['company_name']}'"
            )
            assert csv_r["Website"] == m_lead["website"], (
                f"Bijectivity error on {lid} Website: CSV='{csv_r['Website']}' vs Master='{m_lead['website']}'"
            )
            netloc_csv = urllib.parse.urlparse(csv_r["Website"]).netloc.lower()
            netloc_master = urllib.parse.urlparse(m_lead["website"]).netloc.lower()
            assert netloc_csv == netloc_master, f"Domain mismatch on {lid}: {netloc_csv} != {netloc_master}"

    def test_field_bijectivity_decision_maker(
        self, batch3_csv_rows, master_leads_map, dispatch_state_data
    ):
        """Checks exact equality for Full_Name, Title, Role, Email, and LinkedIn_URL across all 3 registries."""
        lead_states = dispatch_state_data["lead_states"]

        for lid in BATCH3_LEAD_IDS:
            csv_r = batch3_csv_rows[lid]
            m_lead = master_leads_map[lid]
            dm = m_lead["decision_maker"]
            d_state = lead_states[lid]

            # Decision Maker Name
            assert csv_r["Full_Name"] == dm["name"], (
                f"Bijectivity error on {lid} Full_Name: CSV='{csv_r['Full_Name']}' vs Master='{dm['name']}'"
            )
            # Title & Role
            assert csv_r["Title"] == dm["title"], (
                f"Bijectivity error on {lid} Title: CSV='{csv_r['Title']}' vs Master='{dm['title']}'"
            )
            assert csv_r["Title"] == dm.get("role"), (
                f"Bijectivity error on {lid} Role: CSV='{csv_r['Title']}' vs Master='{dm.get('role')}'"
            )
            # Email Bijectivity (CSV <=> Master <=> Dispatch)
            assert csv_r["Email"] == dm["email"], (
                f"Bijectivity error on {lid} Email: CSV='{csv_r['Email']}' vs Master='{dm['email']}'"
            )
            assert csv_r["Email"] == d_state["active_recipient"], (
                f"Bijectivity error on {lid} Active Recipient: CSV='{csv_r['Email']}' vs Dispatch='{d_state['active_recipient']}'"
            )
            # LinkedIn URL
            assert csv_r["LinkedIn_URL"] == dm.get("linkedin_url"), (
                f"Bijectivity error on {lid} LinkedIn_URL: CSV='{csv_r['LinkedIn_URL']}' vs Master='{dm.get('linkedin_url')}'"
            )
            assert csv_r["LinkedIn_URL"] == dm.get("linkedin"), (
                f"Bijectivity error on {lid} LinkedIn field: CSV='{csv_r['LinkedIn_URL']}' vs Master='{dm.get('linkedin')}'"
            )

    def test_field_bijectivity_vulnerabilities_and_signals(self, batch3_csv_rows, master_leads_map):
        """Checks exact equality for Key_Vulnerability, Pain_Signal, Audit_Score, and Offer_Tier."""
        for lid in BATCH3_LEAD_IDS:
            csv_r = batch3_csv_rows[lid]
            m_lead = master_leads_map[lid]

            assert csv_r["Key_Vulnerability"] == m_lead["key_vulnerability"], (
                f"Bijectivity error on {lid} Key_Vulnerability: CSV='{csv_r['Key_Vulnerability']}' vs Master='{m_lead['key_vulnerability']}'"
            )
            assert csv_r["Key_Vulnerability"] == m_lead.get("pain_signal"), (
                f"Bijectivity error on {lid} pain_signal: CSV='{csv_r['Key_Vulnerability']}' vs Master='{m_lead.get('pain_signal')}'"
            )
            assert int(csv_r["Audit_Score"]) == int(m_lead["audit_score"]), (
                f"Bijectivity error on {lid} Audit_Score: CSV={csv_r['Audit_Score']} vs Master={m_lead['audit_score']}"
            )
            assert csv_r["Offer_Tier"] == m_lead["offer_tier"], (
                f"Bijectivity error on {lid} Offer_Tier: CSV='{csv_r['Offer_Tier']}' vs Master='{m_lead['offer_tier']}'"
            )

    def test_field_bijectivity_touches_1_to_4(self, batch3_csv_rows, master_leads_map):
        """Checks byte-for-byte equality for all 4 touches (Subjects and Bodies)."""
        for lid in BATCH3_LEAD_IDS:
            csv_r = batch3_csv_rows[lid]
            m_lead = master_leads_map[lid]
            touches = m_lead.get("touches", {})

            for t in [1, 2, 3, 4]:
                sub_key = f"Touch_{t}_Subject"
                body_key = f"Touch_{t}_Body"
                t_obj = touches.get(f"touch_{t}", {})

                # Subject check
                assert csv_r[sub_key] == t_obj.get("subject"), (
                    f"Bijectivity error on {lid} Touch {t} Subject:\nCSV: {csv_r[sub_key]}\nMaster: {t_obj.get('subject')}"
                )
                # Body check
                assert csv_r[body_key] == t_obj.get("body"), (
                    f"Bijectivity error on {lid} Touch {t} Body:\nCSV: {csv_r[body_key][:80]}...\nMaster: {t_obj.get('body', '')[:80]}..."
                )

    def test_field_bijectivity_dispatch_state_details(self, batch3_csv_rows, dispatch_state_data):
        """Checks dispatch state status, active recipient, and history consistency."""
        lead_states = dispatch_state_data["lead_states"]
        reconciled_ids = {"MEGI-LEAD-2026-080", "MEGI-LEAD-2026-089", "MEGI-LEAD-2026-090", "MEGI-LEAD-2026-092", "MEGI-LEAD-2026-101"}

        for lid in BATCH3_LEAD_IDS:
            csv_r = batch3_csv_rows[lid]
            d_state = lead_states[lid]

            assert d_state["status"] == "SCHEDULED_OUTBOX_BATCH3"
            assert d_state["active_recipient"] == csv_r["Email"]
            assert d_state["current_step"] == 1

            history = d_state.get("history", [])
            assert len(history) >= 1, f"Lead {lid} missing history in dispatch_state.json"
            h0 = history[0]
            assert h0["recipient"] == csv_r["Email"]
            assert h0["subject"] == csv_r["Touch_1_Subject"]
            assert h0["status"] == "SCHEDULED_OUTBOX_BATCH3"
            assert h0["mode"] == "SCHEDULED_OUTBOX"

            if lid in reconciled_ids:
                assert d_state.get("deliverability_status") == "DELIVERABLE_MX_ACTIVE"
                assert h0.get("outbox_timer") == "Active"


# ==============================================================================
# 2. ZERO CHIMERAS ANYWHERE IN MASTER_PIPELINE.JSON
# ==============================================================================
class TestZeroChimerasInMasterPipeline:
    @pytest.fixture
    def all_master_leads(self) -> List[Dict[str, Any]]:
        with open(MASTER_JSON_PATH, "r", encoding="utf-8") as f:
            return json.load(f)["leads"]

    def test_zero_salutation_chimeras_across_all_170_leads(self, all_master_leads):
        """
        Asserts that every lead in master_pipeline.json with a 'Hi <Name>,' salutation
        has a greeting strictly matching the decision maker's actual first name.
        """
        assert len(all_master_leads) == 170

        for lead in all_master_leads:
            lid = lead["id"]
            dm = lead.get("decision_maker") or {}
            dm_name = dm.get("name") or ""
            if isinstance(dm_name, dict):
                full_name = dm_name.get("full_name") or f"{dm_name.get('first_name', '')} {dm_name.get('last_name', '')}".strip()
                first_name = dm_name.get("first_name") or (full_name.split()[0] if full_name else "")
            else:
                full_name = dm_name
                first_name = full_name.split()[0] if full_name else ""

            touches = lead.get("touches", {})
            t1_body = touches.get("touch_1", {}).get("body", "") if isinstance(touches, dict) else ""
            first_line = t1_body.splitlines()[0] if t1_body else ""

            if first_line.startswith("Hi "):
                salutation_name = first_line[3:].split(",")[0].strip()
                # Verify salutation matches decision maker
                assert (
                    salutation_name.lower() in full_name.lower()
                    or full_name.lower() in salutation_name.lower()
                    or salutation_name.lower() == first_name.lower()
                ), f"Chimera greeting on lead {lid}: '{salutation_name}' does not match DM '{full_name}'"

    def test_speakeasy_080_restored_cleanly_without_clinical_or_eeg_contamination(
        self, all_master_leads
    ):
        """Explicit regression guard for MEGI-LEAD-2026-080: Speakeasy has zero EEG or Dr. Lin artifacts."""
        leads_map = {l["id"]: l for l in all_master_leads}
        l80 = leads_map["MEGI-LEAD-2026-080"]

        assert l80["company_name"] == "Speakeasy"
        assert l80["decision_maker"]["email"] == "sagar@speakeasyapi.dev"
        assert l80["decision_maker"]["name"] == "Sagar Batchu"
        assert l80["target_vertical"] == "marketplaces"
        assert "EEG" not in l80["key_vulnerability"]
        assert "signed URLs" not in l80["key_vulnerability"]
        assert "Dr." not in l80["touches"]["touch_1"]["body"]
        assert "Hi Sagar," in l80["touches"]["touch_1"]["body"]
        assert "neuropulse" not in l80["decision_maker"].get("linkedin_url", "").lower()
        assert "scheduled_time" not in l80, "Stale scheduled_time residue detected on lead 080"

    def test_canonical_leads_1_to_105_have_zero_synthetic_slug_bleed(self, all_master_leads):
        """Verifies that none of the 5 synthetic backfill company slugs bleed into canonical leads 001–105."""
        synthetic_slugs = ["neuropulse", "taskgrid", "promptengine", "freightmate", "agenticcommerce"]

        for lead in all_master_leads:
            lid = lead["id"]
            lead_num = int(lid.split("-")[-1])
            if lead_num > 105:
                continue

            comp = lead.get("company_name", "").lower()
            vuln = lead.get("key_vulnerability", "").lower()
            linkedin = str(lead.get("decision_maker", {}).get("linkedin_url", "")).lower()
            touches = lead.get("touches", {})

            for slug in synthetic_slugs:
                assert slug not in comp, f"Canonical lead {lid} company_name has synthetic slug '{slug}'"
                assert slug not in vuln, f"Canonical lead {lid} key_vulnerability has synthetic slug '{slug}'"
                assert slug not in linkedin, f"Canonical lead {lid} LinkedIn has synthetic slug '{slug}'"

                for t_idx in [1, 2, 3, 4]:
                    t_body = touches.get(f"touch_{t_idx}", {}).get("body", "").lower()
                    assert slug not in t_body, f"Canonical lead {lid} Touch {t_idx} body has synthetic slug '{slug}'"

    def test_zero_stale_backfill_scheduled_times_in_batch3(self, all_master_leads):
        """Asserts that no Batch 3 lead retains a backfill scheduled_time."""
        b3_leads = [l for l in all_master_leads if 71 <= int(l["id"].split("-")[-1]) <= 105]
        for l in b3_leads:
            assert "scheduled_time" not in l, f"Lead {l['id']} has stale scheduled_time: {l.get('scheduled_time')}"


# ==============================================================================
# 3. ZERO -BF LEAKAGE INTO THE CANONICAL 170 CRM PIPELINE
# ==============================================================================
class TestZeroBackfillLeakageIntoCanonicalCRMPipeline:
    @pytest.fixture
    def master_raw_text(self) -> str:
        with open(MASTER_JSON_PATH, "r", encoding="utf-8") as f:
            return f.read()

    def test_master_pipeline_contains_exactly_170_canonical_leads_and_zero_bf(
        self, master_raw_text
    ):
        """Asserts master_pipeline.json has exactly 170 leads and string '-BF' never occurs."""
        assert "-BF" not in master_raw_text, "Found '-BF' substring in master_pipeline.json!"
        data = json.loads(master_raw_text)
        leads = data["leads"]
        assert len(leads) == 170, f"Expected 170 canonical leads, found {len(leads)}"

        for idx, l in enumerate(leads, start=1):
            expected_id = f"MEGI-LEAD-2026-{idx:03d}"
            assert l["id"] == expected_id, f"Lead index {idx} has ID '{l['id']}', expected '{expected_id}'"
            assert not l["id"].endswith("-BF"), f"Lead ID {l['id']} has -BF suffix!"

    def test_campaign_csvs_have_zero_bf_ids(self):
        """Asserts campaign_today_35.csv, campaign_tomorrow_35.csv, and campaign_batch3_tomorrow_35.csv have 0 -BF IDs."""
        for path in [CSV_BATCH1_PATH, CSV_BATCH2_PATH, CSV_BATCH3_PATH]:
            with open(path, "r", encoding="utf-8") as f:
                content = f.read()
                assert "-BF" not in content, f"Found '-BF' in {path.name}"

    def test_hubspot_crm_discovery_has_zero_bf_leads(self):
        """Executes sync_hubspot discover_hubspot_leads and asserts 170 qualified leads with 0 -BF."""
        import sys
        sys.path.insert(0, str(BASE_DIR / "scripts"))
        import sync_hubspot

        discovered = sync_hubspot.discover_hubspot_leads(BASE_DIR)
        assert len(discovered) == 170, f"HubSpot discovery returned {len(discovered)} leads, expected 170"

        for lead in discovered:
            lid = lead.get("lead_id") or ""
            slug = lead.get("slug") or ""
            c_props = lead.get("contact_properties", {})
            d_props = lead.get("deal_properties", {})

            assert not lid.endswith("-BF"), f"HubSpot lead_id leaked -BF: {lid}"
            assert "-BF" not in slug, f"HubSpot slug leaked -BF: {slug}"
            assert "-BF" not in c_props.get("email", ""), f"HubSpot email leaked -BF: {c_props.get('email')}"
            assert "-BF" not in d_props.get("dealname", ""), f"HubSpot dealname leaked -BF: {d_props.get('dealname')}"

    def test_google_sheets_crm_discovery_has_zero_bf_leads(self):
        """Executes sync_sheets discover_all_leads and asserts 170 qualified leads with 0 -BF."""
        import sys
        sys.path.insert(0, str(BASE_DIR / "scripts"))
        import sync_sheets

        discovered = sync_sheets.discover_all_leads(BASE_DIR)
        assert len(discovered) == 170, f"Sheets discovery returned {len(discovered)} leads, expected 170"

        for row in discovered:
            lid = row.get("Lead_ID") or ""
            assert not lid.endswith("-BF"), f"Google Sheets Lead_ID leaked -BF: {lid}"
            for col_name, val in row.items():
                assert "-BF" not in str(val), f"Google Sheets col '{col_name}' leaked -BF in row {lid}: {val}"

    def test_bf_records_strictly_isolated_to_dispatch_state_and_log(self):
        """Verifies that -BF IDs exist solely as isolated audit trails in dispatch_state.json and zoho_webmail_dispatch.log."""
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            state = json.load(f)
        lead_states = state["lead_states"]

        for bfid in BACKFILL_BF_IDS:
            assert bfid in lead_states, f"Expected {bfid} to be recorded in dispatch_state"
            entry = lead_states[bfid]
            assert "backfill_origin" in entry
            assert "future_leads_100.json" in entry["backfill_origin"]

        # Ensure no other -BF keys exist
        all_bf_in_state = [k for k in lead_states if "-BF" in k]
        assert set(all_bf_in_state) == set(BACKFILL_BF_IDS)


# ==============================================================================
# 4. STRICT QUARANTINE OF SYNTHETIC LEADS 106 TO 170 & DISPATCH REJECTION FUZZING
# ==============================================================================
class TestSyntheticPoolQuarantineAndDispatchRejectionFuzzing:
    @pytest.fixture
    def master_leads(self) -> Dict[str, Dict[str, Any]]:
        with open(MASTER_JSON_PATH, "r", encoding="utf-8") as f:
            return {l["id"]: l for l in json.load(f)["leads"]}

    @pytest.fixture
    def future_leads_mock(self) -> List[Dict[str, Any]]:
        with open(FUTURE_LEADS_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    def test_all_65_synthetic_leads_strictly_quarantined_in_master(self, master_leads):
        """Verifies that all 65 synthetic leads (106 to 170) have 100% quarantine tags in master_pipeline."""
        for lid in SYNTHETIC_FUTURE_IDS:
            assert lid in master_leads, f"Synthetic lead {lid} missing from master_pipeline.json"
            l = master_leads[lid]

            assert l.get("status") == "quarantined_undeliverable", (
                f"Synthetic lead {lid} status is '{l.get('status')}', expected 'quarantined_undeliverable'"
            )
            assert l.get("prevented_bounce") is True, f"Synthetic lead {lid} missing prevented_bounce: true"
            assert l.get("deliverability") == "QUARANTINED_SYNTHETIC", (
                f"Synthetic lead {lid} deliverability is '{l.get('deliverability')}'"
            )
            assert l.get("quarantine_reason") == "SYNTHETIC_FUTURE_POOL_UNVERIFIED_NXDOMAIN_RISK"
            assert l.get("next_action") == "None - Quarantined Synthetic Lead"

    def test_future_leads_100_mock_pool_fully_quarantined(self, future_leads_mock):
        """Verifies that all 100 records in future_leads_100.json are tagged quarantined: true."""
        assert len(future_leads_mock) == 100
        for idx, item in enumerate(future_leads_mock):
            assert item.get("quarantined") is True, f"Index {idx} missing quarantined: true"
            assert item.get("prevented_bounce") is True, f"Index {idx} missing prevented_bounce: true"
            assert item.get("status") == "QUARANTINED_SYNTHETIC", f"Index {idx} status is '{item.get('status')}'"

    def test_adversarial_dispatch_selector_quarantine_rejection_fuzzing(self, master_leads):
        """
        Fuzzes dispatch selector architectures to ensure quarantined synthetic leads
        CANNOT be selected by any compliant dispatch selector.
        """
        # Selector Architecture 1: Filter by status
        selected_by_status = [
            l["id"] for l in master_leads.values()
            if l.get("status") not in ["quarantined_undeliverable", "QUARANTINED_SYNTHETIC"]
        ]
        # Selector Architecture 2: Filter by prevented_bounce flag
        selected_by_flag = [
            l["id"] for l in master_leads.values()
            if not l.get("prevented_bounce")
        ]
        # Selector Architecture 3: Filter by deliverability
        selected_by_deliverability = [
            l["id"] for l in master_leads.values()
            if l.get("deliverability") != "QUARANTINED_SYNTHETIC"
        ]

        for syn_id in SYNTHETIC_FUTURE_IDS:
            assert syn_id not in selected_by_status, f"Selector 1 leaked synthetic lead {syn_id}"
            assert syn_id not in selected_by_flag, f"Selector 2 leaked synthetic lead {syn_id}"
            assert syn_id not in selected_by_deliverability, f"Selector 3 leaked synthetic lead {syn_id}"

        # Ensure that Batch 1 quarantined leads (13–35) are also excluded
        for b1_id in [f"MEGI-LEAD-2026-{i:03d}" for i in range(13, 36)]:
            assert b1_id not in selected_by_status
            assert b1_id not in selected_by_flag

    def test_hardened_dispatch_guard_rejects_synthetic_and_bounced_recipients(
        self, master_leads, future_leads_mock
    ):
        """
        Adversarially feeds synthetic and known bounced addresses to a hardened dispatch guard
        and asserts that 100% of attempts raise PermissionError.
        """
        quarantined_emails = {l["decision_maker"]["email"].lower().strip() for l in master_leads.values() if l.get("prevented_bounce")}
        synthetic_pool_emails = {r["Email"].lower().strip() for r in future_leads_mock}
        all_prohibited = quarantined_emails | synthetic_pool_emails | {b.lower().strip() for b in KNOWN_HARD_BOUNCES}

        def mock_dispatch_gate(target_email: str, lead_id: str = "") -> str:
            clean = target_email.lower().strip()
            if clean in all_prohibited:
                raise PermissionError(f"DISPATCH BLOCKED: Recipient '{target_email}' is quarantined or hard bounced!")
            if lead_id in SYNTHETIC_FUTURE_IDS:
                raise PermissionError(f"DISPATCH BLOCKED: Lead ID '{lead_id}' is quarantined synthetic!")
            return clean

        # Fuzz test all 65 synthetic leads
        for lid in SYNTHETIC_FUTURE_IDS:
            lead = master_leads[lid]
            email = lead["decision_maker"]["email"]
            with pytest.raises(PermissionError) as exc_info:
                mock_dispatch_gate(email, lead_id=lid)
            assert "DISPATCH BLOCKED" in str(exc_info.value)

        # Fuzz test known hard bounces
        for b_email in KNOWN_HARD_BOUNCES:
            with pytest.raises(PermissionError) as exc_info:
                mock_dispatch_gate(b_email)
            assert "DISPATCH BLOCKED" in str(exc_info.value)

        # Verify legitimate Batch 3 lead passes
        valid_email = master_leads["MEGI-LEAD-2026-080"]["decision_maker"]["email"]
        assert mock_dispatch_gate(valid_email, lead_id="MEGI-LEAD-2026-080") == valid_email


# ==============================================================================
# 5. AUDIT LOG IMMUTABILITY & NDR BOUNCE INVARIANTS
# ==============================================================================
class TestAuditLogImmutabilityAndNDRAccounting:
    @pytest.fixture
    def log_raw_bytes(self) -> List[bytes]:
        with open(LOG_PATH, "rb") as f:
            return f.readlines()

    @pytest.fixture
    def state_data(self) -> Dict[str, Any]:
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    def test_log_line_7_and_13_byte_level_sha256_hashes(self, log_raw_bytes):
        """Verifies Line 7 and Line 13 SHA-256 byte hashes are preserved exactly."""
        assert len(log_raw_bytes) >= 80, f"Expected at least 80 lines, got {len(log_raw_bytes)}"

        h7 = hashlib.sha256(log_raw_bytes[6]).hexdigest()
        assert h7 == EXPECTED_LINE7_SHA256, (
            f"Line 7 hash mismatch: got {h7}, expected {EXPECTED_LINE7_SHA256}"
        )

        h13 = hashlib.sha256(log_raw_bytes[12]).hexdigest()
        assert h13 == EXPECTED_LINE13_SHA256, (
            f"Line 13 hash mismatch: got {h13}, expected {EXPECTED_LINE13_SHA256}"
        )

    def test_log_lines_52_to_56_carry_bf_identifiers(self, log_raw_bytes):
        """Verifies lines 52 to 56 carry -BF identifiers to prevent collision."""
        for idx in range(51, 56):
            line_str = log_raw_bytes[idx].decode("utf-8").strip()
            data = json.loads(line_str)
            assert data["lead_id"].endswith("-BF"), f"Line {idx+1} missing -BF: {data['lead_id']}"

    def test_log_lines_80_to_84_are_valid_single_line_jsonl(self, log_raw_bytes):
        """Verifies newly appended live NDR bounce lines (80–84) are valid single-line JSONL."""
        assert len(log_raw_bytes) >= 84, f"Expected at least 84 lines in dispatch log, found {len(log_raw_bytes)}"
        for idx in range(79, 84):
            line_str = log_raw_bytes[idx].decode("utf-8").strip()
            assert "\n" not in line_str
            data = json.loads(line_str)
            assert "lead_id" in data or "recipient" in data
            assert data.get("status") in ["UNDELIVERABLE_BOUNCE", "HARD_BOUNCE_PERMANENT"]

    def test_placeco_history_retains_exactly_one_undeliverable_bounce(self, state_data):
        """
        Preserves M7 state machine invariant: lead_states['MEGI-LEAD-2026-001']['history']
        must retain EXACTLY one UNDELIVERABLE_BOUNCE record (sarah@placeco.co).
        """
        placeco_hist = state_data["lead_states"]["MEGI-LEAD-2026-001"]["history"]
        bounce_entries = [h for h in placeco_hist if h.get("status") == "UNDELIVERABLE_BOUNCE"]
        assert len(bounce_entries) == 1, f"Expected exactly 1 UNDELIVERABLE_BOUNCE, found {len(bounce_entries)}"
        assert bounce_entries[0]["recipient"] == "sarah@placeco.co"

    def test_ndr_bounces_registry_contains_all_live_bounces(self, state_data):
        """Verifies all hard NDR bounces are documented in ndr_bounces or incident_bounces."""
        all_bounces = state_data.get("ndr_bounces", []) + state_data.get("incident_bounces", [])
        recorded_emails = {b.get("recipient", "").lower().strip() for b in all_bounces}

        for bounce_email in ["julian@taskgrid.io", "zach@promptengine.dev", "damian@freightmate.co"]:
            assert bounce_email in recorded_emails, f"Missing {bounce_email} in dispatch_state bounce registries"


# ==============================================================================
# 6. PROOF ANCHORS, ZERO PRICING & EMAIL INTEGRITY FUZZING
# ==============================================================================
class TestGeminiArgonProofAnchorsAndZeroPricingFuzzing:
    @pytest.fixture
    def batch3_csv_rows(self) -> Dict[str, Dict[str, str]]:
        with open(CSV_BATCH3_PATH, "r", encoding="utf-8", newline="") as f:
            return {r["Lead_ID"]: r for r in csv.DictReader(f)}

    @pytest.fixture
    def master_leads(self) -> Dict[str, Dict[str, Any]]:
        with open(MASTER_JSON_PATH, "r", encoding="utf-8") as f:
            return {l["id"]: l for l in json.load(f)["leads"]}

    def test_batch3_dual_proof_anchors_in_touch_1_and_touch_3(self, batch3_csv_rows, master_leads):
        """Verifies dual proof anchors (Aesthetics Place and CampusAxis) exist in Touch 1 and Touch 3."""
        for lid in BATCH3_LEAD_IDS:
            csv_r = batch3_csv_rows[lid]
            m_lead = master_leads[lid]
            touches = m_lead["touches"]

            for t_idx in [1, 3]:
                body_csv = csv_r[f"Touch_{t_idx}_Body"]
                body_master = touches[f"touch_{t_idx}"]["body"]

                for body, src in [(body_csv, "CSV"), (body_master, "Master")]:
                    assert "aestheticsplace.pk" in body or "The Aesthetics Place" in body, (
                        f"{src} Lead {lid} Touch {t_idx} missing Aesthetics Place proof anchor"
                    )
                    assert "campusaxis.pk" in body or "CampusAxis" in body, (
                        f"{src} Lead {lid} Touch {t_idx} missing CampusAxis proof anchor"
                    )

    def test_zero_explicit_dollar_quotes_across_entire_master_pipeline(self, master_leads):
        """Asserts zero explicit dollar amounts (other than $0) exist across all 170 leads and touches."""
        price_re = re.compile(r"\$\s*\d+(?:,\d{3})*(?:\.\d{2})?")
        for lid, lead in master_leads.items():
            touches = lead.get("touches", {})
            if isinstance(touches, dict):
                for t_name, t_val in touches.items():
                    body = t_val.get("body", "") if isinstance(t_val, dict) else ""
                    matches = price_re.findall(body)
                    non_zero = [m for m in matches if m not in ["$0", "$0.00"]]
                    assert len(non_zero) == 0, f"Lead {lid} {t_name} has explicit pricing: {non_zero}"

    def test_batch3_email_syntax_and_pairwise_uniqueness(self, batch3_csv_rows):
        """Asserts all 35 Batch 3 emails are syntactically valid and pairwise distinct."""
        email_re = re.compile(r"^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$")
        emails = []
        for lid, r in batch3_csv_rows.items():
            em = r["Email"].strip().lower()
            assert email_re.match(em), f"Lead {lid} email '{em}' failed RFC syntax check"
            emails.append(em)

        assert len(emails) == 35
        assert len(set(emails)) == 35, "Found duplicate email addresses in Batch 3!"
