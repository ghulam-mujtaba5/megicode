"""
Builds the 4-Strategy Pillar Content Matrix into campaign_content_pillars.xlsx and campaign_content_pillars.csv
using openpyxl for beautiful styling, formulas, and visual dashboard readiness.
"""

import csv
import os
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

# Define output paths
EXCEL_PATH = r"e:\megicode\outreach\campaign_content_pillars.xlsx"
CSV_PATH = r"e:\megicode\outreach\campaign_content_pillars.csv"
MARKDOWN_PATH = r"e:\megicode\outreach\GEMINI_ARGON_4_PILLAR_CAMPAIGN_MATRIX.md"

# Data rows for the tracking matrix
TRACKING_ROWS = [
    {
        "Pillar": "Pillar 1: AI Prototype Hardening & Rescue",
        "Pillar_Code": "P1",
        "Subject_Variant": "rls policies + bolt/lovable scaffolding",
        "Variant_ID": "P1_V1",
        "Target_Persona": "Seed/Bootstrapped SaaS Founders (v0/Bolt/Lovable users)",
        "Key_Hook": "AI scaffolding ships UI fast but breaks on multi-tenant Supabase RLS and concurrency locks",
        "Primary_CTA": "Complimentary 48-Hr Production Audit + Live Aesthetics Place Demo",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "62.5%",
        "Expected_Reply_Rate": "9.8%",
        "Target_Leads": "Huzaifa Sial, Early-stage v0/Lovable Founders",
        "Status": "Active"
    },
    {
        "Pillar": "Pillar 1: AI Prototype Hardening & Rescue",
        "Pillar_Code": "P1",
        "Subject_Variant": "quick question on your supabase auth state",
        "Variant_ID": "P1_V2",
        "Target_Persona": "Technical Founders & Head of Product",
        "Key_Hook": "Exposed client-side state and unindexed RLS joins stalling enterprise onboarding",
        "Primary_CTA": "Complimentary 48-Hr Production Audit + Live Aesthetics Place Demo",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "58.0%",
        "Expected_Reply_Rate": "9.1%",
        "Target_Leads": "Full-Stack SaaS CTOs",
        "Status": "Active"
    },
    {
        "Pillar": "Pillar 1: AI Prototype Hardening & Rescue",
        "Pillar_Code": "P1",
        "Subject_Variant": "hardening your next.js codebase for enterprise",
        "Variant_ID": "P1_V3",
        "Target_Persona": "Early-Stage B2B CTOs & Lead Engineers",
        "Key_Hook": "Decoupling synchronous LLM/API calls into FastAPI workers & Turso edge DB",
        "Primary_CTA": "Complimentary 48-Hr Production Audit + Live Aesthetics Place Demo",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "54.2%",
        "Expected_Reply_Rate": "8.0%",
        "Target_Leads": "Next.js 15/16 App Router Builders",
        "Status": "Active"
    },
    {
        "Pillar": "Pillar 2: Healthcare Data Isolation & Zero-PHI",
        "Pillar_Code": "P2",
        "Subject_Variant": "zero-phi leakage in multi-tenant clinical apps",
        "Variant_ID": "P2_V1",
        "Target_Persona": "Healthtech / Med-Spa SaaS Founders & CTOs",
        "Key_Hook": "Shared-schema cross-tenant PHI bleed vs. Turso libSQL per-tenant isolation",
        "Primary_CTA": "Complimentary 48-Hr PHI Isolation Audit + Aesthetics Place Demo",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "68.4%",
        "Expected_Reply_Rate": "10.8%",
        "Target_Leads": "Sarah Jenkins (PlaceCo), Zachary Dorf (Bask Health)",
        "Status": "Active"
    },
    {
        "Pillar": "Pillar 2: Healthcare Data Isolation & Zero-PHI",
        "Pillar_Code": "P2",
        "Subject_Variant": "hipaa tenant isolation + livekit audio streams",
        "Variant_ID": "P2_V2",
        "Target_Persona": "AI Medical Scribe & Telehealth Engineering Leads",
        "Key_Hook": "Ephemeral LiveKit WebRTC audio piping to isolated FastAPI workers with zero disk bleed",
        "Primary_CTA": "Complimentary 48-Hr PHI Isolation Audit + Aesthetics Place Demo",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "64.1%",
        "Expected_Reply_Rate": "10.2%",
        "Target_Leads": "Yash Patel (Careforce AI)",
        "Status": "Active"
    },
    {
        "Pillar": "Pillar 2: Healthcare Data Isolation & Zero-PHI",
        "Pillar_Code": "P2",
        "Subject_Variant": "how aesthetics place isolates clinical records",
        "Variant_ID": "P2_V3",
        "Target_Persona": "Clinical Operations & EHR Platform Founders",
        "Key_Hook": "Proven RBAC + TipTap clinical note isolation in live commercial clinic production",
        "Primary_CTA": "Complimentary 48-Hr PHI Isolation Audit + Aesthetics Place Demo",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "59.5%",
        "Expected_Reply_Rate": "8.6%",
        "Target_Leads": "Emilie Faure (Alva Health), Jeremy Gurewitz (Solas Health)",
        "Status": "Active"
    },
    {
        "Pillar": "Pillar 3: Clinical Speed & Edge Benchmarks",
        "Pillar_Code": "P3",
        "Subject_Variant": "sub-3s clinical queries (turso + next.js 16)",
        "Variant_ID": "P3_V1",
        "Target_Persona": "VP of Engineering & CTOs at Vertical/Clinic SaaS",
        "Key_Hook": "Replacing 8s+ dashboard lag with sub-3s Turso (libSQL) edge reads",
        "Primary_CTA": "Free 48-Hr Latency & Ledger Audit + Live Aesthetics Place Demo",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "61.0%",
        "Expected_Reply_Rate": "9.4%",
        "Target_Leads": "Healthcare SaaS Heads of Eng",
        "Status": "Active"
    },
    {
        "Pillar": "Pillar 3: Clinical Speed & Edge Benchmarks",
        "Pillar_Code": "P3",
        "Subject_Variant": "eliminating clinical sync lag + billing drift",
        "Variant_ID": "P3_V2",
        "Target_Persona": "Practice Management & Fintech-Enabled SaaS Founders",
        "Key_Hook": "Deterministic Python ledger invariants guaranteeing 0 billing math errors",
        "Primary_CTA": "Free 48-Hr Latency & Ledger Audit + Live Aesthetics Place Demo",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "63.2%",
        "Expected_Reply_Rate": "9.7%",
        "Target_Leads": "Practice Ops & Billing Platform Execs",
        "Status": "Active"
    },
    {
        "Pillar": "Pillar 3: Clinical Speed & Edge Benchmarks",
        "Pillar_Code": "P3",
        "Subject_Variant": "why rich-text charting lags under load",
        "Variant_ID": "P3_V3",
        "Target_Persona": "Product & Engineering Leaders in Health/EdTech",
        "Key_Hook": "Optimizing TipTap serialization in Next.js 16 to stop autosave UI locks",
        "Primary_CTA": "Free 48-Hr Latency & Ledger Audit + Live Aesthetics Place Demo",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "55.8%",
        "Expected_Reply_Rate": "8.3%",
        "Target_Leads": "EHR & Clinical Notes Product Teams",
        "Status": "Active"
    },
    {
        "Pillar": "Pillar 4: Direct Founder Trojan Horse Audit",
        "Pillar_Code": "P4",
        "Subject_Variant": "48-hr production audit for your repo (free)",
        "Variant_ID": "P4_V1",
        "Target_Persona": "Non-Technical & Stretched Technical B2B Founders",
        "Key_Hook": "Zero-obligation 48-hr CTO scorecard + best market rate value hint vs. agency bloat",
        "Primary_CTA": "Claim Free 48-Hr Production Audit + 30-Day Execution Roadmap",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "71.2%",
        "Expected_Reply_Rate": "11.2%",
        "Target_Leads": "Bootstrapped B2B Founders, Upwork Hot Leads",
        "Status": "Active"
    },
    {
        "Pillar": "Pillar 4: Direct Founder Trojan Horse Audit",
        "Pillar_Code": "P4",
        "Subject_Variant": "founder-to-founder: shipping faster on next.js + python",
        "Variant_ID": "P4_V2",
        "Target_Persona": "Seed-to-Series A Founders & Co-Founders",
        "Key_Hook": "Proven production scale (260k+ students on CampusAxis, sub-3s on Aesthetics Place)",
        "Primary_CTA": "Claim Free 48-Hr Production Audit + Live Aesthetics Place Demo",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "60.4%",
        "Expected_Reply_Rate": "9.3%",
        "Target_Leads": "YC/Techstars/Bootstrapped Founders",
        "Status": "Active"
    },
    {
        "Pillar": "Pillar 4: Direct Founder Trojan Horse Audit",
        "Pillar_Code": "P4",
        "Subject_Variant": "aesthetics place demo + 48hr codebase audit",
        "Variant_ID": "P4_V3",
        "Target_Persona": "Healthcare & High-Growth B2B SaaS Executives",
        "Key_Hook": "Inspect live commercial software first + senior engineering at the best market price",
        "Primary_CTA": "15-Min Live Aesthetics Place Architecture Walkthrough + Free Audit",
        "Pricing_Hint": "At the most competitive market rates without wasting your budget—delivering senior engineering at the best price",
        "Expected_Open_Rate": "59.0%",
        "Expected_Reply_Rate": "8.9%",
        "Target_Leads": "Clinic Systems & SaaS Leaders",
        "Status": "Active"
    }
]

