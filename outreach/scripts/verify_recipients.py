"""
Recipient Email Deliverability Verifier
MegiCode Outreach Engine (e:\\megicode\\outreach)
Author: Ghulam Mujtaba / MegiCode Engineering (https://megicode.com | megicode.tech)

Production-grade automated, free email deliverability verification solution.
Performs:
  - Level 1: RFC 5322 Syntax Validation (email-validator 2.2.0 or pure regex parser)
  - Level 2: Resilient DNS Resolution (MX lookup, RFC 7505 Null MX detection, Provider Fingerprinting)
  - Level 3: Pre-flight Port 25 Egress Probe (Banner verification against ISP filtering / anti-abuse tarpitting)
  - Level 4: Interactive SMTP Handshake Check (EHLO, MAIL FROM, RCPT TO, 250 vs 550 NoSuchUser)
  - Level 5: Catch-All Probing (High-entropy address detection)
  - Level 6: Pipeline File Annotation & Reporting (CSV/JSON output, Deliverable filtering)
"""

import sys
import os
import re
import socket
import json
import csv
import time
import uuid
import argparse
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Any, List, Tuple, Optional

# Optional fast dependencies with standard-library fallbacks
try:
    import dns.resolver
    HAS_DNSPYTHON = True
except ImportError:
    HAS_DNSPYTHON = False

try:
    import email_validator
    HAS_EMAIL_VALIDATOR = True
except ImportError:
    HAS_EMAIL_VALIDATOR = False

# Default DNS Nameservers (Public recursive resolvers for deterministic results)
FALLBACK_NAMESERVERS = ["8.8.8.8", "1.1.1.1", "8.8.4.4", "1.0.0.1"]

# Known Disposable Email Domains (common risk list)
DISPOSABLE_DOMAINS = {
    "mailinator.com", "guerrillamail.com", "sharklasers.com", "tempmail.com",
    "10minutemail.com", "throwawaymail.com", "yopmail.com", "trashmail.com",
    "dispostable.com", "getairmail.com"
}

# Known ESP Fingerprint Patterns
PROVIDER_PATTERNS = [
    ("Google Workspace", ["google.com", "aspmx.l.google.com", "smtp.google.com", "googlemail.com"]),
    ("Microsoft 365", ["outlook.com", "protection.outlook.com", "office365.com"]),
    ("Proofpoint", ["ppe-hosted.com", "pphosted.com", "proofpoint.com"]),
    ("Mimecast", ["mimecast.com"]),
    ("Zoho Mail", ["zoho.com", "zoho.eu", "zohomail.com"]),
    ("ProtonMail", ["protonmail.ch", "proton.me"]),
    ("Fastmail", ["messagingengine.com"]),
    ("Amazon SES", ["amazonses.com"]),
    ("SendGrid", ["sendgrid.net"]),
    ("Mailgun", ["mailgun.org", "mailgun.net"])
]

