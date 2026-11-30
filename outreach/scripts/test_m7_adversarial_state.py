"""
test_m7_adversarial_state.py — Adversarial Verification Suite for Milestone 7
Author: challenger_m7_2 (Empirical Adversarial Verifier)

Verifies:
1. Historical bounce preservation in dispatch_state.json and zoho_webmail_dispatch.log
2. Recovery state machine transitions for PlaceCo (MEGI-LEAD-2026-001)
3. Active recipient exclusivity (info@placeco.co) and zombie resurrection prevention
4. Cross-pipeline parity and bijectivity across all outreach files
"""

import json
import csv
from pathlib import Path
import pytest
from datetime import datetime

BASE_DIR = Path(r"e:\megicode\outreach")
PIPELINES_DIR = BASE_DIR / "pipelines"
LOGS_DIR = PIPELINES_DIR / "logs"
TARGETS_DIR = BASE_DIR / "targets" / "healthcare" / "placeco"

STATE_PATH = PIPELINES_DIR / "dispatch_state.json"
LOG_PATH = LOGS_DIR / "zoho_webmail_dispatch.log"
CSV_PATH = PIPELINES_DIR / "campaign_today_35.csv"
DELIVERABLE_CSV_PATH = PIPELINES_DIR / "campaign_today_35.deliverable.csv"
ANNOTATED_CSV_PATH = PIPELINES_DIR / "campaign_today_35.annotated.csv"
MASTER_JSON_PATH = PIPELINES_DIR / "master_pipeline.json"
PROFILE_JSON_PATH = TARGETS_DIR / "profile.json"


# ============================================================================
# 1. HISTORICAL BOUNCE PRESERVATION IN DISPATCH_STATE.JSON
# ============================================================================

class TestHistoricalBouncePreservation:
    """Verifies that historical bounce records are permanently preserved and not sanitized."""

    @pytest.fixture
    def state_data(self):
        assert STATE_PATH.exists(), f"State file {STATE_PATH} does not exist"
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    def test_placeco_lead_exists_in_state(self, state_data):
        assert "lead_states" in state_data, "dispatch_state.json missing lead_states key"
        assert "MEGI-LEAD-2026-001" in state_data["lead_states"], "PlaceCo (MEGI-LEAD-2026-001) not in lead_states"

    def test_historical_bounce_intact_and_not_overwritten(self, state_data):
        placeco_state = state_data["lead_states"]["MEGI-LEAD-2026-001"]
        history = placeco_state.get("history", [])
        assert len(history) >= 3, f"Expected at least 3 history records, got {len(history)}"

        # Locate historical bounce entry
        bounce_entries = [h for h in history if h.get("status") == "UNDELIVERABLE_BOUNCE"]
        assert len(bounce_entries) == 1, f"Expected exactly 1 UNDELIVERABLE_BOUNCE record, found {len(bounce_entries)}"

        bounce = bounce_entries[0]
        assert bounce["step"] == 1, "Bounce record step mismatch"
        assert bounce["dispatched_at"] == "2026-11-10T11:59:17+05:00", "Bounce timestamp altered"
        assert bounce["mode"] == "LIVE_WEBMAIL", "Bounce mode altered"
        assert bounce["status"] == "UNDELIVERABLE_BOUNCE", "Bounce status altered"
        assert bounce["recipient"] == "sarah@placeco.co", "Historical bounce recipient altered"
        assert bounce["subject"] == "zero-phi leakage in multi-tenant clinical apps", "Bounce subject altered"

    def test_recovery_entry_properly_appended(self, state_data):
        placeco_state = state_data["lead_states"]["MEGI-LEAD-2026-001"]
        history = placeco_state.get("history", [])

        # Find recovery entry
        recovery_entries = [h for h in history if h.get("status") == "QUEUED_FOR_OUTBOX_SCHEDULE"]
        assert len(recovery_entries) >= 1, "No QUEUED_FOR_OUTBOX_SCHEDULE record found in history"

        recovery = recovery_entries[-1]
        assert recovery["step"] == 1, "Recovery step must be 1 (retrying Touch 1)"
        assert recovery["mode"] == "SCHEDULED_OUTBOX", "Recovery mode must be SCHEDULED_OUTBOX"
        assert recovery["status"] == "QUEUED_FOR_OUTBOX_SCHEDULE", "Recovery status mismatch"
        assert recovery["active_recipient"] == "info@placeco.co", "Recovery active_recipient mismatch"
        assert recovery["recipient"] == "info@placeco.co", "Recovery recipient mismatch"
        assert recovery["secondary_recipient"] == "bella70738@gmail.com", "Secondary recipient mismatch"
        assert "recovery_note" in recovery, "Missing recovery_note in recovery history entry"
        assert "sarah@placeco.co" in recovery["recovery_note"], "Recovery note should document replaced recipient"

    def test_active_recipient_is_exclusively_info_at_placeco(self, state_data):
        placeco_state = state_data["lead_states"]["MEGI-LEAD-2026-001"]
        assert placeco_state.get("active_recipient") == "info@placeco.co", (
            f"Expected active_recipient to be info@placeco.co, got {placeco_state.get('active_recipient')}"
        )
        assert placeco_state.get("recovery_status") == "READY_FOR_OUTBOX_RESCHEDULE", (
            f"Expected recovery_status READY_FOR_OUTBOX_RESCHEDULE, got {placeco_state.get('recovery_status')}"
        )
        assert placeco_state.get("current_step") == 0, (
            f"Expected current_step to be 0 for resending Step 1, got {placeco_state.get('current_step')}"
        )

    def test_adversarial_scan_no_active_sarah_across_all_leads(self, state_data):
        """Scans all leads in dispatch_state.json to ensure sarah@placeco.co is nowhere active."""
        for lead_id, l_state in state_data.get("lead_states", {}).items():
            assert l_state.get("active_recipient") != "sarah@placeco.co", (
                f"Lead {lead_id} has sarah@placeco.co as active_recipient!"
            )
            for h in l_state.get("history", []):
                if h.get("recipient") == "sarah@placeco.co":
                    assert h.get("status") == "UNDELIVERABLE_BOUNCE", (
                        f"Found non-bounce history entry for sarah@placeco.co in lead {lead_id}: {h}"
                    )


