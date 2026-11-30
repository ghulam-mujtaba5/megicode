# Multi-Touch Cadence: Day 3 Gentle Bump Template

**File:** `followup_day3_gentle_bump.md`  
**Sequence Step:** Touch 2 (Day 3 after initial send)  
**Subject Line:** `Re: {{original_subject_line}}`

```markdown
Hi {{first_name}},

Wanted to follow up on my note regarding {{company_name}}'s database architecture.

I put together a quick 3-point checklist on isolating multi-tenant data in PostgreSQL that founders typically review before onboarding real pilot users:

1. Enforcing organization-scoped RLS policies at the table level rather than relying on front-end query filters.
2. Protecting storage buckets by replacing static public URLs with 15-minute cryptographically signed tokens.
3. Validating Next.js Server Actions with server-side session checks to prevent unauthenticated data mutations.

Happy to send over the PDF checklist or compare notes if you're currently reviewing {{company_name}}'s permissions model.

Best regards,

Ghulam Mujtaba
Founder & CTO | MegiCode
https://megicode.com | ghulam@megicode.tech
```
