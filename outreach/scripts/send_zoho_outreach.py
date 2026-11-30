"""
Direct Zoho Mail Outreach Dispatcher
MegiCode Outreach Engine (e:\\megicode\\outreach)
Author: Ghulam Mujtaba / MegiCode Engineering (https://megicode.com | megicode.tech)
"""
import os
import sys
import json
import time
import random
import smtplib
import argparse
from pathlib import Path
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime, timezone
from typing import Dict, List, Any, Optional

from export_campaign_csv import extract_touches_from_pitch

ZOHO_SMTP_HOST = "smtp.zoho.com"
ZOHO_SMTP_PORT_SSL = 465
ZOHO_SMTP_PORT_TLS = 587
DEFAULT_SENDER = "ghulam@megicode.tech"
SENDER_NAME = "Ghulam Mujtaba"
DAILY_SEND_CAP = 35
MIN_INTERVAL_SECONDS = 180

def get_outreach_targets(base_dir: Path) -> List[Dict[str, Any]]:
    targets_dir = base_dir / "targets"
    targets = []
    for root, dirs, files in os.walk(targets_dir):
        if "profile.json" in files:
            td = Path(root)
            try:
                with open(td / "profile.json", "r", encoding="utf-8") as f:
                    p = json.load(f)
                targets.append({
                    "slug": p.get("slug") or td.name,
                    "company_name": p.get("company_name"),
                    "profile": p,
                    "dir": td,
                    "pitch_path": td / "pitch.md"
                })
            except Exception as e:
                print(f"[WARN] Error reading {td / 'profile.json'}: {e}")
    return targets