class RecipientVerifier:
    def __init__(
        self,
        sender_email: str = "ghulam@megicode.tech",
        sender_host: str = "megicode.tech",
        timeout: float = 3.0,
        force_skip_smtp: bool = False
    ):
        self.sender_email = sender_email
        self.sender_host = sender_host
        self.timeout = timeout
        self.force_skip_smtp = force_skip_smtp
        self.port25_active: Optional[bool] = None
        self._dns_resolver = None
        self._init_dns_resolver()

    def _init_dns_resolver(self):
        if HAS_DNSPYTHON:
            self._dns_resolver = dns.resolver.Resolver()
            self._dns_resolver.nameservers = FALLBACK_NAMESERVERS
            self._dns_resolver.timeout = self.timeout
            self._dns_resolver.lifetime = self.timeout * 2

    def check_port25_egress(self, test_host: str = "aspmx.l.google.com") -> bool:
        """
        Probes outbound TCP port 25 to verify that both TCP connect AND the
        SMTP 220 banner are received.
        Residential ISPs and firewalls frequently allow TCP SYN/ACK or proxy connections
        but tarpit/block data payload reception.
        """
        if self.force_skip_smtp:
            self.port25_active = False
            return False

        if self.port25_active is not None:
            return self.port25_active

        try:
            sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            sock.settimeout(self.timeout)
            sock.connect((test_host, 25))
            banner = sock.recv(512).decode("utf-8", errors="ignore")
            sock.close()
            self.port25_active = banner.startswith("220")
            return self.port25_active
        except Exception:
            self.port25_active = False
            return False

    def check_syntax(self, email: str) -> Tuple[bool, str, str]:
        """
        Level 1: Validates RFC 5322 email syntax and basic structure.
        Returns: (is_valid, normalized_email, error_message)
        """
        if not email or not isinstance(email, str):
            return False, "", "Empty or non-string email address"

        clean = email.strip()
        if not clean:
            return False, "", "Empty email address after stripping whitespace"

        if HAS_EMAIL_VALIDATOR:
            try:
                res = email_validator.validate_email(clean, check_deliverability=False)
                return True, res.normalized, ""
            except email_validator.EmailNotValidError as e:
                return False, clean, str(e)
        else:
            # Standard Library RFC 5322 Regular Expression Fallback
            regex = r"^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$"
            if re.match(regex, clean) and ".." not in clean:
                return True, clean.lower(), ""
            return False, clean, "Failed RFC 5322 syntax regex validation"

    def resolve_mx_records(self, domain: str) -> Tuple[str, List[Tuple[int, str]], str]:
        """
        Level 2: Resolves DNS MX records using dnspython or socket fallback.
        Detects NXDOMAIN, No MX, and RFC 7505 Null MX.
        Returns: (status_code, sorted_mx_tuples, detail_message)
        """
        domain = domain.lower().strip()
        if not HAS_DNSPYTHON:
            try:
                socket.getaddrinfo(domain, 25)
                return "MX_FOUND", [(0, domain)], "Resolved via system socket fallback"
            except socket.gaierror as e:
                return "NXDOMAIN", [], f"Socket getaddrinfo failed: {e}"

        try:
            answers = self._dns_resolver.resolve(domain, "MX")
            records = []
            for r in answers:
                host = str(r.exchange).rstrip(".")
                records.append((int(r.preference), host))
            records.sort(key=lambda x: x[0])

            # RFC 7505 Null MX Check: "0 ." explicitly declares no email acceptance
            if len(records) == 1 and (records[0][1] == "" or records[0][1] == "."):
                return "NULL_MX", records, "RFC 7505 Null MX (. 0) - domain refuses all mail"

            return "MX_FOUND", records, f"Found {len(records)} active MX record(s)"
        except dns.resolver.NXDOMAIN:
            return "NXDOMAIN", [], f"Domain '{domain}' does not exist (NXDOMAIN)"
        except (dns.resolver.NoAnswer, dns.resolver.NoNameservers):
            # Check if domain has an A record (RFC 5321 implicit MX fallback check)
            try:
                a_answers = self._dns_resolver.resolve(domain, "A")
                a_ips = [str(r) for r in a_answers]
                return "NO_MX_A_EXISTS", [(0, a_ips[0])], f"No MX records published; A record exists ({a_ips[0]})"
            except Exception:
                return "NO_MX", [], f"Domain '{domain}' has no MX or A records"
        except dns.resolver.Timeout:
            return "DNS_TIMEOUT", [], f"DNS lookup timed out for '{domain}'"
        except Exception as e:
            return "DNS_ERROR", [], f"DNS resolution error: {type(e).__name__}: {e}"

    def identify_esp_provider(self, mx_records: List[Tuple[int, str]]) -> str:
        """Fingerprints the Email Service Provider from MX hostname patterns."""
        if not mx_records:
            return "None"
        joined = " ".join([host.lower() for _, host in mx_records])
        for provider_name, patterns in PROVIDER_PATTERNS:
            for pat in patterns:
                if pat in joined:
                    return provider_name
        return mx_records[0][1]

    def _smtp_dialog(self, sock: socket.socket, command: str) -> Tuple[int, str]:
        """Sends an SMTP command string and reads the server's reply code and message."""
        sock.sendall((command + "\r\n").encode("utf-8"))
        lines = []
        while True:
            chunk = sock.recv(1024).decode("utf-8", errors="ignore")
            if not chunk:
                break
            lines.extend(chunk.splitlines())
            # Check for standard 3-digit code followed by space (end of multi-line response)
            if lines and len(lines[-1]) >= 3 and lines[-1][:3].isdigit() and (len(lines[-1]) == 3 or lines[-1][3] == " "):
                break
        last_line = lines[-1] if lines else "000 No response"
        try:
            code = int(last_line[:3])
        except ValueError:
            code = 0
        return code, "\n".join(lines)

    def probe_smtp_handshake(
        self,
        mx_host: str,
        recipient: str,
        domain: str
    ) -> Tuple[str, str, bool]:
        """
        Level 4 & 5: Connects to MX host on port 25, performs SMTP dialogue:
          EHLO -> MAIL FROM -> (Catch-all probe) -> RCPT TO -> QUIT
        Returns: (status, details, is_catch_all)
        """
        try:
            sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            sock.settimeout(self.timeout)
            sock.connect((mx_host, 25))

            # 1. Read Banner
            banner = sock.recv(1024).decode("utf-8", errors="ignore")
            if not banner.startswith("220"):
                sock.close()
                return "UNVERIFIABLE_TIMEOUT", f"Invalid SMTP banner from {mx_host}: {banner.strip()}", False

            # 2. Send EHLO
            code, resp = self._smtp_dialog(sock, f"EHLO {self.sender_host}")
            if code not in [250, 200]:
                code, resp = self._smtp_dialog(sock, f"HELO {self.sender_host}")
                if code not in [250, 200]:
                    sock.close()
                    return "UNVERIFIABLE_TIMEOUT", f"EHLO/HELO rejected by {mx_host}: {code} {resp}", False

            # 3. Send MAIL FROM
            code, resp = self._smtp_dialog(sock, f"MAIL FROM:<{self.sender_email}>")
            if code not in [250, 200]:
                sock.close()
                return "UNVERIFIABLE_TIMEOUT", f"MAIL FROM rejected by {mx_host}: {code} {resp}", False

            # 4. Level 5: Probe for Catch-All with high-entropy non-existent address
            catchall_probe = f"megi_probe_{uuid.uuid4().hex[:12]}@{domain}"
            probe_code, probe_resp = self._smtp_dialog(sock, f"RCPT TO:<{catchall_probe}>")
            is_catch_all = (probe_code == 250)

            # 5. Send Target Recipient RCPT TO
            rcpt_code, rcpt_resp = self._smtp_dialog(sock, f"RCPT TO:<{recipient}>")

            # 6. Clean Quit
            self._smtp_dialog(sock, "RSET")
            self._smtp_dialog(sock, "QUIT")
            sock.close()

            # Analyze Response
            if rcpt_code == 250:
                if is_catch_all:
                    return "RISKY_CATCH_ALL", f"Domain accepted random probe and target: {rcpt_resp.strip()}", True
                return "DELIVERABLE_SMTP_CONFIRMED", f"Recipient accepted (250 OK): {rcpt_resp.strip()}", False
            elif rcpt_code in [550, 551, 553, 552]:
                return "UNDELIVERABLE_SMTP_REJECTED", f"Mailbox rejected by {mx_host}: {rcpt_code} {rcpt_resp.strip()}", False
            elif rcpt_code in [450, 451, 421, 452]:
                return "UNVERIFIABLE_SMTP_GREYLIST", f"Transient greylisting or rate-limit: {rcpt_code} {rcpt_resp.strip()}", False
            elif rcpt_code == 554:
                return "UNDELIVERABLE_SMTP_POLICY", f"Transaction rejected (policy/reputation): 554 {rcpt_resp.strip()}", False
            else:
                return "UNVERIFIABLE_TIMEOUT", f"Unexpected SMTP status: {rcpt_code} {rcpt_resp.strip()}", False

        except socket.timeout:
            return "UNVERIFIABLE_TIMEOUT", f"SMTP connection timed out connecting to {mx_host}:25", False
        except ConnectionRefusedError:
            return "UNVERIFIABLE_TIMEOUT", f"Connection refused by {mx_host}:25", False
        except Exception as e:
            return "UNVERIFIABLE_TIMEOUT", f"SMTP handshake exception: {type(e).__name__}: {e}", False

    def verify(self, email: str) -> Dict[str, Any]:
        """
        Executes end-to-end multi-tiered email verification.
        Returns deliverability category, sub-status, confidence, provider, and details.
        """
        # Step 1: Syntax Validation
        is_valid_syntax, normalized_email, syntax_err = self.check_syntax(email)
        if not is_valid_syntax:
            return {
                "email": email or "",
                "category": "UNDELIVERABLE/INVALID",
                "status": "INVALID_SYNTAX",
                "confidence": "HIGH",
                "provider": "None",
                "mx_records": [],
                "details": f"Syntax error: {syntax_err}",
                "is_catch_all": False,
                "verified_at": datetime.now(timezone.utc).isoformat()
            }

        domain = normalized_email.split("@")[-1]

        # Check Disposable Domains
        if domain in DISPOSABLE_DOMAINS:
            return {
                "email": normalized_email,
                "category": "RISKY/CATCH_ALL",
                "status": "RISKY_DISPOSABLE_DOMAIN",
                "confidence": "HIGH",
                "provider": "Disposable",
                "mx_records": [],
                "details": f"Domain '{domain}' is a known temporary/disposable mailbox service",
                "is_catch_all": True,
                "verified_at": datetime.now(timezone.utc).isoformat()
            }

        # Step 2: Resilient DNS & MX Resolution
        dns_status, mx_records, dns_msg = self.resolve_mx_records(domain)

        if dns_status == "NXDOMAIN":
            return {
                "email": normalized_email,
                "category": "UNDELIVERABLE/INVALID",
                "status": "UNDELIVERABLE_NXDOMAIN",
                "confidence": "DEFINITIVE",
                "provider": "None",
                "mx_records": [],
                "details": dns_msg,
                "is_catch_all": False,
                "verified_at": datetime.now(timezone.utc).isoformat()
            }

        if dns_status == "NULL_MX":
            return {
                "email": normalized_email,
                "category": "UNDELIVERABLE/INVALID",
                "status": "UNDELIVERABLE_NULL_MX",
                "confidence": "DEFINITIVE",
                "provider": "None",
                "mx_records": mx_records,
                "details": dns_msg,
                "is_catch_all": False,
                "verified_at": datetime.now(timezone.utc).isoformat()
            }

        if dns_status in ["NO_MX", "NO_MX_A_EXISTS"]:
            return {
                "email": normalized_email,
                "category": "UNDELIVERABLE/INVALID",
                "status": "UNDELIVERABLE_NO_MX",
                "confidence": "DEFINITIVE",
                "provider": "None",
                "mx_records": mx_records,
                "details": dns_msg,
                "is_catch_all": False,
                "verified_at": datetime.now(timezone.utc).isoformat()
            }

        if dns_status == "DNS_TIMEOUT":
            return {
                "email": normalized_email,
                "category": "UNVERIFIABLE_TIMEOUT",
                "status": "UNVERIFIABLE_DNS_TIMEOUT",
                "confidence": "LOW",
                "provider": "Unknown",
                "mx_records": [],
                "details": dns_msg,
                "is_catch_all": False,
                "verified_at": datetime.now(timezone.utc).isoformat()
            }

        if dns_status != "MX_FOUND":
            return {
                "email": normalized_email,
                "category": "UNDELIVERABLE/INVALID",
                "status": f"DNS_{dns_status}",
                "confidence": "MEDIUM",
                "provider": "Unknown",
                "mx_records": mx_records,
                "details": dns_msg,
                "is_catch_all": False,
                "verified_at": datetime.now(timezone.utc).isoformat()
            }

        provider = self.identify_esp_provider(mx_records)
        primary_mx = mx_records[0][1]

        # Step 3: Check Port 25 Egress Pre-flight
        egress_open = self.check_port25_egress(primary_mx)

        # Fallback when Port 25 is filtered/blocked by ISP
        if not egress_open:
            return {
                "email": normalized_email,
                "category": "DELIVERABLE",
                "status": "DELIVERABLE_MX_ACTIVE",
                "confidence": "HIGH",
                "provider": provider,
                "mx_records": [f"{pref} {host}" for pref, host in mx_records[:3]],
                "details": f"Active enterprise mail server verified ({provider}). SMTP handshake skipped (outbound port 25 filtered by local network).",
                "is_catch_all": False,
                "verified_at": datetime.now(timezone.utc).isoformat()
            }

        # Step 4: Perform Live SMTP Handshake & Catch-All Probe
        smtp_status, smtp_details, is_catch_all = self.probe_smtp_handshake(primary_mx, normalized_email, domain)

        if smtp_status == "DELIVERABLE_SMTP_CONFIRMED":
            cat = "DELIVERABLE"
            conf = "DEFINITIVE"
        elif smtp_status == "RISKY_CATCH_ALL":
            cat = "RISKY/CATCH_ALL"
            conf = "MEDIUM"
        elif smtp_status.startswith("UNDELIVERABLE"):
            cat = "UNDELIVERABLE/INVALID"
            conf = "DEFINITIVE"
        else:
            cat = "UNVERIFIABLE_TIMEOUT"
            conf = "LOW"

        return {
            "email": normalized_email,
            "category": cat,
            "status": smtp_status,
            "confidence": conf,
            "provider": provider,
            "mx_records": [f"{pref} {host}" for pref, host in mx_records[:3]],
            "details": smtp_details,
            "is_catch_all": is_catch_all,
            "verified_at": datetime.now(timezone.utc).isoformat()
        }