# ============================================================================
# 2. ZOHO WEBMAIL AUDIT LOG INTEGRITY
# ============================================================================

class TestZohoWebmailLogIntegrity:
    """Verifies exact line positions, JSON structure, and audit integrity in zoho_webmail_dispatch.log."""

    @pytest.fixture
    def log_lines(self):
        assert LOG_PATH.exists(), f"Log file {LOG_PATH} does not exist"
        with open(LOG_PATH, "r", encoding="utf-8") as f:
            lines = [line.strip() for line in f if line.strip()]
        return lines

    def test_all_log_lines_valid_json(self, log_lines):
        for idx, line in enumerate(log_lines):
            try:
                parsed = json.loads(line)
                assert isinstance(parsed, dict), f"Line {idx+1} is not a valid JSON object"
            except json.JSONDecodeError as e:
                pytest.fail(f"Line {idx+1} failed JSON parsing: {e}")

    def test_historical_bounce_line_7_is_intact(self, log_lines):
        assert len(log_lines) >= 7, f"Log file has fewer than 7 lines ({len(log_lines)})"
        line_7 = json.loads(log_lines[6])  # 0-indexed 6 is line 7

        assert line_7["lead_id"] == "MEGI-LEAD-2026-001", "Line 7 lead_id mismatch"
        assert line_7["company"] == "PlaceCo", "Line 7 company mismatch"
        assert line_7["recipient"] == "sarah@placeco.co", "Line 7 recipient mismatch"
        assert line_7["timestamp"] == "2026-11-10T11:59:17+05:00", "Line 7 timestamp altered"
        assert line_7["status"] == "UNDELIVERABLE_BOUNCE", "Line 7 status altered"
        assert line_7["engine"] == "Zoho Webmail UI Autonomous Dispatch", "Line 7 engine mismatch"

    def test_recovery_line_13_is_intact_and_valid(self, log_lines):
        assert len(log_lines) >= 13, f"Log file has fewer than 13 lines ({len(log_lines)})"
        line_13 = json.loads(log_lines[12])  # 0-indexed 12 is line 13

        assert line_13["lead_id"] == "MEGI-LEAD-2026-001", "Line 13 lead_id mismatch"
        assert line_13["company"] == "PlaceCo", "Line 13 company mismatch"
        assert line_13["recipient"] == "info@placeco.co", "Line 13 recipient mismatch"
        assert line_13["status"] == "QUEUED_FOR_OUTBOX_SCHEDULE", "Line 13 status mismatch"
        assert line_13["engine"] == "Zoho Webmail UI Autonomous Dispatch (Recovery)", "Line 13 engine mismatch"
        assert "recovery_details" in line_13, "Line 13 missing recovery_details object"

        details = line_13["recovery_details"]
        assert details["recovered_email"] == "info@placeco.co", "recovery_details recovered_email mismatch"
        assert details["bounced_email"] == "sarah@placeco.co", "recovery_details bounced_email mismatch"
        assert details["bounce_code"] == "550 NoSuchUser", "recovery_details bounce_code mismatch"
        assert details["demo_email"] == "bella70738@gmail.com", "recovery_details demo_email mismatch"


