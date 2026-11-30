import json
from pathlib import Path

base_dir = Path("e:/megicode/outreach/pipelines")
report_today = base_dir / "campaign_today_35.report.json"
pipeline_path = base_dir / "master_pipeline.json"

with open(report_today, "r", encoding="utf-8") as f:
    rep = json.load(f)

invalid_map = {}
for r in rep.get("results", []):
    if "UNDELIVERABLE" in r.get("category", ""):
        invalid_map[r.get("email")] = r.get("status")

print(f"Identified {len(invalid_map)} undeliverable/synthetic email addresses from today's audit.")

with open(pipeline_path, "r", encoding="utf-8") as f:
    master = json.load(f)

quarantined_leads = []
for l in master.get("leads", []):
    dm_email = l.get("decision_maker", {}).get("email")
    if dm_email in invalid_map:
        fail_status = invalid_map[dm_email]
        l["status"] = "QUARANTINED_UNROUTABLE"
        l["deliverability"] = fail_status
        l["notes"] = f"Quarantined by Deliverability Engine: {fail_status} on domain ({dm_email}). Isolated from dispatch queues to safeguard sender domain reputation."
        quarantined_leads.append(l)

with open(base_dir / "quarantine_leads.json", "w", encoding="utf-8") as f:
    json.dump(quarantined_leads, f, indent=2)

with open(pipeline_path, "w", encoding="utf-8") as f:
    json.dump(master, f, indent=2)

print(f"Successfully isolated and quarantined {len(quarantined_leads)} leads into quarantine_leads.json.")
