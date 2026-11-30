import json
import csv

with open('e:/megicode/outreach/pipelines/verified_saas_candidates.json', 'r', encoding='utf-8') as f:
    candidates = json.load(f)

# Pick top 35 verified leads
top_35 = candidates[:35]

fieldnames = [
    "Lead_ID", "Email", "First_Name", "Last_Name", "Full_Name",
    "Company_Name", "Website", "Title", "LinkedIn_URL", "Audit_Score",
    "Key_Vulnerability", "Offer_Tier",
    "Touch_1_Subject", "Touch_1_Body",
    "Touch_2_Subject", "Touch_2_Body",
    "Touch_3_Subject", "Touch_3_Body",
    "Touch_4_Subject", "Touch_4_Body"
]

rows = []
for i, c in enumerate(top_35, start=71):
    lead_id = f"MEGI-LEAD-2026-{i:03d}"
    first = c['name'].split()[0]
    last = " ".join(c['name'].split()[1:]) if len(c['name'].split()) > 1 else ""
    full = c['name']
    company = c['company']
    website = c['website']
    title = c['role']
    email = c['email']
    vuln = c['vuln']
    linkedin = f"https://www.linkedin.com/company/{c['domain'].split('.')[0]}"
    
    t1_subj = f"sub-3s query performance & edge architecture for {company}"
    t1_body = f"""Hi {first},

In fast-scaling platforms like {company}, database query concurrency, edge middleware routing, and backend worker state can quickly introduce latency bottlenecks as usage surges.

I'm Ghulam Mujtaba, Founder & CTO at MegiCode. We engineer high-throughput web applications and resilient distributed backends using Next.js 16, FastAPI, LiveKit, and Turso (libSQL). Our flagship commercial platform, The Aesthetics Place (aestheticsplace.pk), delivers sub-3s query times across complex clinical workflows with 0 billing math errors, backed by our experience scaling CampusAxis (campusaxis.pk) to 260k+ users across 260+ institutions.

Would you be open to a complimentary, zero-obligation 48-hour production-readiness audit of your stack? We operate at the most competitive market rates without wasting your budget—delivering senior engineering expertise for highest quality at the best price.

Best,
Ghulam Mujtaba
Founder & CTO, MegiCode (megicode.tech)"""

    t2_subj = f"3-point architecture checklist: latency & database throughput"
    t2_body = f"""Hi {first},

Quick follow-up on how we approach production readiness during our complimentary 48-hour architecture audit:

1. Benchmark query paths & connection pools to eliminate N+1 bottlenecks and unindexed scans on high-traffic endpoints.
2. Verify edge caching & API route state handling to ensure instant response times without stale cache bleeding across tenants.
3. Stress-test background queue workers and webhook handlers against retry storms and transient failure cascades.

Happy to run through our checklist on your current repository this week—zero obligation.

Best,
Ghulam"""

    t3_subj = f"engineering case study: aesthetics place & campusaxis metrics"
    t3_body = f"""Hi {first},

Engineering teams often struggle balancing rapid feature releases with rigorous production stability. We built The Aesthetics Place (aestheticsplace.pk) and CampusAxis (campusaxis.pk) to prove high velocity and ironclad stability coexist:

- Sub-3s query execution times across complex relation-heavy data models without cross-session bleed.
- 0 billing math errors across complex ledgers and split financial records.
- 260k+ users handled cleanly on CampusAxis across 260+ university networks.

I'd welcome the chance to share these architecture blueprints and conduct a free 48-hour production audit on {company}'s stack. Would you be open to a brief 15-minute chat on Thursday?

Best,
Ghulam"""

    t4_subj = f"standing invite: production architecture audit for {company}"
    t4_body = f"""Hi {first},

I'll keep this as my final note so I don't clutter your inbox.

If {company}'s engineering team ever needs an outside architectural audit on database throughput, Next.js 16 edge routing, or distributed worker resilience, reach out anytime for our complimentary 48-hour production audit.

Always here when you need senior engineering expertise for highest quality at the best price.

Best,
Ghulam Mujtaba
Founder & CTO, MegiCode (megicode.tech)"""

    rows.append({
        "Lead_ID": lead_id,
        "Email": email,
        "First_Name": first,
        "Last_Name": last,
        "Full_Name": full,
        "Company_Name": company,
        "Website": website,
        "Title": title,
        "LinkedIn_URL": linkedin,
        "Audit_Score": 75,
        "Key_Vulnerability": vuln,
        "Offer_Tier": "Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation)",
        "Touch_1_Subject": t1_subj,
        "Touch_1_Body": t1_body,
        "Touch_2_Subject": t2_subj,
        "Touch_2_Body": t2_body,
        "Touch_3_Subject": t3_subj,
        "Touch_3_Body": t3_body,
        "Touch_4_Subject": t4_subj,
        "Touch_4_Body": t4_body
    })

csv_path = 'e:/megicode/outreach/pipelines/campaign_batch3_tomorrow_35.csv'
with open(csv_path, 'w', encoding='utf-8', newline='') as f:
    writer = csv.DictWriter(f, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerows(rows)

print(f"Successfully generated {len(rows)} verified leads into {csv_path}")
