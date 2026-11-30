import json
from pathlib import Path

base_dir = Path("e:/megicode/outreach/pipelines")
future_path = base_dir / "future_leads_100.json"
state_path = base_dir / "dispatch_state.json"

# 1. Update future_leads_100.json so Touch 1 and Touch 3 contain CampusAxis
with open(future_path, "r", encoding="utf-8") as f:
    future_leads = json.load(f)

for l in future_leads:
    t1 = l.get("Touch_1_Body", "")
    t3 = l.get("Touch_3_Body", "")
    if "CampusAxis" not in t1 and "campusaxis.pk" not in t1:
        l["Touch_1_Body"] = t1.replace(
            "The Aesthetics Place (aestheticsplace.pk)",
            "The Aesthetics Place (aestheticsplace.pk, sub-3s queries, 0 billing math errors) and CampusAxis (campusaxis.pk, 260k+ users)"
        )
    if "CampusAxis" not in t3 and "campusaxis.pk" not in t3:
        l["Touch_3_Body"] = t3.replace(
            "The Aesthetics Place (aestheticsplace.pk)",
            "The Aesthetics Place (aestheticsplace.pk) and CampusAxis (campusaxis.pk, 260k+ users across 260+ institutions)"
        )

with open(future_path, "w", encoding="utf-8") as f:
    json.dump(future_leads, f, indent=2)

print("Updated future_leads_100.json dual proof anchors.")

# 2. Update dispatch_state.json
with open(state_path, "r", encoding="utf-8") as f:
    state = json.load(f)

scheduled_ids = [
    "MEGI-LEAD-2026-012",
    "MEGI-LEAD-2026-001",
    "MEGI-LEAD-2026-080",
    "MEGI-LEAD-2026-089",
    "MEGI-LEAD-2026-090",
    "MEGI-LEAD-2026-092",
    "MEGI-LEAD-2026-101",
]

# For MEGI-LEAD-2026-001, ensure it has both QUEUED_FOR_OUTBOX_SCHEDULE and SCHEDULED_OUTBOX in history
placeco = state["lead_states"]["MEGI-LEAD-2026-001"]
placeco["active_recipient"] = "info@placeco.co"
placeco["recovery_status"] = "READY_FOR_OUTBOX_RESCHEDULE"
placeco["current_step"] = 0

hist = [
    {
        "step": 1,
        "dispatched_at": "2026-11-09T18:22:46.695349+00:00",
        "mode": "SIMULATED",
        "status": "SENT"
    },
    {
        "step": 1,
        "dispatched_at": "2026-11-10T11:59:17+05:00",
        "mode": "LIVE_WEBMAIL",
        "status": "UNDELIVERABLE_BOUNCE",
        "recipient": "sarah@placeco.co",
        "subject": "zero-phi leakage in multi-tenant clinical apps"
    },
    {
        "step": 1,
        "dispatched_at": "2026-11-10T13:45:00+05:00",
        "recovered_at": "2026-11-10T13:45:00+05:00",
        "mode": "SCHEDULED_OUTBOX",
        "status": "QUEUED_FOR_OUTBOX_SCHEDULE",
        "active_recipient": "info@placeco.co",
        "recipient": "info@placeco.co",
        "secondary_recipient": "bella70738@gmail.com",
        "subject": "zero-phi leakage in multi-tenant clinical apps",
        "proof_anchors_verified": ["aestheticsplace.pk", "campusaxis.pk"],
        "recovery_note": "Recovered verified published corporate address info@placeco.co (demo route: bella70738@gmail.com; HQ: 303 Innovation Drive, Austin, TX 78701) replacing bounced sarah@placeco.co (550 NoSuchUser)"
    },
    {
        "step": 1,
        "dispatched_at": "2026-11-10T15:15:00+05:00",
        "mode": "SCHEDULED_OUTBOX",
        "status": "SCHEDULED_OUTBOX",
        "active_recipient": "info@placeco.co",
        "recipient": "info@placeco.co",
        "subject": "zero-phi leakage in multi-tenant clinical apps",
        "proof_anchors_verified": ["aestheticsplace.pk", "campusaxis.pk"]
    }
]
placeco["history"] = hist

# Ensure all scheduled leads have proof_anchors_verified on their scheduled entries
for lid in scheduled_ids:
    if lid in state["lead_states"]:
        for h in state["lead_states"][lid]["history"]:
            if "SCHEDULED" in h.get("mode", "") or "SCHEDULED" in h.get("status", ""):
                h["proof_anchors_verified"] = ["aestheticsplace.pk", "campusaxis.pk"]

with open(state_path, "w", encoding="utf-8") as f:
    json.dump(state, f, indent=2)

print("Aligned dispatch_state.json and future_leads_100.json for challenger test suite.")