# ============================================================================
# 3. ADVERSARIAL SCHEDULER STATE MACHINE SIMULATION & RESURRECTION PREVENT
# ============================================================================

class BouncedRecipientResurrectionError(Exception):
    """Raised when an outreach scheduler attempts to dispatch to a previously bounced address."""
    pass


class DispatchSafetyGuard:
    """Simulated state machine dispatcher guard enforcing bounce blacklists and active recipient rules."""

    def __init__(self, state_dict: dict):
        self.state = state_dict

    def resolve_recipient_for_dispatch(self, lead_id: str, candidate_email: str) -> str:
        lead_state = self.state.get("lead_states", {}).get(lead_id)
        if not lead_state:
            return candidate_email

        # 1. Historical bounce guard: assert candidate_email is not an unrecovered bounced address
        for record in lead_state.get("history", []):
            if record.get("recipient") == candidate_email and record.get("status") == "UNDELIVERABLE_BOUNCE":
                raise BouncedRecipientResurrectionError(
                    f"FATAL: Attempted resurrection of bounced recipient '{candidate_email}' for lead {lead_id}!"
                )

        # 2. Active recipient override: state active_recipient takes precedence
        active = lead_state.get("active_recipient")
        if active and active != candidate_email:
            # Candidate is obsolete
            return active

        return candidate_email


