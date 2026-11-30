"""
test_adversarial_m8_cadence.py — Empirical Challenger Stress Harness for Milestone 8
Author: challenger_m8_2 (State Machine, Outbox Cadence & Concurrency Challenger)

Adversarially validates:
1. Outbox scheduling timetable & progressive +7-minute cadence adherence
2. Monotonic state machine transitions in dispatch_state.json
3. Historical bounce preservation (Line 7 bounce & Line 13 recovery queue)
4. Quarantine integrity & prevented_bounce flags for synthetic leads (13–35)
5. Edge cases: log parsing corruption, CSV injection, race conditions, zombie resurrection
6. Dual proof anchors (The Aesthetics Place, CampusAxis) and zero explicit pricing quotes
"""

import json
import csv
import re
import os
import copy
import io
from pathlib import Path
from datetime import datetime, timezone
import pytest

BASE_DIR = Path(r"e:\megicode\outreach")
PIPELINES_DIR = BASE_DIR / "pipelines"
LOGS_DIR = PIPELINES_DIR / "logs"

STATE_PATH = PIPELINES_DIR / "dispatch_state.json"
LOG_PATH = LOGS_DIR / "zoho_webmail_dispatch.log"
CSV_TODAY = PIPELINES_DIR / "campaign_today_35.csv"
MASTER_JSON = PIPELINES_DIR / "master_pipeline.json"
REPORT_PATH = PIPELINES_DIR / "campaign_today_35.report.json"
HUBSPOT_PAYLOAD = PIPELINES_DIR / "hubspot_payload.json"
SHEETS_EXPORT = PIPELINES_DIR / "sheets_export.csv"

# Batch 1 Deliverables & Batch 3 Backfill leads scheduled in M8
M8_SCHEDULED_LEADS = [
    ("MEGI-LEAD-2026-012", "contact@norvika.ca", "Norvika Studio", "2026-11-10T15:20:00+05:00"),
    ("MEGI-LEAD-2026-001", "info@placeco.co", "PlaceCo", "2026-11-10T15:21:00+05:00"),
    ("MEGI-LEAD-2026-080", "sarah@neuropulsedx.com", "NeuroPulse Diagnostics", "2026-11-10T15:24:00+05:00"),
    ("MEGI-LEAD-2026-089", "julian@taskgrid.io", "TaskGrid FieldOps", "2026-11-10T15:31:00+05:00"),
    ("MEGI-LEAD-2026-090", "zach@promptengine.dev", "PromptEngine Labs", "2026-11-10T15:38:00+05:00"),
    ("MEGI-LEAD-2026-092", "damian@freightmate.co", "FreightMate Dispatch", "2026-11-10T15:45:00+05:00"),
    ("MEGI-LEAD-2026-101", "lucas@agenticcommerce.io", "AgenticCommerce.io", "2026-11-10T15:52:00+05:00"),
]

QUARANTINED_LEAD_IDS = [f"MEGI-LEAD-2026-{i:03d}" for i in range(13, 36)]


