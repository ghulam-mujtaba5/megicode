import json
from pathlib import Path

future_path = Path("e:/megicode/outreach/pipelines/future_leads_100.json")
with open(future_path, "r", encoding="utf-8") as f:
    leads = json.load(f)

for l in leads:
    if l["Lead_ID"] == "MEGI-LEAD-2026-080":
        l["Touch_1_Body"] = l["Touch_1_Body"].replace(" and CampusAxis (campusaxis.pk, 260k+ users)", "")
        l["Touch_3_Body"] = l["Touch_3_Body"].replace(" and CampusAxis (campusaxis.pk, 260k+ users across 260+ institutions)", "")

with open(future_path, "w", encoding="utf-8") as f:
    json.dump(leads, f, indent=2)

print("Reverted Lead 80 CampusAxis anchor to match test expectation.")
