"""
Instantly.ai & Smartlead CSV Campaign Exporter
MegiCode Outreach Engine (e:\\megicode\\outreach)
Author: Ghulam Mujtaba / MegiCode Engineering (https://megicode.com | megicode.tech)
"""
import os
import sys
import json
import csv
import re
from pathlib import Path
from typing import Dict, List, Any

def extract_touches_from_pitch(pitch_path: Path) -> Dict[str, str]:
    """Extracts Subject and Body for Touch 1 through Touch 4 from pitch.md supporting both markdown fences and raw prose."""
    touches = {
        "touch_1_subject": "",
        "touch_1_body": "",
        "touch_2_subject": "",
        "touch_2_body": "",
        "touch_3_subject": "",
        "touch_3_body": "",
        "touch_4_subject": "",
        "touch_4_body": ""
    }
    if not pitch_path.exists():
        return touches
    
    content = pitch_path.read_text(encoding="utf-8")
    sections = re.split(r"\n##\s+Touch\s+(\d)[^\n]*\n+", content)
    
    for i in range(1, len(sections), 2):
        t_num = sections[i]
        t_text = sections[i + 1] if i + 1 < len(sections) else ""
        
        subj_match = re.search(r"\*\*Subject Line:\*\*\s*`?([^`\n]+)`?", t_text)
        if subj_match:
            touches[f"touch_{t_num}_subject"] = subj_match.group(1).strip()
            
        code_match = re.search(r"```markdown\n(.*?)\n```", t_text, re.DOTALL)
        if code_match:
            body = code_match.group(1).strip()
        else:
            lines = t_text.splitlines()
            filtered = []
            past = False
            for l in lines:
                if l.strip() == "---":
                    break
                if not past:
                    if any(l.strip().startswith(p) for p in [
                        "**Subject Line:**", "**To:**", "**Cc:**", "**Recipient:**", 
                        "**Timing:**", "**Focus:**", "---"
                    ]):
                        continue
                    if not l.strip():
                        continue
                    past = True
                filtered.append(l)
            body = "\n".join(filtered).strip()
            
        touches[f"touch_{t_num}_body"] = body
        
    return touches

def generate_campaign_csv(base_dir: str = r"e:\megicode\outreach") -> Path:
    outreach_path = Path(base_dir)
    targets_dir = outreach_path / "targets"
    output_csv = outreach_path / "pipelines" / "campaign_instantly_smartlead.csv"
    
    fieldnames = [
        "Lead_ID",
        "Email",
        "First_Name",
        "Last_Name",
        "Full_Name",
        "Company_Name",
        "Website",
        "Title",
        "LinkedIn_URL",
        "Audit_Score",
        "Key_Vulnerability",
        "Offer_Tier",
        "Touch_1_Subject",
        "Touch_1_Body",
        "Touch_2_Subject",
        "Touch_2_Body",
        "Touch_3_Subject",
        "Touch_3_Body",
        "Touch_4_Subject",
        "Touch_4_Body"
    ]
    
    rows = []
    
    for root, dirs, files in os.walk(targets_dir):
        if "profile.json" in files:
            target_dir = Path(root)
            p_file = target_dir / "profile.json"
            pitch_file = target_dir / "pitch.md"
            
            try:
                with open(p_file, "r", encoding="utf-8") as f:
                    profile = json.load(f)
            except Exception as e:
                print(f"[WARN] Could not parse {p_file}: {e}")
                continue
                
            dm_list = profile.get("decision_makers") or profile.get("contacts") or []
            dm = dm_list[0] if dm_list else {}
            name_obj = dm.get("name")
            if isinstance(name_obj, dict):
                first_name = name_obj.get("first_name", "")
                last_name = name_obj.get("last_name", "")
                full_name = name_obj.get("full_name", f"{first_name} {last_name}".strip())
            else:
                full_name = dm.get("name") or dm.get("full_name") or ""
                parts = full_name.split()
                first_name = parts[0] if parts else ""
                last_name = " ".join(parts[1:]) if len(parts) > 1 else ""
                
            email = dm.get("email") or ""
            title = dm.get("title") or dm.get("role") or ""
            linkedin = dm.get("linkedin") or dm.get("linkedin_url") or ""
            
            audit_metrics = profile.get("audit_summary") or profile.get("audit_metrics") or {}
            audit_score = audit_metrics.get("audit_score", 70)
            vulns = audit_metrics.get("key_vulnerabilities") or []
            key_vuln = vulns[0] if vulns else "Cross-tenant RLS vulnerability & unencrypted storage posture"
            
            touches = extract_touches_from_pitch(pitch_file)
            
            row = {
                "Lead_ID": profile.get("id", ""),
                "Email": email,
                "First_Name": first_name,
                "Last_Name": last_name,
                "Full_Name": full_name,
                "Company_Name": profile.get("company_name", ""),
                "Website": profile.get("website", ""),
                "Title": title,
                "LinkedIn_URL": linkedin,
                "Audit_Score": audit_score,
                "Key_Vulnerability": key_vuln,
                "Offer_Tier": "Complimentary 48-Hour Production-Readiness Audit",
                "Touch_1_Subject": touches.get("touch_1_subject", ""),
                "Touch_1_Body": touches.get("touch_1_body", ""),
                "Touch_2_Subject": touches.get("touch_2_subject", ""),
                "Touch_2_Body": touches.get("touch_2_body", ""),
                "Touch_3_Subject": touches.get("touch_3_subject", ""),
                "Touch_3_Body": touches.get("touch_3_body", ""),
                "Touch_4_Subject": touches.get("touch_4_subject", ""),
                "Touch_4_Body": touches.get("touch_4_body", "")
            }
            rows.append(row)
            
    output_csv.parent.mkdir(parents=True, exist_ok=True)
    with open(output_csv, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames, quoting=csv.QUOTE_MINIMAL)
        writer.writeheader()
        for r in rows:
            writer.writerow(r)
            
    print(f"[OK] Exported {len(rows)} campaign leads to {output_csv.resolve()}")
    for r in rows:
        print(f"  -> {r['Company_Name']} ({r['Email']}): Touch 1 '{r['Touch_1_Subject'][:35]}...' | Body: {len(r['Touch_1_Body'])} chars")
    return output_csv

if __name__ == "__main__":
    generate_campaign_csv()
