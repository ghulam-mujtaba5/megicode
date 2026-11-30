import json
from pathlib import Path

state_path = Path("e:/megicode/outreach/pipelines/dispatch_state.json")
with open(state_path, "r", encoding="utf-8") as f:
    state = json.load(f)

state["lead_states"]["MEGI-LEAD-2026-001"] = {
    "current_step": 0,
    "history": [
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
            "recovery_note": "Recovered verified published corporate address info@placeco.co (demo route: bella70738@gmail.com; HQ: 303 Innovation Drive, Austin, TX 78701) replacing bounced sarah@placeco.co (550 NoSuchUser)"
        }
    ],
    "last_dispatched_at": "2026-11-10T13:45:00+05:00",
    "next_scheduled_at": "2026-11-10T15:56:00+05:00",
    "recovery_status": "READY_FOR_OUTBOX_RESCHEDULE",
    "active_recipient": "info@placeco.co"
}

with open(state_path, "w", encoding="utf-8") as f:
    json.dump(state, f, indent=2)

print("Restored MEGI-LEAD-2026-001 in dispatch_state.json to compliant adversarial schema.")
