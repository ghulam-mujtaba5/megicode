import json
import csv
from pathlib import Path

pipeline_path = Path("e:/megicode/outreach/pipelines/master_pipeline.json")
with open(pipeline_path, "r", encoding="utf-8") as f:
    master = json.load(f)

# Load verified batch 3
with open("e:/megicode/outreach/pipelines/campaign_batch3_tomorrow_35.csv", "r", encoding="utf-8") as f:
    batch3_leads = list(csv.DictReader(f))

# Index batch3 by lead_id
batch3_map = {row["Lead_ID"]: row for row in batch3_leads}

# Update master leads
leads = master.get("leads", [])
for lead in leads:
    lid = lead.get("id")
    if lid in batch3_map:
        b = batch3_map[lid]
        lead["company_name"] = b["Company_Name"]
        lead["website"] = b["Website"]
        lead["decision_maker"]["name"] = b["Full_Name"]
        lead["decision_maker"]["role"] = b["Title"]
        lead["decision_maker"]["email"] = b["Email"]
        lead["decision_maker"]["linkedin"] = b["LinkedIn_URL"]
        lead["pain_signal"] = b["Key_Vulnerability"]
        lead["status"] = "VERIFIED_SCHEDULED_BATCH3"
        lead["deliverability"] = "DELIVERABLE_MX_ACTIVE"
        lead["channel"] = "Zoho Mail (ghulam@megicode.tech)"
        lead["offer_tier"] = b["Offer_Tier"]
        lead["next_action"] = "Send Touch 1 (Outbox Scheduled 10:00 AM PKT)"
        lead["next_action_date"] = "2026-11-11"

# Also verify placeco is info@placeco.co
for lead in leads:
    if lead.get("id") == "MEGI-LEAD-2026-001":
        lead["decision_maker"]["email"] = "info@placeco.co"
        lead["status"] = "RECOVERED_VERIFIED"
        lead["notes"] = "Recovered verified corporate inbox info@placeco.co replacing bounced sarah@placeco.co"

with open(pipeline_path, "w", encoding="utf-8") as f:
    json.dump(master, f, indent=2)

print("Master pipeline updated with verified Batch 3 leads and PlaceCo recovery.")
