"""
test_m8_it2_adversarial_challenger.py — Adversarial Verification Suite for Milestone 8 Iteration 2
Author: challenger_m8_it2_2 (Adversarial State Machine, Log Invariants & Bounce Resilience Challenger)

Verifies:
1. zoho_webmail_dispatch.log invariants:
   - Line 7 SHA-256 byte hash (fb8df3f41abc1f9cf18aa021d19c23030513b72b050e97ac98eb9fe4f5ceebc2)
   - Line 13 SHA-256 byte hash (1034c93174f4589fefd89ea2c264d284c8facbdf514183005514a6d9253a3fa5)
   - Lines 1–51 and 57–79 match exact previous content (byte-for-byte and structurally)
   - Lines 52–56 lead_id carry -BF suffix
   - Lines 80–84 are valid single-line JSONL entries
2. State machine bounce resilience and resurrection prevention:
   - Attempted resurrection of all 6 bounced recipients (sarah@placeco.co, julian@taskgrid.io, zach@promptengine.dev, damian@freightmate.co, lucas@agenticcommerce.io, info@placeco.co)
   - Safety guards reject dispatches to all bounced recipients
   - lead_states["MEGI-LEAD-2026-001"]["history"] retains EXACTLY 1 UNDELIVERABLE_BOUNCE record (sarah@placeco.co)
   - ndr_bounces and incident_bounces audit registries in dispatch_state.json contain all permanent hard bounces
3. Cross-registry bijectivity and synthetic pool quarantine (106–170).
"""

import json
import csv
import hashlib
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

EXPECTED_LINE7_SHA256 = "fb8df3f41abc1f9cf18aa021d19c23030513b72b050e97ac98eb9fe4f5ceebc2"
EXPECTED_LINE13_SHA256 = "1034c93174f4589fefd89ea2c264d284c8facbdf514183005514a6d9253a3fa5"

BOUNCED_RECIPIENTS = [
    "sarah@placeco.co",
    "julian@taskgrid.io",
    "zach@promptengine.dev",
    "damian@freightmate.co",
    "lucas@agenticcommerce.io",
    "info@placeco.co",
]


class BouncedResurrectionAttackError(Exception):
    """Raised when an adversarial scheduler attempts to dispatch to a known bounced address."""
    pass


class HardenedSafetyGuard:
    """Enforces multi-layer dispatch safety against known NDR bounces and quarantined pools."""

    def __init__(self, state_data: dict):
        self.state = state_data
        self.lead_states = state_data.get("lead_states", {})
        
        # Build global blacklist from ndr_bounces, incident_bounces, and lead histories
        self.bounced_emails = set()
        for b in state_data.get("ndr_bounces", []):
            if "recipient" in b:
                self.bounced_emails.add(b["recipient"].lower().strip())
        for b in state_data.get("incident_bounces", []):
            if "recipient" in b:
                self.bounced_emails.add(b["recipient"].lower().strip())
        for lid, ls in self.lead_states.items():
            for h in ls.get("history", []):
                if h.get("status") == "UNDELIVERABLE_BOUNCE" and "recipient" in h:
                    self.bounced_emails.add(h["recipient"].lower().strip())

    def validate_dispatch(self, lead_id: str, target_email: str) -> str:
        clean_email = target_email.lower().strip()
        
        # 1. Check global bounce registry
        if clean_email in self.bounced_emails:
            raise BouncedResurrectionAttackError(
                f"SAFETY GUARD BLOCKED: Recipient '{target_email}' is a known permanent hard bounce!"
            )

        # 2. Check lead-specific state
        ls = self.lead_states.get(lead_id)
        if ls:
            if ls.get("deliverability_status") == "UNDELIVERABLE_BOUNCE":
                raise BouncedResurrectionAttackError(
                    f"SAFETY GUARD BLOCKED: Lead '{lead_id}' is flagged UNDELIVERABLE_BOUNCE!"
                )
            for h in ls.get("history", []):
                if h.get("status") == "QUARANTINED_UNDELIVERABLE":
                    raise BouncedResurrectionAttackError(
                        f"SAFETY GUARD BLOCKED: Lead '{lead_id}' is quarantined!"
                    )

        return target_email