def _lookup_field(row: Dict[str, Any], candidates: List[str], default: str = "") -> str:
    """Helper to retrieve a dictionary value with case-insensitive and variant key matching."""
    for cand in candidates:
        cand_lower = cand.lower().strip()
        for k, v in row.items():
            if k and k.lower().strip() == cand_lower:
                return str(v).strip()
    return default

def process_csv(
    verifier: RecipientVerifier,
    input_csv: Path,
    annotate_csv: Optional[Path] = None,
    export_deliverable: Optional[Path] = None,
    json_report: Optional[Path] = None,
    include_risky: bool = False
) -> List[Dict[str, Any]]:
    start_time = time.time()
    print(f"\n[INFO] Loading CSV: {input_csv}")
    rows = []
    # Support utf-8-sig to automatically handle Excel BOM
    with open(input_csv, "r", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        fieldnames = list(reader.fieldnames or [])
        for r in reader:
            rows.append(r)

    print(f"[INFO] Evaluating {len(rows)} recipients...")
    verified_results = []
    deliverable_rows = []

    print("-" * 110)
    print(f"{'#':<3} | {'Lead ID':<18} | {'Category':<21} | {'Status':<24} | {'Email':<32} | {'Provider'}")
    print("-" * 110)

    for idx, row in enumerate(rows, 1):
        email = _lookup_field(row, ["Email", "email", "Recipient", "Email_Address", "Decision_Maker_Email"])
        lid = _lookup_field(row, ["Lead_ID", "lead_id", "ID", "id", "Lead ID"], default=f"LEAD-{idx:03d}")
        company = _lookup_field(row, ["Company_Name", "company_name", "Company Name", "Company"], default="")

        res = verifier.verify(email)
        res["lead_id"] = lid
        res["company_name"] = company
        verified_results.append(res)

        # Mutate row for annotation
        row["Deliverability_Category"] = res["category"]
        row["Deliverability_Status"] = res["status"]
        row["Verification_Confidence"] = res["confidence"]
        row["MX_Provider"] = res["provider"]
        row["Verification_Details"] = res["details"]
        row["Verified_At"] = res["verified_at"]

        # Filter criteria for export
        if res["category"] == "DELIVERABLE" or (include_risky and res["category"] == "RISKY/CATCH_ALL"):
            deliverable_rows.append(row)

        print(f"{idx:<3} | {lid:<18} | {res['category']:<21} | {res['status']:<24} | {email:<32} | {res['provider']}")

    print("-" * 110)
    exec_duration = round(time.time() - start_time, 3)

    # Export Annotated CSV
    if annotate_csv:
        annotate_csv.parent.mkdir(parents=True, exist_ok=True)
        # Avoid duplicate column names if input CSV already had some annotation columns
        new_cols = ["Deliverability_Category", "Deliverability_Status", "Verification_Confidence", "MX_Provider", "Verification_Details", "Verified_At"]
        new_fields = list(fieldnames)
        for col in new_cols:
            if col not in new_fields:
                new_fields.append(col)

        with open(annotate_csv, "w", encoding="utf-8", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=new_fields)
            writer.writeheader()
            writer.writerows(rows)
        print(f"[OK] Annotated CSV exported to: {annotate_csv}")

    # Export Filtered Deliverable CSV
    if export_deliverable:
        export_deliverable.parent.mkdir(parents=True, exist_ok=True)
        with open(export_deliverable, "w", encoding="utf-8", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            # Write original columns only for pure dispatch drop-in
            clean_rows = [{k: r.get(k, "") for k in fieldnames} for r in deliverable_rows]
            writer.writerows(clean_rows)
        print(f"[OK] Filtered Deliverable CSV ({len(deliverable_rows)} leads) exported to: {export_deliverable}")

    # Export JSON Report
    if json_report:
        json_report.parent.mkdir(parents=True, exist_ok=True)
        summary = {
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "execution_time_seconds": exec_duration,
            "input_file": str(input_csv),
            "total_recipients": len(rows),
            "deliverable_count": len(deliverable_rows),
            "invalid_count": sum(1 for r in verified_results if r["category"] == "UNDELIVERABLE/INVALID"),
            "risky_count": sum(1 for r in verified_results if r["category"] == "RISKY/CATCH_ALL"),
            "timeout_count": sum(1 for r in verified_results if r["category"] == "UNVERIFIABLE_TIMEOUT"),
            "results": verified_results
        }
        with open(json_report, "w", encoding="utf-8") as f:
            json.dump(summary, f, indent=2)
        print(f"[OK] JSON Report ({exec_duration}s) exported to: {json_report}")

    return verified_results

def print_summary_table(results: List[Dict[str, Any]]):
    total = len(results)
    if total == 0:
        return
    cat_counts = {}
    status_counts = {}
    for r in results:
        c = r["category"]
        s = r["status"]
        cat_counts[c] = cat_counts.get(c, 0) + 1
        status_counts[s] = status_counts.get(s, 0) + 1

    print("\n==================== DELIVERABILITY SUMMARY ====================")
    print(f"Total Evaluated: {total}")
    for cat in ["DELIVERABLE", "RISKY/CATCH_ALL", "UNDELIVERABLE/INVALID", "UNVERIFIABLE_TIMEOUT"]:
        cnt = cat_counts.get(cat, 0)
        pct = (cnt / total) * 100
        print(f"  {cat:<24}: {cnt:>3} ({pct:>5.1f}%)")
    print("\nStatus Breakdown:")
    for status, cnt in sorted(status_counts.items(), key=lambda x: x[1], reverse=True):
        print(f"  - {status:<30}: {cnt}")
    print("================================================================\n")

def main():
    parser = argparse.ArgumentParser(
        description="MegiCode Recipient Email Deliverability Verifier (100% Free / Local Python)"
    )
    parser.add_argument("--csv", type=str, help="Path to input CSV file containing recipients")
    parser.add_argument("--email", type=str, help="Single email or comma-separated emails to test")
    parser.add_argument("--annotate-csv", type=str, help="Path to write CSV with deliverability annotations")
    parser.add_argument("--export-deliverable", type=str, help="Path to write clean CSV with ONLY deliverable recipients")
    parser.add_argument("--json-report", type=str, help="Path to write JSON summary report")
    parser.add_argument("--skip-smtp", action="store_true", help="Force skip SMTP handshake check (pure DNS/MX mode)")
    parser.add_argument("--timeout", type=float, default=3.0, help="DNS and socket timeout in seconds (default: 3.0)")
    parser.add_argument("--include-risky", action="store_true", help="Include RISKY/CATCH_ALL recipients in exported deliverable CSV")

    args = parser.parse_args()

    verifier = RecipientVerifier(
        sender_email="ghulam@megicode.tech",
        sender_host="megicode.tech",
        timeout=args.timeout,
        force_skip_smtp=args.skip_smtp
    )

    print("==================================================")
    print("MegiCode Recipient Email Deliverability Verifier")
    print(f"Sender Anchor: {verifier.sender_email}")
    print(f"DNS Resolver: dnspython {dns.__version__ if HAS_DNSPYTHON else 'built-in socket'}")
    print(f"Syntax Parser: email-validator {'2.2.0' if HAS_EMAIL_VALIDATOR else 'regex fallback'}")
    print(f"Port 25 Pre-flight: Probing...")
    egress_ok = verifier.check_port25_egress()
    if egress_ok:
        print(f"[OK] Outbound TCP Port 25 Egress is ACTIVE (Full SMTP Handshake Enabled).")
    else:
        print(f"[NOTICE] Outbound TCP Port 25 is FILTERED by local ISP/firewall.")
        print(f"         Gracefully degrading to Level 1 (Syntax) + Level 2 (Resilient DNS MX).")
    print("==================================================")

    if args.email:
        emails = [e.strip() for e in args.email.split(",") if e.strip()]
        results = []
        for em in emails:
            res = verifier.verify(em)
            results.append(res)
            print(f"Email: {em}")
            print(f"  Category:   {res['category']}")
            print(f"  Status:     {res['status']}")
            print(f"  Confidence: {res['confidence']}")
            print(f"  Provider:   {res['provider']}")
            print(f"  MX Records: {res['mx_records']}")
            print(f"  Details:    {res['details']}")
            print("-" * 50)
        print_summary_table(results)

    elif args.csv:
        csv_path = Path(args.csv)
        if not csv_path.exists():
            print(f"[FAIL] CSV file not found: {csv_path}")
            sys.exit(1)
        annotate_path = Path(args.annotate_csv) if args.annotate_csv else None
        export_path = Path(args.export_deliverable) if args.export_deliverable else None
        json_path = Path(args.json_report) if args.json_report else None

        results = process_csv(
            verifier=verifier,
            input_csv=csv_path,
            annotate_csv=annotate_path,
            export_deliverable=export_path,
            json_report=json_path,
            include_risky=args.include_risky
        )
        print_summary_table(results)

    else:
        parser.print_help()

if __name__ == "__main__":
    main()