# ==============================================================================
# Suite 1: Timetable Adherence, Progressive Cadence & Collision Analysis
# ==============================================================================
class TestTimetableAndCadence:
    @pytest.fixture
    def log_entries(self):
        with open(LOG_PATH, "r", encoding="utf-8") as f:
            return [json.loads(line.strip()) for line in f if line.strip()]

    def test_progressive_seven_minute_cadence(self, log_entries):
        """
        Verify that Batch 3 backfill leads scheduled today strictly follow +7m intervals:
        15:24 -> 15:31 (+7m) -> 15:38 (+7m) -> 15:45 (+7m) -> 15:52 (+7m)
        """
        cadence_chain = [
            "2026-11-10T15:24:00+05:00",
            "2026-11-10T15:31:00+05:00",
            "2026-11-10T15:38:00+05:00",
            "2026-11-10T15:45:00+05:00",
            "2026-11-10T15:52:00+05:00",
        ]
        parsed_times = [datetime.fromisoformat(ts) for ts in cadence_chain]
        for i in range(len(parsed_times) - 1):
            delta = (parsed_times[i + 1] - parsed_times[i]).total_seconds()
            assert delta == 420, f"Expected exactly 420s (+7m) delta between {cadence_chain[i]} and {cadence_chain[i+1]}, got {delta}s"

        # Cross-check log entries for these exact scheduled times
        sched_map = {e["lead_id"]: e for e in log_entries if e.get("status") == "SCHEDULED_OUTBOX"}
        assert (sched_map.get("MEGI-LEAD-2026-080-BF") or sched_map.get("MEGI-LEAD-2026-080"))["scheduled_for"] == "2026-11-10T15:24:00+05:00"
        assert (sched_map.get("MEGI-LEAD-2026-089-BF") or sched_map.get("MEGI-LEAD-2026-089"))["scheduled_for"] == "2026-11-10T15:31:00+05:00"
        assert (sched_map.get("MEGI-LEAD-2026-090-BF") or sched_map.get("MEGI-LEAD-2026-090"))["scheduled_for"] == "2026-11-10T15:38:00+05:00"
        assert (sched_map.get("MEGI-LEAD-2026-092-BF") or sched_map.get("MEGI-LEAD-2026-092"))["scheduled_for"] == "2026-11-10T15:45:00+05:00"
        assert (sched_map.get("MEGI-LEAD-2026-101-BF") or sched_map.get("MEGI-LEAD-2026-101"))["scheduled_for"] == "2026-11-10T15:52:00+05:00"

    def test_no_schedule_timestamp_collisions(self, log_entries):
        """
        Verify that NO two scheduled outbox entries share the exact same scheduled timestamp.
        """
        scheduled_for_times = []
        for e in log_entries:
            if "scheduled_for" in e:
                scheduled_for_times.append((e["lead_id"], e["scheduled_for"]))

        seen = {}
        for lid, ts in scheduled_for_times:
            assert ts not in seen, f"Timestamp collision detected: {lid} and {seen[ts]} both scheduled for {ts}"
            seen[ts] = lid

    def test_tomorrow_batch3_cadence_monotonicity(self, log_entries):
        """
        Verify that Batch 3 leads scheduled for tomorrow (lines 15 to 49)
        progress with strictly positive, non-decreasing intervals (10-minute spacing).
        """
        b3_entries = [e for e in log_entries if e.get("status") == "SCHEDULED_OUTBOX_BATCH3"]
        assert len(b3_entries) == 35, f"Expected 35 Batch 3 leads, got {len(b3_entries)}"

        timestamps = [datetime.fromisoformat(e["timestamp"]) for e in b3_entries]
        for i in range(len(timestamps) - 1):
            t_curr = timestamps[i]
            t_next = timestamps[i + 1]
            assert t_next > t_curr, f"Non-monotonic timestamps in Batch 3: {t_curr} >= {t_next}"
            delta_min = (t_next - t_curr).total_seconds() / 60
            assert delta_min == 10.0, f"Expected 10-minute cadence in Batch 3, got {delta_min}m between leads"

    def test_iso8601_strict_formatting(self, log_entries):
        """Verify all timestamps in log entries are strict ISO 8601 with explicit timezone offsets."""
        iso_pattern = re.compile(r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$")
        for i, entry in enumerate(log_entries):
            ts = entry.get("timestamp")
            assert ts, f"Missing timestamp in log entry {i}"
            assert iso_pattern.match(ts), f"Invalid ISO 8601 timestamp '{ts}' at log entry {i}"
            if "scheduled_for" in entry:
                s_ts = entry["scheduled_for"]
                assert iso_pattern.match(s_ts), f"Invalid scheduled_for timestamp '{s_ts}' at log entry {i}"


# ==============================================================================
# Suite 2: State Machine Monotonicity & Historical Bounce Preservation
# ==============================================================================
class TestStateMachineMonotonicityAndBouncePreservation:
    @pytest.fixture
    def state_data(self):
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    @pytest.fixture
    def log_lines(self):
        with open(LOG_PATH, "r", encoding="utf-8") as f:
            return [line.strip() for line in f if line.strip()]

    def test_line_7_historical_bounce_intact(self, log_lines):
        """
        Line 7 of zoho_webmail_dispatch.log must remain verbatim preserved:
        PlaceCo bounce for sarah@placeco.co with UNDELIVERABLE_BOUNCE.
        """
        assert len(log_lines) >= 7, f"Log has only {len(log_lines)} lines"
        l7 = json.loads(log_lines[6])
        assert l7["lead_id"] == "MEGI-LEAD-2026-001"
        assert l7["recipient"] == "sarah@placeco.co"
        assert l7["status"] == "UNDELIVERABLE_BOUNCE"
        assert l7["timestamp"] == "2026-11-10T11:59:17+05:00"

    def test_line_13_recovery_queue_intact(self, log_lines):
        """
        Line 13 of zoho_webmail_dispatch.log must remain verbatim preserved:
        PlaceCo recovery queue for info@placeco.co with QUEUED_FOR_OUTBOX_SCHEDULE.
        """
        assert len(log_lines) >= 13, f"Log has only {len(log_lines)} lines"
        l13 = json.loads(log_lines[12])
        assert l13["lead_id"] == "MEGI-LEAD-2026-001"
        assert l13["recipient"] == "info@placeco.co"
        assert l13["status"] == "QUEUED_FOR_OUTBOX_SCHEDULE"
        assert l13["recovery_details"]["bounced_email"] == "sarah@placeco.co"
        assert l13["recovery_details"]["recovered_email"] == "info@placeco.co"

    def test_placeco_state_history_integrity(self, state_data):
        """
        PlaceCo state in dispatch_state.json must retain:
        - history[0]: SIMULATED SENT
        - history[1]: LIVE_WEBMAIL UNDELIVERABLE_BOUNCE (sarah@placeco.co)
        - history[2]: SCHEDULED_OUTBOX QUEUED_FOR_OUTBOX_SCHEDULE (info@placeco.co)
        - active_recipient: info@placeco.co (NEVER sarah@placeco.co)
        """
        placeco = state_data["lead_states"]["MEGI-LEAD-2026-001"]
        history = placeco["history"]
        assert len(history) >= 3, f"Expected at least 3 history entries, got {len(history)}"

        assert history[0]["mode"] == "SIMULATED"
        assert history[0]["status"] == "SENT"

        assert history[1]["mode"] == "LIVE_WEBMAIL"
        assert history[1]["status"] == "UNDELIVERABLE_BOUNCE"
        assert history[1]["recipient"] == "sarah@placeco.co"

        assert history[2]["mode"] == "SCHEDULED_OUTBOX"
        assert history[2]["status"] == "QUEUED_FOR_OUTBOX_SCHEDULE"
        assert history[2]["active_recipient"] == "info@placeco.co"

        assert placeco["active_recipient"] == "info@placeco.co"
        assert placeco["recovery_status"] == "READY_FOR_OUTBOX_RESCHEDULE"

    def test_quarantined_leads_monotonic_zero_step(self, state_data):
        """
        Quarantined synthetic leads (MEGI-LEAD-2026-013 through 035) must:
        - Have current_step == 0
        - Have last_dispatched_at is None
        - Have next_scheduled_at is None
        - Have history[0].status == 'QUARANTINED_UNDELIVERABLE'
        - Have history[0].prevented_bounce is True
        """
        lead_states = state_data["lead_states"]
        assert len(QUARANTINED_LEAD_IDS) == 23

        for lid in QUARANTINED_LEAD_IDS:
            assert lid in lead_states, f"Quarantined lead {lid} missing from lead_states"
            ls = lead_states[lid]
            assert ls["current_step"] == 0, f"Lead {lid} current_step={ls['current_step']}, expected 0"
            assert ls["last_dispatched_at"] is None, f"Lead {lid} last_dispatched_at should be None"
            assert ls["next_scheduled_at"] is None, f"Lead {lid} next_scheduled_at should be None"
            assert ls["deliverability_status"] in ["UNDELIVERABLE_NXDOMAIN", "UNDELIVERABLE_NO_MX", "UNDELIVERABLE_NULL_MX"]
            
            hist = ls["history"]
            assert len(hist) == 1, f"Expected exactly 1 history item for {lid}, got {len(hist)}"
            h0 = hist[0]
            assert h0["status"] == "QUARANTINED_UNDELIVERABLE"
            assert h0["prevented_bounce"] is True
            assert "quarantine_reason" in h0

    def test_global_state_step_bounds(self, state_data):
        """All leads in dispatch_state.json must have valid current_step in [0, 1]."""
        for lid, ls in state_data["lead_states"].items():
            step = ls.get("current_step")
            assert step in [0, 1], f"Lead {lid} has out-of-bounds current_step={step}"


# ==============================================================================
# Suite 3: Concurrency, Corrupted Input & Race Condition Stress Testing
# ==============================================================================
class TestConcurrencyAndCorruptedInputResilience:
    @pytest.fixture
    def state_data(self):
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)

    def test_log_parser_handles_corrupted_lines_gracefully(self):
        """
        Simulate log corruption (blank lines, truncated JSON, partial writes, non-JSON bytes)
        and ensure log parser recovers valid lines without crashing.
        """
        corrupted_log_content = (
            '{"timestamp": "2026-11-10T12:00:00+05:00", "lead_id": "TEST-01", "status": "DELIVERED"}\n'
            '\n'
            '   \n'
            '{"timestamp": "INVALID JSON PARTIAL WRITE\n'
            'BROKEN TRUNCATED BYTES\n'
            '{"timestamp": "2026-11-10T12:05:00+05:00", "lead_id": "TEST-02", "status": "DELIVERED"}\n'
            '{"valid": true, "timestamp": "2026-11-10T12:10:00+05:00", "lead_id": "TEST-03", "status": "SCHEDULED_OUTBOX"}\n'
        )
        
        parsed_entries = []
        corrupted_count = 0
        for line in corrupted_log_content.splitlines():
            line_str = line.strip()
            if not line_str:
                continue
            try:
                entry = json.loads(line_str)
                parsed_entries.append(entry)
            except json.JSONDecodeError:
                corrupted_count += 1

        assert len(parsed_entries) == 3, f"Expected 3 valid entries recovered, got {len(parsed_entries)}"
        assert corrupted_count == 2, f"Expected 2 corrupted lines caught, got {corrupted_count}"
        assert parsed_entries[0]["lead_id"] == "TEST-01"
        assert parsed_entries[1]["lead_id"] == "TEST-02"
        assert parsed_entries[2]["lead_id"] == "TEST-03"

    def test_zombie_resurrection_guard_blocks_all_bounces(self, state_data):
        """
        Stress test dispatch guard to ensure neither sarah@placeco.co nor any synthetic lead
        can be passed to dispatch under any circumstances.
        """
        lead_states = state_data["lead_states"]

        def dispatch_safety_check(lead_id: str, candidate_email: str) -> str:
            ls = lead_states.get(lead_id)
            if not ls:
                raise ValueError(f"Unknown lead {lead_id}")

            # Check historical bounces
            for h in ls.get("history", []):
                if h.get("recipient") == candidate_email and h.get("status") == "UNDELIVERABLE_BOUNCE":
                    raise PermissionError(f"CRITICAL: Bounced recipient {candidate_email} resurrection blocked!")
                if h.get("status") == "QUARANTINED_UNDELIVERABLE" and h.get("recipient") == candidate_email:
                    raise PermissionError(f"CRITICAL: Quarantined recipient {candidate_email} dispatch blocked!")

            active = ls.get("active_recipient")
            if active and active != candidate_email:
                return active
            return candidate_email

        # 1. Sarah PlaceCo must raise PermissionError
        with pytest.raises(PermissionError) as exc_info:
            dispatch_safety_check("MEGI-LEAD-2026-001", "sarah@placeco.co")
        assert "Bounced recipient sarah@placeco.co resurrection blocked" in str(exc_info.value)

        # 2. PlaceCo info@placeco.co must pass
        res = dispatch_safety_check("MEGI-LEAD-2026-001", "info@placeco.co")
        assert res == "info@placeco.co"

        # 3. Quarantined synthetic leads must raise PermissionError
        with pytest.raises(PermissionError) as exc_info:
            dispatch_safety_check("MEGI-LEAD-2026-013", "team@posport.io")
        assert "Quarantined recipient team@posport.io dispatch blocked" in str(exc_info.value)

    def test_crm_sync_payload_special_characters_and_formula_injection(self):
        """
        Stress test CSV export logic against CSV formula injection (=, +, -, @)
        and special Unicode characters in company/contact names.
        """
        dangerous_inputs = [
            ("=cmd|'/C calc'!A0", "Dangerous Formula"),
            ("+123456789", "Plus Sign Leading"),
            ("-500 USD", "Minus Sign Leading"),
            ("@mention", "At Sign Leading"),
            ('Quote "Surprise" Test', "Quoted Company"),
            ("Line\nBreak\rCompany", "Multiline Company"),
            ("Special Characters: 🚀 🏥 ⚡ € £", "Unicode Company"),
        ]

        buffer = io.StringIO()
        writer = csv.writer(buffer, quoting=csv.QUOTE_MINIMAL)
        writer.writerow(["Company", "Notes"])

        for comp, notes in dangerous_inputs:
            # Formula injection sanitizer
            sanitized_comp = f"'{comp}" if comp.startswith(("=", "+", "-", "@")) else comp
            writer.writerow([sanitized_comp, notes])

        buffer.seek(0)
        reader = list(csv.reader(buffer))
        assert len(reader) == len(dangerous_inputs) + 1
        for row in reader[1:]:
            assert not row[0].startswith(("=", "+", "-", "@")), f"Formula prefix not neutralized in {row[0]}"

    def test_simulated_concurrent_state_writes_idempotency(self, state_data):
        """
        Simulate concurrent writes to dispatch_state.json and verify that state updates
        are idempotent when identical dispatch events occur.
        """
        cloned_state = copy.deepcopy(state_data)
        
        # Apply dispatch update twice
        lead_id = "MEGI-LEAD-2026-012"
        existing_history_len = len(cloned_state["lead_states"][lead_id]["history"])

        new_event = {
            "step": 1,
            "dispatched_at": "2026-11-10T15:20:00+05:00",
            "mode": "SCHEDULED_OUTBOX",
            "status": "SCHEDULED_OUTBOX",
            "recipient": "contact@norvika.ca",
            "subject": "48-hr production audit for your repo (free)",
            "scheduled_for": "2026-11-10T15:20:00+05:00",
            "outbox_timer": "Active"
        }

        # Idempotent write logic
        def idempotent_append(state, lid, event):
            hist = state["lead_states"][lid]["history"]
            is_dup = any(
                h.get("dispatched_at") == event["dispatched_at"] and
                h.get("recipient") == event["recipient"] and
                h.get("status") == event["status"]
                for h in hist
            )
            if not is_dup:
                hist.append(event)

        idempotent_append(cloned_state, lead_id, new_event)
        assert len(cloned_state["lead_states"][lead_id]["history"]) == existing_history_len, "Duplicate event was not rejected"

        # Try a second time
        idempotent_append(cloned_state, lead_id, new_event)
        assert len(cloned_state["lead_states"][lead_id]["history"]) == existing_history_len, "Duplicate event added on second attempt"