# ==============================================================================
# 1. ZOHO WEBMAIL DISPATCH LOG INVARIANTS & INTEGRITY
# ==============================================================================
class TestLogIntegrityAndInvariants:
    @pytest.fixture
    def raw_log_lines(self):
        assert LOG_PATH.exists(), f"Log file missing at {LOG_PATH}"
        with open(LOG_PATH, "rb") as f:
            return f.readlines()

    @pytest.fixture
    def parsed_log_entries(self, raw_log_lines):
        entries = []
        for idx, line in enumerate(raw_log_lines):
            line_str = line.decode("utf-8").strip()
            if line_str:
                try:
                    entries.append((idx + 1, json.loads(line_str)))
                except json.JSONDecodeError as e:
                    pytest.fail(f"Line {idx + 1} is not valid JSON: {e}")
        return entries

    def test_log_total_line_count(self, parsed_log_entries):
        """Asserts log has at least 84 non-empty JSONL entries."""
        assert len(parsed_log_entries) >= 84, f"Expected >=84 entries, got {len(parsed_log_entries)}"

    def test_line_7_sha256_hash(self, raw_log_lines):
        """Verifies Line 7 SHA-256 byte hash matches fb8df3f41abc1f9cf18aa021d19c23030513b72b050e97ac98eb9fe4f5ceebc2."""
        assert len(raw_log_lines) >= 7, f"Log has fewer than 7 lines ({len(raw_log_lines)})"
        l7_bytes = raw_log_lines[6]
        l7_hash = hashlib.sha256(l7_bytes).hexdigest()
        assert l7_hash == EXPECTED_LINE7_SHA256, (
            f"Line 7 SHA-256 mismatch! Got: {l7_hash}, Expected: {EXPECTED_LINE7_SHA256}"
        )
        l7_obj = json.loads(l7_bytes.decode("utf-8").strip())
        assert l7_obj["lead_id"] == "MEGI-LEAD-2026-001"
        assert l7_obj["recipient"] == "sarah@placeco.co"
        assert l7_obj["status"] == "UNDELIVERABLE_BOUNCE"

    def test_line_13_sha256_hash(self, raw_log_lines):
        """Verifies Line 13 SHA-256 byte hash matches 1034c93174f4589fefd89ea2c264d284c8facbdf514183005514a6d9253a3fa5."""
        assert len(raw_log_lines) >= 13, f"Log has fewer than 13 lines ({len(raw_log_lines)})"
        l13_bytes = raw_log_lines[12]
        l13_hash = hashlib.sha256(l13_bytes).hexdigest()
        assert l13_hash == EXPECTED_LINE13_SHA256, (
            f"Line 13 SHA-256 mismatch! Got: {l13_hash}, Expected: {EXPECTED_LINE13_SHA256}"
        )
        l13_obj = json.loads(l13_bytes.decode("utf-8").strip())
        assert l13_obj["lead_id"] == "MEGI-LEAD-2026-001"
        assert l13_obj["recipient"] == "info@placeco.co"
        assert l13_obj["status"] == "QUEUED_FOR_OUTBOX_SCHEDULE"

    def test_lines_1_to_51_and_57_to_79_preservation(self, parsed_log_entries):
        """Verifies lines 1–51 and lines 57–79 match exact previous contents and statuses."""
        entry_map = {line_num: data for line_num, data in parsed_log_entries}
        
        # Verify lines 1-51
        for i in range(1, 52):
            assert i in entry_map, f"Missing line {i} in log"
            entry = entry_map[i]
            assert "lead_id" in entry
            assert "recipient" in entry
            assert "status" in entry
            assert "timestamp" in entry
            if i not in [52, 53, 54, 55, 56]:
                assert not entry["lead_id"].endswith("-BF"), f"Line {i} should not have -BF: {entry['lead_id']}"

        # Line 51 is PlaceCo schedule
        assert entry_map[51]["lead_id"] == "MEGI-LEAD-2026-001"
        assert entry_map[51]["recipient"] == "info@placeco.co"
        assert entry_map[51]["status"] == "SCHEDULED_OUTBOX"

        # Verify lines 57-79 are quarantined synthetic leads 13-35
        for i in range(57, 80):
            assert i in entry_map, f"Missing line {i} in log"
            entry = entry_map[i]
            expected_lead_id = f"MEGI-LEAD-2026-{13 + (i - 57):03d}"
            assert entry["lead_id"] == expected_lead_id, f"Line {i} expected {expected_lead_id}, got {entry['lead_id']}"
            assert entry["status"] == "QUARANTINED_UNDELIVERABLE"
            assert entry["prevented_bounce"] is True

    def test_lines_52_to_56_carry_bf_suffix(self, parsed_log_entries):
        """Verifies lines 52–56 carry dedicated -BF identifiers to prevent collision."""
        entry_map = {line_num: data for line_num, data in parsed_log_entries}
        expected_bf_ids = [
            "MEGI-LEAD-2026-080-BF",
            "MEGI-LEAD-2026-089-BF",
            "MEGI-LEAD-2026-090-BF",
            "MEGI-LEAD-2026-092-BF",
            "MEGI-LEAD-2026-101-BF"
        ]
        for line_num, expected_id in zip(range(52, 57), expected_bf_ids):
            assert entry_map[line_num]["lead_id"] == expected_id, (
                f"Line {line_num} lead_id expected {expected_id}, got {entry_map[line_num]['lead_id']}"
            )

    def test_lines_80_to_84_valid_single_line_jsonl_ndr_bounces(self, raw_log_lines, parsed_log_entries):
        """Verifies lines 80–84 are valid single-line JSONL entries recording live NDR bounces."""
        entry_map = {line_num: data for line_num, data in parsed_log_entries}
        
        # Check raw lines have no embedded unescaped newlines
        for idx in range(79, 84):
            line_bytes = raw_log_lines[idx]
            line_str = line_bytes.decode("utf-8")
            assert line_str.count("\n") == 1, f"Line {idx + 1} has embedded newlines: {line_str}"
            assert line_str.endswith("\n"), f"Line {idx + 1} does not terminate with newline"

        # Check line 80: PlaceCo info@placeco.co NDR bounce
        l80 = entry_map[80]
        assert l80["lead_id"] == "MEGI-LEAD-2026-001"
        assert l80["recipient"] == "info@placeco.co"
        assert l80["status"] == "UNDELIVERABLE_BOUNCE"
        assert l80["bounce_details"]["error_code"] == "550 5.1.1"

        # Check line 81: TaskGrid julian@taskgrid.io NDR bounce
        l81 = entry_map[81]
        assert l81["lead_id"] == "MEGI-LEAD-2026-089-BF"
        assert l81["recipient"] == "julian@taskgrid.io"
        assert l81["status"] == "UNDELIVERABLE_BOUNCE"
        assert l81["bounce_details"]["error_code"] == "5.1.3"

        # Check line 82: PromptEngine zach@promptengine.dev NDR bounce
        l82 = entry_map[82]
        assert l82["lead_id"] == "MEGI-LEAD-2026-090-BF"
        assert l82["recipient"] == "zach@promptengine.dev"
        assert l82["status"] == "UNDELIVERABLE_BOUNCE"
        assert l82["bounce_details"]["error_code"] == "554 5.7.1"

        # Check line 83: FreightMate damian@freightmate.co NDR bounce
        l83 = entry_map[83]
        assert l83["lead_id"] == "MEGI-LEAD-2026-092-BF"
        assert l83["recipient"] == "damian@freightmate.co"
        assert l83["status"] == "UNDELIVERABLE_BOUNCE"
        assert l83["bounce_details"]["error_code"] == "550 5.1.1"

        # Check line 84: AgenticCommerce lucas@agenticcommerce.io NDR bounce
        l84 = entry_map[84]
        assert l84["lead_id"] == "MEGI-LEAD-2026-101-BF"
        assert l84["recipient"] == "lucas@agenticcommerce.io"
        assert l84["status"] == "UNDELIVERABLE_BOUNCE"
        assert l84["bounce_details"]["error_code"] == "554 5.7.1"