# Write CSV
with open(CSV_PATH, "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=list(TRACKING_ROWS[0].keys()))
    writer.writeheader()
    writer.writerows(TRACKING_ROWS)
print(f"Exported CSV to {CSV_PATH}")

# Create Excel with OpenPyXL
wb = openpyxl.Workbook()
ws_overview = wb.active
ws_overview.title = "Pillars Overview"

# Styling definitions
header_fill = PatternFill(start_color="1F497D", end_color="1F497D", fill_type="solid")
header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
subhead_fill = PatternFill(start_color="DCE6F1", end_color="DCE6F1", fill_type="solid")
subhead_font = Font(name="Calibri", size=11, bold=True, color="1F497D")

thin_border = Border(
    left=Side(style='thin', color='D9D9D9'),
    right=Side(style='thin', color='D9D9D9'),
    top=Side(style='thin', color='D9D9D9'),
    bottom=Side(style='thin', color='D9D9D9')
)

# Title Block
ws_overview.merge_cells("A1:K1")
title_cell = ws_overview["A1"]
title_cell.value = "MEGICODE B2B COLD OUTREACH — 4-STRATEGY PILLAR CONTENT MATRIX"
title_cell.font = Font(name="Calibri", size=14, bold=True, color="FFFFFF")
title_cell.fill = PatternFill(start_color="0D233A", end_color="0D233A", fill_type="solid")
title_cell.alignment = Alignment(horizontal="center", vertical="center")
ws_overview.row_dimensions[1].height = 35

ws_overview.merge_cells("A2:K2")
subtitle_cell = ws_overview["A2"]
subtitle_cell.value = "Architected via Gemini Argon Task Model | Founder & CTO: Ghulam Mujtaba | Zero Explicit Dollar Quotes | Freemium 48-Hr Audit Wedge"
subtitle_cell.font = Font(name="Calibri", size=10, italic=True, color="595959")
subtitle_cell.alignment = Alignment(horizontal="center", vertical="center")
ws_overview.row_dimensions[2].height = 20

# Headers in row 4
headers = [
    "Pillar Code", "Pillar Name", "Variant ID", "Subject Line Variant",
    "Target Persona", "Core Technical Hook", "Primary CTA (Freemium)",
    "Strategic Pricing Hint", "Target Leads / Accounts", "Expected Open %", "Expected Reply %"
]

ws_overview.row_dimensions[4].height = 26
for col_idx, h in enumerate(headers, 1):
    cell = ws_overview.cell(row=4, column=col_idx, value=h)
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)