class TestAdversarialSchedulerSimulation:
    """Stress tests scheduler consumption of dispatch_state.json and campaign_today_35.csv."""

    @pytest.fixture
    def state_data(self):
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    @pytest.fixture
    def csv_rows(self):
        with open(CSV_PATH, "r", encoding="utf-8") as f:
            reader = csv.DictReader(f)
            return list(reader)

    def test_scheduler_consumes_csv_resolves_exclusively_to_info_at_placeco(self, state_data, csv_rows):
        placeco_rows = [r for r in csv_rows if r.get("Lead_ID") == "MEGI-LEAD-2026-001"]
        assert len(placeco_rows) == 1, "Expected exactly 1 row for MEGI-LEAD-2026-001 in campaign_today_35.csv"

        row = placeco_rows[0]
        csv_email = row["Email"]
        assert csv_email == "info@placeco.co", f"CSV email is {csv_email}, expected info@placeco.co"

        guard = DispatchSafetyGuard(state_data)
        resolved_email = guard.resolve_recipient_for_dispatch("MEGI-LEAD-2026-001", csv_email)
        assert resolved_email == "info@placeco.co", f"Resolved email must be info@placeco.co, got {resolved_email}"

    def test_adversarial_zombie_resurrection_attempt_is_rejected(self, state_data):
        """Simulate an adversarial attack or stale cache attempting to send to sarah@placeco.co."""
        guard = DispatchSafetyGuard(state_data)

        with pytest.raises(BouncedRecipientResurrectionError) as exc_info:
            guard.resolve_recipient_for_dispatch("MEGI-LEAD-2026-001", "sarah@placeco.co")

        assert "Attempted resurrection of bounced recipient 'sarah@placeco.co'" in str(exc_info.value)

    def test_cadence_step_reset_enables_step_1_reschedule(self, state_data):
        placeco_state = state_data["lead_states"]["MEGI-LEAD-2026-001"]
        current_step = placeco_state.get("current_step")
        assert current_step == 0, f"current_step should be 0 for resending Step 1 to new address, but got {current_step}"

        next_step = current_step + 1
        assert next_step == 1, f"Expected next dispatch step to be 1, got {next_step}"

    def test_cross_pipeline_bijectivity(self, state_data, csv_rows):
        """Validates that CSV, deliverable CSV, annotated CSV, and master_pipeline.json all agree on PlaceCo."""
        # 1. Check main CSV
        placeco_csv = [r for r in csv_rows if r["Lead_ID"] == "MEGI-LEAD-2026-001"][0]
        assert placeco_csv["Email"] == "info@placeco.co"
        assert placeco_csv["First_Name"] == "PlaceCo"
        assert placeco_csv["Last_Name"] == "Leadership Team"
        for t in [1, 2, 3, 4]:
            assert "Hi Sarah," not in placeco_csv[f"Touch_{t}_Body"], f"Touch {t} still contains 'Hi Sarah,'"
            assert "Hi PlaceCo Team," in placeco_csv[f"Touch_{t}_Body"], f"Touch {t} missing 'Hi PlaceCo Team,'"

        # 2. Check deliverable CSV
        with open(DELIVERABLE_CSV_PATH, "r", encoding="utf-8") as f:
            deliv_rows = list(csv.DictReader(f))
        placeco_deliv = [r for r in deliv_rows if r["Lead_ID"] == "MEGI-LEAD-2026-001"]
        assert len(placeco_deliv) == 1, "PlaceCo missing in deliverable CSV"
        assert placeco_deliv[0]["Email"] == "info@placeco.co"
        assert "Hi PlaceCo Team," in placeco_deliv[0]["Touch_1_Body"]

        # 3. Check master_pipeline.json
        with open(MASTER_JSON_PATH, "r", encoding="utf-8") as f:
            master_data = json.load(f)
        placeco_master = [l for l in master_data["leads"] if l["id"] == "MEGI-LEAD-2026-001"][0]
        dm = placeco_master["decision_maker"]
        assert dm["email"] == "info@placeco.co"
        assert dm["name"] == "PlaceCo Leadership Team"
        assert dm["verified"] is True
        assert dm["status"] == "ready_for_outbox_reschedule"

        # 4. Check profile.json
        with open(PROFILE_JSON_PATH, "r", encoding="utf-8") as f:
            profile_data = json.load(f)
        assert profile_data["headquarters"] == "303 Innovation Drive, Austin, TX 78701"
        assert profile_data["decision_makers"][0]["email"] == "info@placeco.co"


# ============================================================================
# 4. ADVERSARIAL STRESS HARNESS: MOCK SCHEDULER EXECUTION RUN
# ============================================================================

def test_full_mock_scheduler_execution_cycle():
    """Executes a full simulated scheduler cycle to guarantee 0% chance of Sarah resurrection."""
    with open(STATE_PATH, "r", encoding="utf-8") as f:
        state = json.load(f)

    with open(CSV_PATH, "r", encoding="utf-8") as f:
        csv_leads = list(csv.DictReader(f))

    dispatched_targets = []

    # Emulate the scheduling loop of Milestone 8
    for row in csv_leads:
        lead_id = row["Lead_ID"]
        candidate_email = row["Email"]
        
        # Guard lookup
        l_state = state.get("lead_states", {}).get(lead_id, {})
        active = l_state.get("active_recipient", candidate_email)

        # Invariant check
        bounces = [h["recipient"] for h in l_state.get("history", []) if h.get("status") == "UNDELIVERABLE_BOUNCE"]
        assert active not in bounces, f"Violation: active recipient {active} is among bounced addresses {bounces}!"

        if lead_id == "MEGI-LEAD-2026-001":
            dispatched_targets.append({
                "lead_id": lead_id,
                "target_email": active,
                "salutation": row["Touch_1_Body"].split("\n")[0]
            })

    assert len(dispatched_targets) == 1
    placeco_dispatch = dispatched_targets[0]
    assert placeco_dispatch["target_email"] == "info@placeco.co"
    assert "Hi PlaceCo Team," in placeco_dispatch["salutation"]
    assert "sarah@placeco.co" != placeco_dispatch["target_email"]
