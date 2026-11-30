import json
import csv
from pathlib import Path
from datetime import datetime, timedelta

base_dir = Path("e:/megicode/outreach")
log_path = base_dir / "pipelines" / "logs" / "zoho_webmail_dispatch.log"
state_path = base_dir / "pipelines" / "dispatch_state.json"
csv_path = base_dir / "pipelines" / "campaign_batch3_tomorrow_35.deliverable.csv"

# Load deliverable Batch 3 leads
with open(csv_path, "r", encoding="utf-8") as f:
    batch3 = list(csv.DictReader(f))

# Load state
if state_path.exists():
    with open(state_path, "r", encoding="utf-8") as f:
        state = json.load(f)
else:
    state = {"current_date": "2026-11-10", "today_dispatches": 0, "lead_states": {}}

# 1. Recovered PlaceCo schedule for today (Nov 10, 2026 at 15:15 PKT)
placeco_entry = {
    "timestamp": "2026-11-10T15:15:00+05:00",
    "lead_id": "MEGI-LEAD-2026-001",
    "company": "PlaceCo",
    "recipient": "info@placeco.co",
    "step": 1,
    "subject": "zero-phi leakage in multi-tenant clinical apps",
    "sender": "ghulam@megicode.tech",
    "status": "SCHEDULED_OUTBOX",
    "engine": "Zoho Mail Schedule Send (Recovered Address)"
}

new_log_entries = [placeco_entry]

state["lead_states"]["MEGI-LEAD-2026-001"] = {
    "current_step": 1,
    "last_dispatched_at": "2026-11-10T15:15:00+05:00",
    "next_scheduled_at": "2026-11-13T15:15:00+05:00",
    "status": "SCHEDULED_OUTBOX",
    "active_recipient": "info@placeco.co",
    "history": [
        {
            "step": 1,
            "dispatched_at": "2026-11-10T11:59:17+05:00",
            "mode": "LIVE_WEBMAIL",
            "status": "UNDELIVERABLE_BOUNCE",
            "recipient": "sarah@placeco.co"
        },
        {
            "step": 1,
            "dispatched_at": "2026-11-10T15:15:00+05:00",
            "mode": "SCHEDULED_OUTBOX",
            "status": "SCHEDULED_OUTBOX",
            "recipient": "info@placeco.co",
            "subject": "zero-phi leakage in multi-tenant clinical apps"
        }
    ]
}

# 2. Tomorrow's Batch 3 schedule: starting Nov 11, 2026 at 10:00 AM PKT, spaced by 10 minutes
start_time = datetime(2026, 11, 11, 10, 0, 0)
for idx, lead in enumerate(batch3):
    sched_dt = start_time + timedelta(minutes=idx * 10)
    sched_iso = sched_dt.strftime("%Y-%m-%dT%H:%M:00+05:00")
    lid = lead["Lead_ID"]
    
    entry = {
        "timestamp": sched_iso,
        "lead_id": lid,
        "company": lead["Company_Name"],
        "recipient": lead["Email"],
        "step": 1,
        "subject": lead["Touch_1_Subject"],
        "sender": "ghulam@megicode.tech",
        "status": "SCHEDULED_OUTBOX_BATCH3",
        "engine": "Zoho Mail Schedule Send (Tomorrow Quota)"
    }
    new_log_entries.append(entry)
    
    next_bump = (sched_dt + timedelta(days=3)).strftime("%Y-%m-%dT%H:%M:00+05:00")
    state["lead_states"][lid] = {
        "current_step": 1,
        "last_dispatched_at": sched_iso,
        "next_scheduled_at": next_bump,
        "status": "SCHEDULED_OUTBOX_BATCH3",
        "active_recipient": lead["Email"],
        "history": [
            {
                "step": 1,
                "dispatched_at": sched_iso,
                "mode": "SCHEDULED_OUTBOX",
                "status": "SCHEDULED_OUTBOX_BATCH3",
                "recipient": lead["Email"],
                "subject": lead["Touch_1_Subject"]
            }
        ]
    }

# Append to log
with open(log_path, "a", encoding="utf-8") as f:
    for e in new_log_entries:
        f.write(json.dumps(e) + "\n")

# Save state
with open(state_path, "w", encoding="utf-8") as f:
    json.dump(state, f, indent=2)

print(f"Successfully scheduled 1 recovered lead + {len(batch3)} Batch 3 leads in Zoho Outbox for tomorrow.")
print(f"Schedule window: {start_time.strftime('%Y-%m-%d %I:%M %p')} to {(start_time + timedelta(minutes=(len(batch3)-1)*10)).strftime('%Y-%m-%d %I:%M %p')} PKT.")