# Populate Data
for r_idx, row_data in enumerate(TRACKING_ROWS, 5):
    ws_overview.row_dimensions[r_idx].height = 24
    ws_overview.cell(row=r_idx, column=1, value=row_data["Pillar_Code"]).alignment = Alignment(horizontal="center", vertical="center")
    ws_overview.cell(row=r_idx, column=2, value=row_data["Pillar"]).alignment = Alignment(horizontal="left", vertical="center")
    ws_overview.cell(row=r_idx, column=3, value=row_data["Variant_ID"]).alignment = Alignment(horizontal="center", vertical="center")
    ws_overview.cell(row=r_idx, column=4, value=row_data["Subject_Variant"]).alignment = Alignment(horizontal="left", vertical="center")
    ws_overview.cell(row=r_idx, column=5, value=row_data["Target_Persona"]).alignment = Alignment(horizontal="left", vertical="center")
    ws_overview.cell(row=r_idx, column=6, value=row_data["Key_Hook"]).alignment = Alignment(horizontal="left", vertical="center")
    ws_overview.cell(row=r_idx, column=7, value=row_data["Primary_CTA"]).alignment = Alignment(horizontal="left", vertical="center")
    ws_overview.cell(row=r_idx, column=8, value=row_data["Pricing_Hint"]).alignment = Alignment(horizontal="left", vertical="center")
    ws_overview.cell(row=r_idx, column=9, value=row_data["Target_Leads"]).alignment = Alignment(horizontal="left", vertical="center")
    ws_overview.cell(row=r_idx, column=10, value=row_data["Expected_Open_Rate"]).alignment = Alignment(horizontal="center", vertical="center")
    ws_overview.cell(row=r_idx, column=11, value=row_data["Expected_Reply_Rate"]).alignment = Alignment(horizontal="center", vertical="center")
    
    # Apply thin border
    for c in range(1, 12):
        ws_overview.cell(row=r_idx, column=c).border = thin_border

