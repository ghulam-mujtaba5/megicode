# Outreach & Follow-Up Cadence: Legion Health

**Target Company:** Legion Health, Inc.  
**Primary Decision Maker:** Yash Patel, Co-Founder & CEO (`yash@legion.health`)  
**Technical Decision Maker:** Cameron Hecht, Co-Founder & CTO (`cameron@legion.health`)  
**Target Domain:** https://legion.health/  
**Vertical:** Healthcare / Telepsychiatry B2B SaaS (YC S21)  
**Audit Health Score:** 73/100  
**Commercial Wedge:** 48-Hour Complimentary Production-Readiness Audit & Strategy Session ($0 / Free)

---

## Touch 1 (Day 0): Initial Outreach Pitch

**Subject Line:** Legion Health technical audit: Preparing your Next.js + Supabase backend for clinic network scaling  
**Recipient:** yash@legion.health  
**CC:** cameron@legion.health  
**Sender:** Ghulam Mujtaba (ghulam@megicode.tech) via megicode.tech

```markdown
Hi Yash,

I’ve been following Legion Health’s progress since YC S21—enabling primary care practices and digital health platforms to integrate board-certified telepsychiatrists into their workflows in under 72 hours solves an acute clinical access bottleneck.

I’m the Founder & CTO of MegiCode. We specialize in auditing, securing, and scaling high-reliability Next.js App Router and Supabase (PostgreSQL, Row Level Security, Edge Functions) architectures for clinical SaaS platforms. We recently engineered the complete clinical operations and electronic medical records platform for Aesthetics Place (a doctor-led clinical system at https://aestheticsplace.pk), so strict healthcare role hierarchies, multi-tenant isolation, and audit-ready data pipelines are our day-to-day discipline.

In conducting a non-intrusive architectural review of Legion Health's public infrastructure (app.legionhealth.com on Vercel and api.legion.health on Supabase), three technical areas stood out as you scale provider onboarding across enterprise health systems:

1. Supabase PostgREST Multi-Clinic Isolation: The direct CNAME on api.legion.health exposes PostgREST endpoints publicly. Ensuring PostgreSQL Row Level Security (RLS) policies strictly enforce JWT clinic claims (auth.jwt() -> app_metadata) rather than client-supplied query filters guarantees that Partner Clinic A can never query psychiatric encounters belonging to Partner Clinic B.
2. Psychiatric Intake Caching Hygiene: Ensuring transient PHQ-9/GAD-7 intake state and psychiatric briefs cached in Redis are encrypted with AES-256-GCM envelope encryption and strict TTL eviction to meet HIPAA § 164.312 specifications.
3. Healthie EHR Webhook Queue Resilience: Verifying HMAC SHA-256 signatures and idempotent deduplication tables on incoming EHR encounter syncs to prevent scheduling desynchronization.

Complimentary 48-Hour Production-Readiness Audit & Strategy Session (100% Free / Zero Obligation):
• Free Keep / Fix / Rebuild Blueprint: We preserve your existing UI and user workflows while evaluating the underlying database, RLS policies, and API layer.
• Security & Permissions Review: Full line-by-line verification of schema, tenant isolation, and role-based permissions.
• Secret Bleed & Server Action Review: Ensuring zero client-side service role key exposure.
• Live Strategy & Project Demo: A brief walkthrough of our live clinical platform (Aesthetics Place at https://aestheticsplace.pk) demonstrating multi-tenant clinical RBAC and sub-3s query routing.
• Transparent, Cost-Effective Execution Hint: If you later decide you want our team to implement the production hardening, we work on the most competitive market rates without wasting your budget—delivering senior full-stack engineering expertise for the highest quality at the best price.

Best regards,

Ghulam Mujtaba
Founder & CTO | MegiCode
https://megicode.com | ghulam@megicode.tech
```

---

## Touch 2 (Day 3): Gentle Technical Bump

**Subject Line:** Re: Legion Health technical audit: Preparing your Next.js + Supabase backend for clinic network scaling  
**Sequence Step:** Touch 2 (Day 3 after initial send)  
**Recipient:** yash@legion.health

```markdown
Hi Yash,

Wanted to follow up on my note regarding Legion Health's Next.js + Supabase architecture and multi-clinic data isolation.

I put together a quick 3-point technical checklist on isolating multi-tenant clinical data in PostgreSQL that digital health founders typically review before onboarding major provider groups:

1. Enforcing multi-tenant RLS policies at the table level bound directly to verified JWT app metadata rather than relying on front-end query filters.
2. Protecting storage buckets by replacing static file URLs with 15-minute cryptographically signed URLs for all psychiatric evaluation records and clinical charts.
3. Validating Next.js Server Actions with server-side session checks (supabase.auth.getUser()) to prevent unauthenticated data mutations.

Happy to send over the PDF checklist or compare notes if you and Cameron are currently reviewing Legion Health's permissions model.

Best regards,

Ghulam Mujtaba
Founder & CTO | MegiCode
https://megicode.com | ghulam@megicode.tech
```

---

## Touch 3 (Day 7): Case Study Deep-Dive

**Subject Line:** Re: Legion Health technical audit: Preparing your Next.js + Supabase backend for clinic network scaling  
**Sequence Step:** Touch 3 (Day 7 after initial send)  
**Recipient:** yash@legion.health

```markdown
Hi Yash,

Sharing a quick reference from our recent engineering build of the Aesthetics Place clinical platform (https://aestheticsplace.pk).

When Dr. Qandeel Sardar brought us on, their clinic operated manually with fragmented WhatsApp booking threads and paper charts. We architected a dual-purpose Next.js App Router system with strict Role-Based Access Control (RBAC):
• Treating physicians have private clinical dashboards with rich-text procedure notes and patient histories.
• Clinic administrators and receptionists handle appointment rosters and billing queues, with zero programmatic access to doctor diagnosis records or clinical photos.
• Edge data infrastructure powered by Turso libSQL and MongoDB Atlas reduced patient record lookup from several minutes to under 3 seconds (<3s), while completely eliminating billing calculation errors (0 billing calculation errors).
• Private storage architecture protected all patient procedure photography behind 15-minute cryptographically signed URL tokens.

If you're currently structuring multi-provider role boundaries, Healthie EHR webhook workers, or database security for Legion Health, I’m happy to share the exact architectural patterns we implemented.

Would you have 15 minutes for a brief chat this week (https://calendly.com/megicode/30min)?

Best regards,

Ghulam Mujtaba
Founder & CTO | MegiCode
https://megicode.com | ghulam@megicode.tech
```

---

## Touch 4 (Day 12): Clean Breakup

**Subject Line:** Re: Legion Health technical audit: Preparing your Next.js + Supabase backend for clinic network scaling  
**Sequence Step:** Touch 4 (Day 12 after initial send)  
**Recipient:** yash@legion.health

```markdown
Hi Yash,

Looks like you may already have technical audit and architecture optimization support in place for Legion Health.

I’ll step back for now and won't follow up again on this thread. Feel free to keep my details handy whenever you’re preparing to scale your Next.js App Router frontend, conduct security due diligence for enterprise hospital contracts, or harden your Supabase PostgreSQL cluster.

Wishing you and the Legion Health team continued success expanding the telepsychiatry network.

Best regards,

Ghulam Mujtaba
Founder & CTO | MegiCode
https://megicode.com | ghulam@megicode.tech
```