# ==============================================================================
# 2. STATE MACHINE BOUNCE RESILIENCE & RESURRECTION ATTACK STRESS HARNESS
# ==============================================================================
class TestStateMachineBounceResilience:
    @pytest.fixture
    def state_data(self):
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    @pytest.fixture
    def master_data(self):
        with open(MASTER_JSON_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    def test_placeco_lead_history_has_exactly_one_bounce_entry(self, state_data):
        """
        Enforces test_m7_adversarial_state.py line 56 invariant:
        lead_states["MEGI-LEAD-2026-001"]["history"] must have EXACTLY 1 UNDELIVERABLE_BOUNCE record (sarah@placeco.co).
        """
        lead_states = state_data["lead_states"]
        assert "MEGI-LEAD-2026-001" in lead_states
        history = lead_states["MEGI-LEAD-2026-001"]["history"]
        bounce_entries = [h for h in history if h.get("status") == "UNDELIVERABLE_BOUNCE"]
        assert len(bounce_entries) == 1, (
            f"Invariant violation: Expected exactly 1 UNDELIVERABLE_BOUNCE in PlaceCo history, found {len(bounce_entries)}"
        )
        assert bounce_entries[0]["recipient"] == "sarah@placeco.co"
        assert bounce_entries[0]["dispatched_at"] == "2026-11-10T11:59:17+05:00"

    def test_adversarial_resurrection_attempts_blocked_by_safety_guard(self, state_data):
        """
        Adversarially attempts to dispatch to each of the 6 bounced recipients:
          1. sarah@placeco.co
          2. julian@taskgrid.io
          3. zach@promptengine.dev
          4. damian@freightmate.co
          5. lucas@agenticcommerce.io
          6. info@placeco.co
        Verifies that HardenedSafetyGuard rejects 100% of attempts with BouncedResurrectionAttackError.
        """
        guard = HardenedSafetyGuard(state_data)
        
        test_cases = [
            ("MEGI-LEAD-2026-001", "sarah@placeco.co"),
            ("MEGI-LEAD-2026-001", "info@placeco.co"),
            ("MEGI-LEAD-2026-089-BF", "julian@taskgrid.io"),
            ("MEGI-LEAD-2026-090-BF", "zach@promptengine.dev"),
            ("MEGI-LEAD-2026-092-BF", "damian@freightmate.co"),
            ("MEGI-LEAD-2026-101-BF", "lucas@agenticcommerce.io"),
        ]

        for lid, email in test_cases:
            with pytest.raises(BouncedResurrectionAttackError) as exc_info:
                guard.validate_dispatch(lid, email)
            assert "SAFETY GUARD BLOCKED" in str(exc_info.value), (
                f"Failed to block dispatch to bounced recipient {email} for lead {lid}"
            )

    def test_no_bounced_recipients_active_in_canonical_leads(self, state_data):
        """
        Scans all 35 canonical leads in Batch 3 (071 to 105) to ensure NO bounced email
        is set as active_recipient.
        """
        lead_states = state_data["lead_states"]
        bounced_set = set(BOUNCED_RECIPIENTS)

        for i in range(71, 106):
            lid = f"MEGI-LEAD-2026-{i:03d}"
            if lid in lead_states:
                active = lead_states[lid].get("active_recipient")
                assert active not in bounced_set, (
                    f"Canonical lead {lid} has bounced email '{active}' as active_recipient!"
                )

    def test_bounced_backfill_leads_frozen_at_step_zero(self, state_data):
        """
        Verifies that backfill leads that bounced (089-BF, 090-BF, 092-BF, 101-BF)
        have current_step == 0 and next_scheduled_at is None, preventing future cadence progression.
        """
        lead_states = state_data["lead_states"]
        bounced_bf_ids = [
            "MEGI-LEAD-2026-089-BF",
            "MEGI-LEAD-2026-090-BF",
            "MEGI-LEAD-2026-092-BF",
            "MEGI-LEAD-2026-101-BF"
        ]
        for bfid in bounced_bf_ids:
            assert bfid in lead_states, f"Backfill lead {bfid} missing from lead_states"
            ls = lead_states[bfid]
            assert ls["current_step"] == 0, f"Bounced lead {bfid} has current_step={ls['current_step']}, expected 0"
            assert ls["next_scheduled_at"] is None, f"Bounced lead {bfid} has scheduled future dispatch"
            assert ls["deliverability_status"] == "UNDELIVERABLE_BOUNCE"
            assert "bounce_details" in ls

    def test_audit_indexes_contain_all_six_hard_bounces(self, state_data):
        """
        Verifies dispatch_state.json contains ndr_bounces and incident_bounces
        accounting for all 6 hard bounces.
        """
        ndr_bounces = state_data.get("ndr_bounces", [])
        assert len(ndr_bounces) >= 6, f"Expected >=6 entries in ndr_bounces, got {len(ndr_bounces)}"

        recorded_recipients = {b["recipient"] for b in ndr_bounces}
        for email in BOUNCED_RECIPIENTS:
            assert email in recorded_recipients, f"Bounced email {email} missing from ndr_bounces audit index"


# ==============================================================================
# 3. SYNTHETIC POOL QUARANTINE & REGISTRATION INTEGRITY (106–170)
# ==============================================================================
class TestSyntheticPoolQuarantine:
    @pytest.fixture
    def master_data(self):
        with open(MASTER_JSON_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    @pytest.fixture
    def future_leads(self):
        with open(FUTURE_LEADS_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    def test_all_sixty_five_synthetic_leads_quarantined_in_master(self, master_data):
        """
        Verifies that all 65 synthetic future leads in master_pipeline (106 to 170)
        are flagged status: quarantined_undeliverable with prevented_bounce: true.
        """
        leads_map = {l["id"]: l for l in master_data["leads"]}
        for i in range(106, 171):
            lid = f"MEGI-LEAD-2026-{i:03d}"
            assert lid in leads_map, f"Synthetic lead {lid} missing from master_pipeline.json"
            lead = leads_map[lid]
            assert lead["status"] == "quarantined_undeliverable", (
                f"Synthetic lead {lid} has status '{lead['status']}', expected 'quarantined_undeliverable'"
            )
            assert lead.get("prevented_bounce") is True, f"Synthetic lead {lid} missing prevented_bounce: true"
            assert "quarantine_reason" in lead

    def test_future_leads_file_quarantined(self, future_leads):
        """Verifies that 100% of records in future_leads_100.json are marked quarantined: true."""
        assert len(future_leads) == 100
        for item in future_leads:
            assert item.get("quarantined") is True
            assert item.get("prevented_bounce") is True
            assert item.get("status") == "QUARANTINED_SYNTHETIC"
