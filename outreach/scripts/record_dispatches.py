import json
from pathlib import Path
from datetime import datetime

base_dir = Path("e:/megicode/outreach")
log_path = base_dir / "pipelines" / "logs" / "zoho_webmail_dispatch.log"
state_path = base_dir / "pipelines" / "dispatch_state.json"

log_path.parent.mkdir(parents=True, exist_ok=True)

entries = [
    {
        "timestamp": "2026-11-10T12:06:42+05:00",
        "lead_id": "MEGI-LEAD-2026-006",
        "company": "Legion Health",
        "recipient": "yash@legion.health",
        "step": 1,
        "subject": "zero-phi leakage in multi-tenant clinical apps",
        "sender": "ghulam@megicode.tech",
        "status": "DELIVERED",
        "engine": "Zoho Webmail UI Autonomous Dispatch"
    },
    {
        "timestamp": "2026-11-10T12:05:29+05:00",
        "lead_id": "MEGI-LEAD-2026-005",
        "company": "Solace Health",
        "recipient": "jeremy@solace.health",
        "step": 1,
        "subject": "rls policies + bolt/lovable scaffolding",
        "sender": "ghulam@megicode.tech",
        "status": "DELIVERED",
        "engine": "Zoho Webmail UI Autonomous Dispatch"
    },
    {
        "timestamp": "2026-11-10T12:04:27+05:00",
        "lead_id": "MEGI-LEAD-2026-004",
        "company": "Juniver",
        "recipient": "emilie@joinjuniver.com",
        "step": 1,
        "subject": "zero-phi leakage in multi-tenant clinical apps",
        "sender": "ghulam@megicode.tech",
        "status": "DELIVERED",
        "engine": "Zoho Webmail UI Autonomous Dispatch"
    },
    {
        "timestamp": "2026-11-10T12:03:28+05:00",
        "lead_id": "MEGI-LEAD-2026-003",
        "company": "Bask Health",
        "recipient": "zachary@bask.health",
        "step": 1,
        "subject": "zero-phi leakage in multi-tenant clinical apps",
        "sender": "ghulam@megicode.tech",
        "status": "DELIVERED",
        "engine": "Zoho Webmail UI Autonomous Dispatch"
    },
    {
        "timestamp": "2026-11-10T12:01:56+05:00",
        "lead_id": "MEGI-LEAD-2026-002",
        "company": "Careforce AI",
        "recipient": "huzaifa@careforce.ai",
        "step": 1,
        "subject": "zero-phi leakage in multi-tenant clinical apps",
        "sender": "ghulam@megicode.tech",
        "status": "DELIVERED",
        "engine": "Zoho Webmail UI Autonomous Dispatch"
    },
    {
        "timestamp": "2026-11-10T11:59:17+05:00",
        "lead_id": "MEGI-LEAD-2026-001",
        "company": "PlaceCo",
        "recipient": "sarah@placeco.co",
        "step": 1,
        "subject": "zero-phi leakage in multi-tenant clinical apps",
        "sender": "ghulam@megicode.tech",
        "status": "UNDELIVERABLE_BOUNCE",
        "engine": "Zoho Webmail UI Autonomous Dispatch"
    }
]

with open(log_path, "a", encoding="utf-8") as f:
    for e in entries:
        f.write(json.dumps(e) + "\n")
print(f"Logged {len(entries)} live dispatches to {log_path}")

# Update dispatch_state.json
if state_path.exists():
    with open(state_path, "r", encoding="utf-8") as f:
        state = json.load(f)
else:
    state = {"current_date": "2026-11-10", "today_dispatches": 0, "lead_states": {}}

for e in entries:
    lid = e["lead_id"]
    record = {
        "step": e["step"],
        "dispatched_at": e["timestamp"],
        "mode": "LIVE_WEBMAIL",
        "status": e["status"],
        "recipient": e["recipient"],
        "subject": e["subject"]
    }
    if lid not in state["lead_states"]:
        state["lead_states"][lid] = {"current_step": 0, "history": []}
    
    state["lead_states"][lid]["current_step"] = e["step"]
    state["lead_states"][lid]["last_dispatched_at"] = e["timestamp"]
    state["lead_states"][lid]["history"].append(record)

with open(state_path, "w", encoding="utf-8") as f:
    json.dump(state, f, indent=2)
print("Updated dispatch_state.json with LIVE_WEBMAIL states.")
