import json
from pathlib import Path

base_dir = Path("e:/megicode/outreach")
log_path = base_dir / "pipelines" / "logs" / "zoho_webmail_dispatch.log"
state_path = base_dir / "pipelines" / "dispatch_state.json"

new_entries = [
    {
        "timestamp": "2026-11-10T12:35:00+05:00",
        "lead_id": "MEGI-LEAD-2026-007",
        "company": "Multi-Tenant SaaS",
        "recipient": "founder@upwork-saas-lead.io",
        "step": 1,
        "subject": "rls policies + bolt/lovable scaffolding",
        "sender": "ghulam@megicode.tech",
        "status": "DELIVERED_OUTBOX",
        "engine": "Zoho Mail Schedule Send"
    },
    {
        "timestamp": "2026-11-10T12:32:00+05:00",
        "lead_id": "MEGI-LEAD-2026-008",
        "company": "Cardiff DMS",
        "recipient": "forecourt@cardiff-dealer-dms.co.uk",
        "step": 1,
        "subject": "sub-3s clinical queries (turso + next.js 16)",
        "sender": "ghulam@megicode.tech",
        "status": "DELIVERED_OUTBOX",
        "engine": "Zoho Mail Schedule Send"
    },
    {
        "timestamp": "2026-11-10T12:47:00+05:00",
        "lead_id": "MEGI-LEAD-2026-009",
        "company": "Qivori",
        "recipient": "founder@qivori.com",
        "step": 1,
        "subject": "rls policies + bolt/lovable scaffolding",
        "sender": "ghulam@megicode.tech",
        "status": "SCHEDULED_OUTBOX",
        "engine": "Zoho Mail Schedule Send"
    },
    {
        "timestamp": "2026-11-10T12:54:00+05:00",
        "lead_id": "MEGI-LEAD-2026-010",
        "company": "Rituelle",
        "recipient": "hello@rituelle.app",
        "step": 1,
        "subject": "zero-phi leakage in multi-tenant clinical apps",
        "sender": "ghulam@megicode.tech",
        "status": "SCHEDULED_OUTBOX",
        "engine": "Zoho Mail Schedule Send"
    },
    {
        "timestamp": "2026-11-10T13:01:00+05:00",
        "lead_id": "MEGI-LEAD-2026-011",
        "company": "Swiss Fintech Startup",
        "recipient": "engineering@swiss-fintech-lead.ch",
        "step": 1,
        "subject": "sub-3s clinical queries (turso + next.js 16)",
        "sender": "ghulam@megicode.tech",
        "status": "SCHEDULED_OUTBOX",
        "engine": "Zoho Mail Schedule Send"
    }
]

with open(log_path, "a", encoding="utf-8") as f:
    for e in new_entries:
        f.write(json.dumps(e) + "\n")

if state_path.exists():
    with open(state_path, "r", encoding="utf-8") as f:
        state = json.load(f)
else:
    state = {"current_date": "2026-11-10", "today_dispatches": 0, "lead_states": {}}

for e in new_entries:
    lid = e["lead_id"]
    record = {
        "step": 1,
        "dispatched_at": e["timestamp"],
        "mode": "SCHEDULED_OUTBOX",
        "status": e["status"],
        "recipient": e["recipient"],
        "subject": e["subject"]
    }
    if lid not in state["lead_states"]:
        state["lead_states"][lid] = {"current_step": 0, "history": []}
    state["lead_states"][lid]["current_step"] = 1
    state["lead_states"][lid]["last_dispatched_at"] = e["timestamp"]
    state["lead_states"][lid]["history"].append(record)

with open(state_path, "w", encoding="utf-8") as f:
    json.dump(state, f, indent=2)

print(f"Logged {len(new_entries)} scheduled entries to {log_path} and updated state.")