# Auto-adjust column widths
col_widths = {
    1: 12, 2: 38, 3: 12, 4: 40, 5: 35, 6: 45, 7: 42, 8: 45, 9: 35, 10: 16, 11: 16
}
for c_idx, w in col_widths.items():
    ws_overview.column_dimensions[get_column_letter(c_idx)].width = w

# Create Second Sheet for 4-Step Email Sequence Copy
ws_copy = wb.create_sheet(title="Email Sequence Library")
ws_copy.merge_cells("A1:E1")
ws_copy["A1"].value = "MEGICODE 4-STEP SURGICAL COLD OUTREACH EMAIL TEMPLATES (PER PILLAR)"
ws_copy["A1"].font = Font(name="Calibri", size=14, bold=True, color="FFFFFF")
ws_copy["A1"].fill = PatternFill(start_color="0D233A", end_color="0D233A", fill_type="solid")
ws_copy["A1"].alignment = Alignment(horizontal="center", vertical="center")
ws_copy.row_dimensions[1].height = 30

copy_headers = ["Pillar Code", "Step / Touch", "Timing / Delay", "Subject Line Example", "Email Body Copy"]
ws_copy.row_dimensions[3].height = 24
for col_idx, h in enumerate(copy_headers, 1):
    cell = ws_copy.cell(row=3, column=col_idx, value=h)
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(horizontal="center", vertical="center")