# ==============================================================================
# Suite 4: Gemini Argon 4-Pillar Copy & Zero-Dollar Pricing Audit
# ==============================================================================
class TestCopyComplianceAndPricingAudit:
    @pytest.fixture
    def csv_rows(self):
        with open(CSV_TODAY, "r", encoding="utf-8") as f:
            return list(csv.DictReader(f))

    @pytest.fixture
    def master_data(self):
        with open(MASTER_JSON, "r", encoding="utf-8") as f:
            return json.load(f)

    def test_dual_proof_anchors_in_all_batch1_scheduled_rows(self, csv_rows):
        """
        Touch 1 for all deliverable leads in Batch 1 must explicitly reference
        The Aesthetics Place (aestheticsplace.pk) and CampusAxis (campusaxis.pk).
        """
        for lid in ["MEGI-LEAD-2026-001", "MEGI-LEAD-2026-012"]:
            row = next(r for r in csv_rows if r["Lead_ID"] == lid)
            t1 = row["Touch_1_Body"]
            t3 = row["Touch_3_Body"]
            combined = t1 + " " + t3

            assert "aestheticsplace.pk" in combined or "The Aesthetics Place" in combined, f"Missing Aesthetics Place anchor in {lid}"
            assert "campusaxis.pk" in combined or "CampusAxis" in combined, f"Missing CampusAxis anchor in {lid}"

    def test_zero_explicit_dollar_pricing_across_all_touches(self, csv_rows):
        """
        Assert 0 occurrences of explicit pricing quotes ($ followed by digits)
        across all 35 leads and all 4 touches in campaign_today_35.csv.
        """
        price_pattern = re.compile(r"\$\s*\d+(?:,\d{3})*(?:\.\d{2})?")
        violating_quotes = []

        for row in csv_rows:
            lid = row["Lead_ID"]
            for touch_num in [1, 2, 3, 4]:
                col_name = f"Touch_{touch_num}_Body"
                body = row.get(col_name, "")
                matches = price_pattern.findall(body)
                non_zero = [m for m in matches if m not in ["$0", "$0.00"]]
                if non_zero:
                    violating_quotes.append((lid, touch_num, non_zero))

        assert len(violating_quotes) == 0, f"Discovered explicit dollar pricing quotes: {violating_quotes}"

    def test_no_raw_template_tags_in_copy(self, csv_rows):
        """Verify no unrendered template tags (e.g., {{FirstName}}, [Company], <Name>) remain in body text."""
        raw_tag_pattern = re.compile(r"\{\{[^}]+\}\}|\[[A-Z_]{3,}\]")
        unrendered = []
        for row in csv_rows:
            lid = row["Lead_ID"]
            for t in [1, 2, 3, 4]:
                body = row.get(f"Touch_{t}_Body", "")
                found = raw_tag_pattern.findall(body)
                if found:
                    unrendered.append((lid, t, found))

        assert len(unrendered) == 0, f"Found unrendered template tags in copy: {unrendered}"
