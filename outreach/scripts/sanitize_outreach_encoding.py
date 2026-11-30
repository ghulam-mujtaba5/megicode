"""
Sanitizes broken Unicode, mangled pricing placeholders, and malformed strings across all files in e:\\megicode\\outreach.
"""
import os
import re

outreach_dir = r"e:\megicode\outreach"

def clean_text(text: str) -> str:
    # Fix broken replacement characters
    text = text.replace('\ufffd', '—')
    text = text.replace('—', '—')
    text = text.replace('–', '–')
    text = text.replace('"', '"')
    text = text.replace('â€\x9d', '"')
    text = text.replace(''', "'")
    
    # Fix broken pricing replacements
    text = text.replace('Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation)', 'Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation)')
    text = text.replace('Complimentary 48-Hour Production-Readiness Audit', 'Complimentary 48-Hour Production-Readiness Audit')
    text = text.replace('Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation)', 'Complimentary 48-Hour Production-Readiness Audit (100% Free / Zero Obligation)')
    text = text.replace('(100% Free / Zero Obligation)', '(100% Free / Zero Obligation)')
    text = text.replace('Complimentary 48hr Production Audit (100% Free / Zero Obligation)', 'Complimentary 48hr Production Audit (Free)')
    text = text.replace('(100% Free / Zero Obligation) Fixed Price', '(100% Free / Zero Obligation)')
    text = text.replace('Complimentary', 'Complimentary')
    
    # Clean up double dashes or budget formatting
    text = re.sub(r'budget\s*—\s*senior', 'budget—delivering senior', text)
    text = re.sub(r'budget\s*senior', 'budget—delivering senior', text)
    
    return text

fixed_files = []
for root, dirs, files in os.walk(outreach_dir):
    for f in files:
        if f.endswith(('.json', '.csv', '.md', '.py', '.html', '.tsv')):
            p = os.path.join(root, f)
            try:
                with open(p, 'r', encoding='utf-8', errors='ignore') as fp:
                    content = fp.read()
                cleaned = clean_text(content)
                if cleaned != content:
                    with open(p, 'w', encoding='utf-8', newline='') as fp:
                        fp.write(cleaned)
                    fixed_files.append(f)
            except Exception as e:
                print(f"Error cleaning {p}: {e}")

print(f"Sanitized {len(fixed_files)} files: {fixed_files[:20]}...")
