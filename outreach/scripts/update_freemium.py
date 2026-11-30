"""
Updates all target pitches to reflect the high-converting Freemium Offer:
- Complimentary 48-Hour Production-Readiness Audit & Strategy Session ($0 / 100% Free / Zero Obligation)
- Live Architecture & Strategy Demo of Aesthetics Place (https://aestheticsplace.pk)
- Transparent, highly competitive execution pricing hint ($30-$40/hr or $1,500-$3,000 sprint milestones)
"""
from pathlib import Path

targets_dir = Path(r"e:\megicode\outreach\targets\healthcare")

free_offer_block = """Complimentary 48-Hour Production-Readiness Audit & Strategy Session (100% Free / Zero Obligation):
• Free Keep / Fix / Rebuild Blueprint: We preserve your existing UI and user workflows while evaluating the underlying database, RLS policies, and API layer.
• Security & Permissions Review: Full line-by-line verification of schema, tenant isolation, and role-based permissions.
• Secret Bleed & Server Action Review: Ensuring zero client-side service role key exposure.
• Live Strategy & Project Demo: A brief walkthrough of our live clinical platform (Aesthetics Place at https://aestheticsplace.pk) demonstrating multi-tenant clinical RBAC and sub-3s query routing.
• Transparent, Cost-Effective Execution Hint: If you later decide you want our team to implement the production hardening, we work on agile fixed-sprint milestones ($1,500-$3,000) or flexible boutique rates ($30-$40/hr)—delivering senior full-stack AI engineering at a fraction of typical US agency overhead ($150+/hr)."""

for p in targets_dir.glob("*/pitch.md"):
    lines = p.read_text(encoding="utf-8").splitlines()
    start_idx = None
    end_idx = None
    for idx, l in enumerate(lines):
        if "Audit (Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation))" in l or "Audit (Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation)" in l:
            start_idx = idx
        if start_idx is not None and idx > start_idx:
            if l.startswith("Would you be open") or l.startswith("If you would like") or l.startswith("Best regards"):
                end_idx = idx
                break
    if start_idx is not None and end_idx is not None:
        new_lines = lines[:start_idx] + [free_offer_block, ""] + lines[end_idx:]
        new_content = "\n".join(new_lines)
        new_content = new_content.replace("Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation) Production-Readiness Audit", "Complimentary Production-Readiness Audit & Strategy Session ($0 / Free)")
        new_content = new_content.replace("Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation)", "Free / Zero Obligation")
        p.write_text(new_content, encoding="utf-8")
        print(f"Successfully updated {p.parent.name} (replaced lines {start_idx}-{end_idx})")
    else:
        print(f"Could not find indices in {p.parent.name}: start={start_idx}, end={end_idx}")

print("Completed Freemium update.")