def send_dispatch(
    base_dir: str = r"e:\megicode\outreach",
    target_slug: Optional[str] = None,
    touch_num: int = 1,
    live_mode: bool = False
) -> int:
    base_path = Path(base_dir)
    log_dir = base_path / "pipelines" / "logs"
    log_dir.mkdir(parents=True, exist_ok=True)
    log_file = log_dir / "zoho_dispatch.log"
    
    targets = get_outreach_targets(base_path)
    if target_slug and target_slug.lower() != "all":
        targets = [t for t in targets if t["slug"].lower() == target_slug.lower()]
        if not targets:
            print(f"[FAIL] Target '{target_slug}' not found under {base_path / 'targets'}")
            return 1

    print(f"==================================================")
    print(f"MegiCode Outreach Engine: Zoho Mail Dispatcher")
    print(f"Sender: {SENDER_NAME} <{DEFAULT_SENDER}>")
    print(f"Touchpoint: Touch {touch_num}")
    print(f"Mode: [{'LIVE OUTREACH' if live_mode else 'DRY-RUN SIMULATION'}]")
    print(f"Targets Selected: {len(targets)}")
    print(f"==================================================")

    smtp_pass = os.environ.get("ZOHO_OUTREACH_PASSWORD") or os.environ.get("ZOHO_MAIL_PASSWORD")
    if live_mode and not smtp_pass:
        print("[FAIL] Missing ZOHO_OUTREACH_PASSWORD in environment. Please set $env:ZOHO_OUTREACH_PASSWORD or run in --dry-run.")
        return 1

    server = None
    if live_mode:
        try:
            print(f"Connecting to Zoho SSL SMTP ({ZOHO_SMTP_HOST}:{ZOHO_SMTP_PORT_SSL})...")
            server = smtplib.SMTP_SSL(ZOHO_SMTP_HOST, ZOHO_SMTP_PORT_SSL, timeout=30)
            server.login(DEFAULT_SENDER, smtp_pass)
            print("[OK] Authenticated successfully with Zoho Mail SMTP.")
        except Exception as e:
            print(f"[FAIL] SMTP connection failed: {e}")
            return 1

    dispatched = 0
    now_iso = datetime.now(timezone.utc).isoformat()
    
    with open(log_file, "a", encoding="utf-8") as lf:
        lf.write(f"\n--- Outreach Dispatch Run at {now_iso} (Mode: {'LIVE' if live_mode else 'DRY-RUN'}) ---\n")
        
        for idx, t in enumerate(targets):
            if dispatched >= DAILY_SEND_CAP:
                print(f"[WARN] Reached daily sending cap ({DAILY_SEND_CAP} sends). Halting queue to preserve domain reputation.")
                break
                
            prof = t["profile"]
            dm_list = prof.get("decision_makers") or prof.get("contacts") or []
            dm = dm_list[0] if dm_list else {}
            recipient_email = dm.get("email")
            recipient_name = dm.get("name")
            if isinstance(recipient_name, dict):
                recipient_name = recipient_name.get("full_name") or f"{recipient_name.get('first_name')} {recipient_name.get('last_name')}"
            recipient_name = recipient_name or t["company_name"]
            
            touches = extract_touches_from_pitch(t["pitch_path"])
            subject = touches.get(f"touch_{touch_num}_subject")
            body = touches.get(f"touch_{touch_num}_body")
            
            if not recipient_email or not subject or not body:
                print(f"[SKIP] {t['company_name']} - Missing recipient ({recipient_email}), subject, or body.")
                continue

            print(f"\n[{idx+1}/{len(targets)}] Processing: {t['company_name']}")
            print(f"  To: {recipient_name} <{recipient_email}>")
            print(f"  Subject: {subject}")
            print(f"  Body Preview ({len(body)} chars):\n    {body.splitlines()[0] if body.splitlines() else ''}...")

            if live_mode and server:
                msg = MIMEMultipart("alternative")
                msg["Subject"] = subject
                msg["From"] = f"{SENDER_NAME} <{DEFAULT_SENDER}>"
                msg["To"] = recipient_email
                msg["Reply-To"] = DEFAULT_SENDER
                
                # Plain text version
                msg.attach(MIMEText(body, "plain", "utf-8"))
                
                try:
                    server.sendmail(DEFAULT_SENDER, [recipient_email], msg.as_string())
                    print(f"  [SENT] Successfully dispatched email to {recipient_email}")
                    dispatched += 1
                    lf.write(f"SENT: {recipient_email} | {t['company_name']} | Touch {touch_num} | {subject}\n")
                    
                    # Sleep randomized interval if there are more to send
                    if idx < len(targets) - 1:
                        sleep_time = random.randint(MIN_INTERVAL_SECONDS, MIN_INTERVAL_SECONDS + 60)
                        print(f"  [COOLDOWN] Waiting {sleep_time}s to maintain high deliverability score...")
                        time.sleep(sleep_time)
                except Exception as e:
                    print(f"  [ERROR] Failed sending to {recipient_email}: {e}")
                    lf.write(f"ERROR: {recipient_email} | {e}\n")
            else:
                print(f"  [DRY-RUN] Verified formatting and payload. Would dispatch via {DEFAULT_SENDER}.")
                dispatched += 1
                lf.write(f"DRY-RUN: {recipient_email} | {t['company_name']} | Touch {touch_num} | {subject}\n")

    if server:
        server.quit()

    print(f"\n--------------------------------------------------")
    print(f"Outreach Run Completed: {dispatched} processed.")
    print(f"Log appended to: {log_file.resolve()}")
    return 0

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="MegiCode Zoho Mail Outreach Dispatcher")
    parser.add_argument("--base-dir", default=r"e:\megicode\outreach", help="Path to outreach directory")
    parser.add_argument("--target", default="all", help="Target slug e.g. 'placeco' or 'all'")
    parser.add_argument("--touch", type=int, default=1, choices=[1, 2, 3, 4], help="Touchpoint number (1-4)")
    parser.add_argument("--live", action="store_true", help="Execute live dispatch (requires ZOHO_OUTREACH_PASSWORD)")
    args = parser.parse_args()
    
    sys.exit(send_dispatch(args.base_dir, args.target, args.touch, args.live))
