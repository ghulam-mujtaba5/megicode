"""
Strips all explicit pricing quotes ($30-$40/hr, $1,500-$3,000, Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation)) from all pitch templates
and replaces with the strategic hint:
"at the most competitive market rates without wasting your budget—delivering senior full-stack AI engineering expertise for highest quality at the best price."
"""
from pathlib import Path

targets_dir = Path(r"e:\megicode\outreach\targets\healthcare")

old_pricing_texts = [
    "agile fixed-sprint milestones ($1,500-$3,000) or flexible boutique rates ($30-$40/hr)—delivering senior full-stack AI engineering at a fraction of typical US agency overhead ($150+/hr)",
    "agile fixed-sprint milestones ($1,500-$3,000) or flexible boutique rates ($30-$40/hr)",
    "(Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation))",
    "(Complimentary 48-Hour Production-Readiness Audit)",
    "Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation)",
    "Complimentary 48-Hour Production-Readiness Audit"
]

new_pricing_text = "the most competitive market rates without wasting your budget—delivering senior full-stack engineering expertise for the highest quality at the best price"

for p in targets_dir.glob("*/pitch.md"):
    content = p.read_text(encoding="utf-8")
    for old_t in old_pricing_texts:
        if old_t in content:
            if "agile fixed-sprint" in old_t:
                content = content.replace(old_t, new_pricing_text)
            elif "250" in old_t:
                content = content.replace(old_t, "Free / Zero Obligation")
    
    # Also ensure the hint is clean
    content = content.replace(
        "delivering senior full-stack AI engineering at a fraction of typical US agency overhead ($150+/hr).",
        "delivering senior engineering expertise for highest quality at the best market-competitive price."
    )
    p.write_text(content, encoding="utf-8")
    print(f"Updated pitch: {p.parent.name}")

print("Completed pricing removal.")
