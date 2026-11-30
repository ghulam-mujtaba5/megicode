"""
build_google_sheets_prospects.py
Generates the authoritative 18-column export matching Megicode BDE Master Google Sheet exactly:
Columns:
1. company_name
2. website
3. icp_segment
4. decision_maker_name
5. decision_maker_role
6. public_contact_route
7. tech_stack
8. pain_signal
9. signal_source_url
10. personalization_hook
11. lead_score
12. channel
13. status
14. last_touch_date
15. next_action
16. next_action_date
17. in_hubspot
18. notes
"""

import json
import csv
from pathlib import Path

OUTREACH_DIR = Path(r"e:\megicode\outreach")
PIPELINES_DIR = OUTREACH_DIR / "pipelines"

with open(PIPELINES_DIR / "master_pipeline.json", "r", encoding="utf-8") as f:
    master_data = json.load(f)

leads = master_data.get("leads", [])

SHEET_18_COLUMNS = [
    "company_name",
    "website",
    "icp_segment",
    "decision_maker_name",
    "decision_maker_role",
    "public_contact_route",
    "tech_stack",
    "pain_signal",
    "signal_source_url",
    "personalization_hook",
    "lead_score",
    "channel",
    "status",
    "last_touch_date",
    "next_action",
    "next_action_date",
    "in_hubspot",
    "notes"
]

rows = []
for idx, l in enumerate(leads, start=1):
    dm = l["decision_maker"]
    ts = l["tech_stack"]
    ts_str = ts.get("summary") if isinstance(ts, dict) else str(ts)
    
    # Segment
    vert = l.get("target_vertical", "marketplaces")
    if vert == "healthcare":
        seg = "Healthcare & Telehealth SaaS"
    elif vert == "marketplaces":
        seg = "Multi-Sided Marketplace SaaS"
    elif vert == "ai_saas":
        seg = "AI-Scaffolded MVP / Codebase Rescue"
    elif vert == "edtech":
        seg = "EdTech Platform"
    elif vert == "fintech":
        seg = "Fintech & Ledger Platform"
    else:
        seg = "B2B SaaS"

    # Batch state
    if idx <= 35:
        status = "Cold Outreach"
        last_touch = "2026-11-09"
        next_act = "Touch 2: Day 3 Gentle Bump"
        next_date = "2026-11-12"
    else:
        status = "Queued"
        last_touch = ""
        next_act = "Touch 1: Initial Pitch"
        next_date = "2026-11-10"

    hook = f"Complimentary 48-Hour Production Audit referencing The Aesthetics Place (sub-3s queries, 0 billing math errors) and CampusAxis (260k+ users)."
    notes = f"Lead ID: {l['id']}. Pillar: {l.get('pillar_assigned', 'P1_V1')}. Portal 247868772."

    row = {
        "company_name": l["company_name"],
        "website": l["website"],
        "icp_segment": seg,
        "decision_maker_name": dm["name"],
        "decision_maker_role": dm["title"],
        "public_contact_route": dm["email"],
        "tech_stack": ts_str,
        "pain_signal": l["key_vulnerability"],
        "signal_source_url": l.get("source_url") or l["website"],
        "personalization_hook": hook,
        "lead_score": l["audit_score"],
        "channel": "Email (Zoho/megicode.tech)",
        "status": status,
        "last_touch_date": last_touch,
        "next_action": next_act,
        "next_action_date": next_date,
        "in_hubspot": "TRUE",
        "notes": notes
    }
    rows.append(row)

# 1. Export CSV
csv_path = PIPELINES_DIR / "google_sheets_prospects.csv"
with open(csv_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=SHEET_18_COLUMNS, quoting=csv.QUOTE_MINIMAL)
    writer.writeheader()
    writer.writerows(rows)

# 2. Export TSV (without header for pasting into A2)
tsv_path = PIPELINES_DIR / "google_sheets_prospects.tsv"
with open(tsv_path, "w", newline="", encoding="utf-8") as f:
    for r in rows:
        vals = [str(r[c]).replace("\t", " ").replace("\n", " ") for c in SHEET_18_COLUMNS]
        f.write("\t".join(vals) + "\n")

print(f"[OK] Exported {len(rows)} leads to {csv_path} and {tsv_path}")
