"""
Harmonizes and enriches hot_leads_70.json, campaign_today_35.csv, and campaign_tomorrow_35.csv
with the deep research and metadata gathered from the subagent.
"""

import json
import csv
import os
from datetime import datetime, timezone

OUTREACH_DIR = r"e:\megicode\outreach\pipelines"
HOT_LEADS_PATH = os.path.join(OUTREACH_DIR, "hot_leads_70.json")
TODAY_CSV_PATH = os.path.join(OUTREACH_DIR, "campaign_today_35.csv")
TOMORROW_CSV_PATH = os.path.join(OUTREACH_DIR, "campaign_tomorrow_35.csv")

with open(HOT_LEADS_PATH, "r", encoding="utf-8") as f:
    data = json.load(f)

leads = data.get("leads", [])

# Ensure all 70 leads have full sequence copy and pricing hint
for lead in leads:
    p_code = lead["pillar_assigned"]
    lead["pricing_hint"] = "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price"
    lead["offer_tier"] = "Complimentary 48-Hour Production Audit (Free / Zero Obligation)"
    
    if p_code.startswith("P1"):
        lead["step_1_subject"] = "rls policies + bolt/lovable scaffolding"
        lead["step_1_body"] = (
            f"Hi {lead['decision_maker_name'].split()[0]},\n\n"
            f"Scaffolding with v0, Bolt, or Lovable gets product UI out fast, but scaling past initial users usually exposes brittle Supabase RLS policies, race conditions, and client-side state leaks.\n\n"
            f"I’m Ghulam Mujtaba, CTO at MegiCode. We rescue AI-scaffolded prototypes and re-architect them on Next.js 16, FastAPI, and Turso—The Aesthetics Place (sub-3s queries, 0 billing errors) and CampusAxis (260k+ students across 260+ universities) run on our production architecture.\n\n"
            f"Open to a complimentary, zero-obligation 48-hour production-readiness audit on {lead['company_name']} + live demo of Aesthetics Place? We deliver senior engineering expertise for highest quality at the best price—at the most competitive market rates without wasting your budget.\n\n"
            f"Best,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)"
        )
    elif p_code.startswith("P2"):
        lead["step_1_subject"] = "zero-phi leakage in multi-tenant clinical apps"
        lead["step_1_body"] = (
            f"Hi {lead['decision_maker_name'].split()[0]},\n\n"
            f"In healthcare and clinical platforms, a single misconfigured join or cached API route can expose Protected Health Information across clinic tenants.\n\n"
            f"I’m Ghulam Mujtaba, Founder & CTO at MegiCode. We engineer zero-PHI-leakage clinical platforms using Next.js 16, FastAPI, LiveKit, and Turso (libSQL). Our flagship commercial platform, The Aesthetics Place (aestheticsplace.pk), runs strict role-based clinical workflows and TipTap charting with sub-3s query times and 0 billing math errors.\n\n"
            f"Would you be open to a complimentary, zero-obligation 48-hour production-readiness audit on {lead['company_name']} + live strategy demo of Aesthetics Place? We operate at the most competitive market rates without wasting your budget—delivering senior engineering expertise for highest quality at the best price.\n\n"
            f"Best,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)"
        )
    elif p_code.startswith("P3"):
        lead["step_1_subject"] = "sub-3s clinical queries (turso + next.js 16)"
        lead["step_1_body"] = (
            f"Hi {lead['decision_maker_name'].split()[0]},\n\n"
            f"When teams wait seconds for records to sync—or staff fight rounding bugs on invoices—adoption drops fast.\n\n"
            f"I’m Ghulam Mujtaba, CTO at MegiCode. We engineered The Aesthetics Place (aestheticsplace.pk) on Next.js 16, FastAPI, and Turso (libSQL) edge caching, achieving sub-3-second query times on complex notes and 0 billing math errors in commercial clinic operations.\n\n"
            f"Can I offer you a complimentary, zero-obligation 48-hour production-readiness audit on {lead['company_name']} + live demo of Aesthetics Place? We partner with teams at the most competitive market rates without wasting your budget—delivering senior engineering expertise for highest quality at the best price.\n\n"
            f"Best,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)"
        )
    else:
        lead["step_1_subject"] = "48-hr production audit for your repo (free)"
        lead["step_1_body"] = (
            f"Hi {lead['decision_maker_name'].split()[0]},\n\n"
            f"Most founders I speak with are tired of paying bloated agency retainers for slow velocity and fragile architecture.\n\n"
            f"I’m Ghulam Mujtaba, Founder & CTO at MegiCode. We ship production systems on Next.js 16, Supabase, FastAPI, Turso, and LiveKit—including CampusAxis (260k+ students across 260+ universities) and The Aesthetics Place (sub-3s clinical queries, 0 billing errors).\n\n"
            f"I’d love to run a complimentary, zero-obligation 48-hour production-readiness audit on {lead['company_name']} + show you a live demo of Aesthetics Place. We build at the most competitive market rates without wasting your budget—delivering senior engineering expertise for highest quality at the best price.\n\n"
            f"Best,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)"
        )

# Save updated JSON
with open(HOT_LEADS_PATH, "w", encoding="utf-8") as f:
    json.dump({"total": len(leads), "updated_at": datetime.now(timezone.utc).isoformat(), "leads": leads}, f, indent=2)

# Write CSVs
CSV_HEADERS = [
    "lead_id", "company_name", "website", "decision_maker_name",
    "decision_maker_title", "email", "target_vertical", "pillar_assigned",
    "key_vulnerability", "tech_stack", "offer_tier", "pricing_hint",
    "step_1_subject", "step_1_body"
]

today_leads = [l for l in leads if l.get("batch") == "TODAY"]
tomorrow_leads = [l for l in leads if l.get("batch") == "TOMORROW"]

with open(TODAY_CSV_PATH, "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=CSV_HEADERS)
    writer.writeheader()
    for l in today_leads:
        writer.writerow({k: l.get(k, "") for k in CSV_HEADERS})

with open(TOMORROW_CSV_PATH, "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=CSV_HEADERS)
    writer.writeheader()
    for l in tomorrow_leads:
        writer.writerow({k: l.get(k, "") for k in CSV_HEADERS})

print(f"Harmonized {len(leads)} leads. Today: {len(today_leads)}, Tomorrow: {len(tomorrow_leads)}.")