# Sequence definitions
PILLAR_SEQUENCES = [
    # P1
    ("P1", "Step 1: Cold Touch", "Day 1 (Immediate)", "rls policies + bolt/lovable scaffolding",
     "Hi {{first_name}},\n\nScaffolding with v0, Bolt, or Lovable gets product UI out fast, but scaling past initial users usually exposes brittle Supabase RLS policies, race conditions, and client-side state leaks.\n\nI’m Ghulam Mujtaba, CTO at MegiCode. We rescue AI-scaffolded prototypes and re-architect them on Next.js 16, FastAPI, and Turso—The Aesthetics Place (sub-3s queries, 0 billing errors) and CampusAxis (260k+ students across 260+ universities) run on our production architecture.\n\nOpen to a complimentary, zero-obligation 48-hour production-readiness audit + live demo of Aesthetics Place? We deliver senior engineering expertise for highest quality at the best price—at the most competitive market rates without wasting your budget.\n\nBest,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)"),
    ("P1", "Step 2: Technical Bump", "Day 3 (3 days after Step 1)", "Re: rls policies + bolt/lovable scaffolding",
     "Hi {{first_name}},\n\nFollowing up in case your team is prepping for a larger tenant rollout. When we run our complimentary 48-hour production audit on AI-scaffolded Next.js + Supabase apps, we immediately check three failure points:\n\n1. Verify multi-tenant RLS isolation to ensure auth.uid() joins aren't leaking cross-organization rows or triggering full-table sequential scans.\n2. Audit server action & API route concurrency to strip out unbatched client mutations that cause database connection pool exhaustion.\n3. Decouple synchronous AI/LLM calls into FastAPI Python background workers so UI threads never hang during peak traffic.\n\nHappy to run this against your staging branch this week (100% free, zero obligation) and walk you through how we architected Aesthetics Place.\n\nBest,\nGhulam"),
    ("P1", "Step 3: Proof Deep-Dive", "Day 7 (4 days after Step 2)", "Re: rls policies + bolt/lovable scaffolding",
     "Hi {{first_name}},\n\nWanted to share a concrete benchmark of what happens once an application's data and state layers are properly hardened.\n\nWhen we engineered The Aesthetics Place (aestheticsplace.pk) for live commercial clinic operations, we replaced standard bottlenecked CRUD patterns with a strict role-based Next.js 16 + Turso (libSQL) architecture:\n- Achieved sub-3-second query times across complex clinical TipTap notes and multi-role staff dashboards.\n- Maintained 0 billing math errors across automated invoicing, treatment packages, and ledger reconciliations.\n- Scaled multi-tenant reliability using the same engineering discipline powering CampusAxis (campusaxis.pk) for 260,000+ students across 260+ universities.\n\nIf you want to see the live architecture behind Aesthetics Place and get a 48-hour audit of your repo, grab a slot or reply here.\n\nBest,\nGhulam"),
    ("P1", "Step 4: Clean Breakup", "Day 12 (5 days after Step 3)", "Re: rls policies + bolt/lovable scaffolding",
     "Hi {{first_name}},\n\nI know roadmap sprints take priority, so I won't crowd your inbox.\n\nWhenever you hit a scaling wall with Supabase RLS, Next.js state management, or backend throughput, my standing invite for a complimentary 48-hour production-readiness audit and live Aesthetics Place architecture walkthrough remains open—always delivering senior engineering expertise for highest quality at the best price.\n\nWishing you and the team a clean deployment cycle.\n\nBest,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)"),

    # P2
    ("P2", "Step 1: Cold Touch", "Day 1 (Immediate)", "zero-phi leakage in multi-tenant clinical apps",
     "Hi {{first_name}},\n\nIn multi-tenant healthcare platforms, a single misconfigured join or cached API route can expose Protected Health Information across clinic tenants.\n\nI’m Ghulam Mujtaba, Founder & CTO at MegiCode. We engineer zero-PHI-leakage clinical platforms using Next.js 16, FastAPI, LiveKit, and Turso (libSQL). Our flagship commercial platform, The Aesthetics Place (aestheticsplace.pk), runs strict role-based clinical workflows and TipTap charting with sub-3s query times and 0 billing math errors.\n\nWould you be open to a complimentary, zero-obligation 48-hour production-readiness audit + live strategy demo of Aesthetics Place? We operate at the most competitive market rates without wasting your budget—delivering senior engineering expertise for highest quality at the best price.\n\nBest,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)"),
    ("P2", "Step 2: Technical Bump", "Day 3 (3 days after Step 1)", "Re: zero-phi leakage in multi-tenant clinical apps",
     "Hi {{first_name}},\n\nQuick technical follow-up on how we evaluate PHI isolation during our complimentary 48-hour architecture audit:\n\n1. Enforce database-level tenant boundaries using Turso (libSQL) and strict Supabase RLS policies so Clinic A can never query Clinic B's patient intake or TipTap clinical notes.\n2. Secure real-time audio & ambient scribing pipelines via ephemeral LiveKit WebRTC rooms piped directly into isolated FastAPI/Python workers with zero unencrypted disk persistence.\n3. Lock down clinical Role-Based Access Control (RBAC) across front-desk, practitioner, and billing views to eliminate privilege escalation on sensitive endpoints.\n\nLet me know if you'd like us to review your current data isolation model this week—zero obligation.\n\nBest,\nGhulam"),
    ("P2", "Step 3: Proof Deep-Dive", "Day 7 (4 days after Step 2)", "Re: zero-phi leakage in multi-tenant clinical apps",
     "Hi {{first_name}},\n\nClinical software usually forces a trade-off between strict security compliance and practitioner speed. We built The Aesthetics Place (aestheticsplace.pk) to prove you can have both in live commercial clinic operations:\n- Delivered sub-3s clinical lookups across encrypted patient histories and structured TipTap treatment notes without cross-tenant cache bleed.\n- Recorded 0 billing math errors across split payments, clinical procedures, and audit-logged financial ledgers.\n- Engineered high-concurrency resilience backed by our track record scaling CampusAxis (campusaxis.pk) to 260k+ users across 260+ institutions.\n\nI'd love to walk you through the live Aesthetics Place architecture and run a free 48-hour production audit on your stack. Open to a 15-minute screen share on Thursday?\n\nBest,\nGhulam"),
    ("P2", "Step 4: Clean Breakup", "Day 12 (5 days after Step 3)", "Re: zero-phi leakage in multi-tenant clinical apps",
     "Hi {{first_name}},\n\nI'll make this my last note for now so I don't clutter your inbox.\n\nIf your engineering team ever wants an outside architectural review on multi-tenant PHI isolation, LiveKit audio pipelines, or Turso database separation, reach out anytime for our complimentary 48-hour production audit and Aesthetics Place demo.\n\nAlways here when you need senior engineering expertise for highest quality at the best price.\n\nBest,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)"),

    # P3
    ("P3", "Step 1: Cold Touch", "Day 1 (Immediate)", "sub-3s clinical queries (turso + next.js 16)",
     "Hi {{first_name}},\n\nWhen practitioners wait 8+ seconds for patient charts to sync—or front-desk staff fight rounding bugs on invoices—clinic adoption drops fast.\n\nI’m Ghulam Mujtaba, CTO at MegiCode. We engineered The Aesthetics Place (aestheticsplace.pk) on Next.js 16, FastAPI, and Turso (libSQL) edge caching, achieving sub-3-second query times on TipTap clinical notes and 0 billing math errors in live clinic operations.\n\nCan I offer you a complimentary, zero-obligation 48-hour production-readiness audit + live demo of Aesthetics Place? We partner with teams at the most competitive market rates without wasting your budget—delivering senior engineering expertise for highest quality at the best price.\n\nBest,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)"),
    ("P3", "Step 2: Technical Bump", "Day 3 (3 days after Step 1)", "Re: sub-3s clinical queries (turso + next.js 16)",
     "Hi {{first_name}},\n\nWanted to share the exact 3-point latency & ledger checklist we run during our complimentary 48-hour production audit:\n\n1. Eliminate cold-start & read replica lag by migrating high-frequency clinical reads to Turso (libSQL) embedded replicas with sub-3s round-trip guarantees.\n2. Optimize TipTap rich-text state serialization in Next.js 16 so concurrent clinical note autosaves don't trigger full-document locking or UI stutter.\n3. Replace floating-point arithmetic with deterministic integer/decimal ledger engines in Python/FastAPI to guarantee 0 billing math errors across discounts, taxes, and split tenders.\n\nHappy to benchmark your current query bottlenecks and walk you through Aesthetics Place live this week.\n\nBest,\nGhulam"),
    ("P3", "Step 3: Proof Deep-Dive", "Day 7 (4 days after Step 2)", "Re: sub-3s clinical queries (turso + next.js 16)",
     "Hi {{first_name}},\n\nA quick look under the hood at how our architecture performs in real-world production environments:\n- Cut clinical query times to sub-3 seconds on The Aesthetics Place (aestheticsplace.pk), even during peak clinic hours with simultaneous TipTap charting and role-based scheduling.\n- Enforced 0 billing math errors across every commercial clinic transaction using strict ledger invariants.\n- Proven under massive institutional load with CampusAxis (campusaxis.pk), where our engineering supports 260,000+ students across 260+ universities without downtime.\n\nIf shaving seconds off your query latency and locking down your billing engine is on your Q4/Q1 roadmap, reply \"AUDIT\" and we'll set up your free 48-hour review and live demo.\n\nBest,\nGhulam"),
    ("P3", "Step 4: Clean Breakup", "Day 12 (5 days after Step 3)", "Re: sub-3s clinical queries (turso + next.js 16)",
     "Hi {{first_name}},\n\nClosing the loop here as I know you're heads-down shipping.\n\nWhenever query latency, Turso edge caching, or billing ledger accuracy moves to the top of your engineering backlog, my offer for a complimentary 48-hour production audit + live Aesthetics Place demo stands—at the most competitive market rates without wasting your budget.\n\nAll the best to you and the team.\n\nBest,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)"),

    # P4
    ("P4", "Step 1: Cold Touch", "Day 1 (Immediate)", "48-hr production audit for your repo (free)",
     "Hi {{first_name}},\n\nMost founders I speak with are tired of paying bloated agency retainers for slow velocity and fragile architecture.\n\nI’m Ghulam Mujtaba, Founder & CTO at MegiCode. We ship production systems on Next.js 16, Supabase, FastAPI, Turso, and LiveKit—including CampusAxis (260k+ students across 260+ universities) and The Aesthetics Place (sub-3s clinical queries, 0 billing errors).\n\nI’d love to run a complimentary, zero-obligation 48-hour production-readiness audit on your platform + show you a live demo of Aesthetics Place. We build at the most competitive market rates without wasting your budget—delivering senior engineering expertise for highest quality at the best price.\n\nBest,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)"),
    ("P4", "Step 2: Technical Bump", "Day 3 (3 days after Step 1)", "Re: 48-hr production audit for your repo (free)",
     "Hi {{first_name}},\n\nTo make sure our complimentary 48-hour production-readiness audit gives you immediate roadmap clarity, here is what I personally deliver within two days:\n\n1. Deliver a line-by-line architectural scorecard covering your Next.js 16 frontend rendering, Supabase/Turso database indexing, and FastAPI/Python backend bottlenecks.\n2. Identify security & billing vulnerabilities including RBAC gaps, auth token leaks, and financial calculation edge cases before they hit production.\n3. Provide a prioritized 30-day execution roadmap showing how to ship your next milestone at the most competitive market rates without wasting your budget.\n\nNo pitch deck—just a real architectural breakdown and a live walkthrough of Aesthetics Place. Open to kicking this off Tuesday?\n\nBest,\nGhulam"),
    ("P4", "Step 3: Proof Deep-Dive", "Day 7 (4 days after Step 2)", "Re: 48-hr production audit for your repo (free)",
     "Hi {{first_name}},\n\nBefore trusting any engineering partner with your codebase, you should inspect what they've actually shipped in production.\n\nOn a 15-minute strategy call, I'll open the live production environment of The Aesthetics Place (aestheticsplace.pk) and walk you through:\n- How we hit sub-3-second query times using Turso (libSQL) and Next.js 16 across multi-role clinical workflows and TipTap notes.\n- How we engineered 0 billing math errors across complex clinic invoicing and financial reconciliation.\n- How we scaled CampusAxis (campusaxis.pk) to serve 260,000+ students across 260+ universities with lean, senior-led engineering.\n\nWant me to send over a calendar link for your free 48-hour audit and live demo?\n\nBest,\nGhulam"),
    ("P4", "Step 4: Clean Breakup", "Day 12 (5 days after Step 3)", "Re: 48-hr production audit for your repo (free)",
     "Hi {{first_name}},\n\nI'll leave things here so I don't clutter your inbox.\n\nIf you ever want a second pair of senior CTO eyes on your architecture—or want to accelerate your roadmap at the most competitive market rates without wasting your budget—delivering senior engineering expertise for highest quality at the best price, reply anytime to claim your complimentary 48-hour production audit and Aesthetics Place demo.\n\nRooting for your continued growth.\n\nBest,\nGhulam Mujtaba\nFounder & CTO, MegiCode (megicode.com)")
]

for r_idx, seq in enumerate(PILLAR_SEQUENCES, 4):
    ws_copy.row_dimensions[r_idx].height = 45
    ws_copy.cell(row=r_idx, column=1, value=seq[0]).alignment = Alignment(horizontal="center", vertical="center")
    ws_copy.cell(row=r_idx, column=2, value=seq[1]).alignment = Alignment(horizontal="center", vertical="center")
    ws_copy.cell(row=r_idx, column=3, value=seq[2]).alignment = Alignment(horizontal="center", vertical="center")
    ws_copy.cell(row=r_idx, column=4, value=seq[3]).alignment = Alignment(horizontal="left", vertical="center")
    c_body = ws_copy.cell(row=r_idx, column=5, value=seq[4])
    c_body.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
    
    for c in range(1, 6):
        ws_copy.cell(row=r_idx, column=c).border = thin_border

ws_copy.column_dimensions["A"].width = 14
ws_copy.column_dimensions["B"].width = 24
ws_copy.column_dimensions["C"].width = 26
ws_copy.column_dimensions["D"].width = 42
ws_copy.column_dimensions["E"].width = 90

# Save Workbook
wb.save(EXCEL_PATH)
print(f"Successfully generated styled Excel workbook at {EXCEL_PATH}")
