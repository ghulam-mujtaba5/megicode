"""MegiCode Off-Page SEO Isolation & Quarantine Guard.

Enforces strict Chrome profile isolation and blocks automated interactions with personal
admin accounts on LinkedIn, Facebook, Instagram, and Default profile (ghulammujtaba1005).
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.parse
from pathlib import Path
from typing import Any, Dict, FrozenSet, List, Optional, Set, Tuple, Union


class QuarantineViolationError(Exception):
    """Raised when an operation violates the isolation quarantine boundaries.

    Attributes:
        message (str): Diagnostic explanation of the quarantine violation.
        violation_type (str): Category ('PROFILE', 'DOMAIN', 'IDENTITY', 'CONTEXT', 'URL').
        target (str): The offending value (domain, profile, email, or URL).
    """

    def __init__(
        self,
        message: str,
        violation_type: str = "GENERAL",
        target: str = "",
    ) -> None:
        super().__init__(message)
        self.message = message
        self.violation_type = violation_type
        self.target = target

    def to_dict(self) -> Dict[str, str]:
        """Returns structured dictionary representation for logging and JSON serialization."""
        return {
            "error": "QuarantineViolationError",
            "violation_type": self.violation_type,
            "target": self.target,
            "message": str(self),
        }


class IsolationGuard:
    """Enforces strict isolation between personal admin profiles/accounts and automated SEO tasks.

    Quarantined:
      - Chrome profile: 'Default' (ghulammujtaba1005@gmail.com, Gaia: 109601396316828399754)
      - Domains: linkedin.com, facebook.com, fb.com, instagram.com, instagr.am, messenger.com (and all subdomains)
      - Identities: ghulammujtaba1005, personal social profiles

    Allowed / Authorized:
      - Primary: 'Profile 26' (megicode@gmail.com, Gaia: 110764874488579028607)
      - Secondary: 'Profile 28' (campusaxis0@gmail.com, Gaia: 100231168425778903964)
    """

    # Strictly Quarantined Profiles
    QUARANTINED_PROFILES: FrozenSet[str] = frozenset({"Default"})
    QUARANTINED_EMAILS: FrozenSet[str] = frozenset({"ghulammujtaba1005@gmail.com"})
    QUARANTINED_GAIA_IDS: FrozenSet[str] = frozenset({"109601396316828399754"})
    QUARANTINED_IDENTIFIERS: FrozenSet[str] = frozenset({"ghulammujtaba1005"})

    # Strictly Quarantined Social / Personal Domains
    QUARANTINED_DOMAINS: FrozenSet[str] = frozenset({
        "linkedin.com",
        "facebook.com",
        "fb.com",
        "instagram.com",
        "instagr.am",
        "messenger.com",
    })

    # Allowed Profiles
    ALLOWED_PROFILES: Dict[str, Dict[str, str]] = {
        "Profile 26": {
            "name": "MegiCode",
            "user_name": "megicode@gmail.com",
            "gaia_id": "110764874488579028607",
            "role": "PRIMARY_BRAND",
            "description": "Primary designated MegiCode brand profile (ChatGPT, Analytics, Web 2.0)",
        },
        "Profile 28": {
            "name": "Campus",
            "user_name": "campusaxis0@gmail.com",
            "gaia_id": "100231168425778903964",
            "role": "SECONDARY_PROOF_ANCHOR",
            "description": "Secondary proof anchor profile for CampusAxis ecosystem verification",
        },
    }

    def __init__(self, local_state_path: Optional[Union[str, Path]] = None) -> None:
        """Initializes the guard with the path to Chrome's Local State file."""
        if local_state_path:
            self.local_state_path = Path(local_state_path)
        else:
            local_appdata = os.environ.get("LOCALAPPDATA")
            if local_appdata:
                self.local_state_path = (
                    Path(local_appdata) / "Google" / "Chrome" / "User Data" / "Local State"
                )
            else:
                self.local_state_path = (
                    Path.home()
                    / "AppData"
                    / "Local"
                    / "Google"
                    / "Chrome"
                    / "User Data"
                    / "Local State"
                )

    def is_quarantined_domain(self, domain_or_url: str) -> bool:
        """Determines if a domain or URL belongs to the quarantined domains.

        Handles full URLs, hostnames, subdomains, case insensitivity, percent-encoded
        characters, and port numbers. Returns True if quarantined, False otherwise.
        """
        if not domain_or_url or not isinstance(domain_or_url, str):
            return False

        raw = domain_or_url.strip()
        if not raw:
            return False

        # If raw itself has percent-encoded scheme or separators, unquote for scheme detection
        raw_unquoted = urllib.parse.unquote(raw)
        if "://" in raw_unquoted or raw_unquoted.startswith("//"):
            raw = raw_unquoted

        if "://" not in raw and not raw.startswith("//"):
            raw = "https://" + raw

        try:
            parsed = urllib.parse.urlsplit(raw)
            host = urllib.parse.unquote((parsed.hostname or "").lower()).rstrip(".")
        except Exception:
            match = re.search(r"^[a-zA-Z0-9.%-]+", domain_or_url.strip().split("/")[0])
            host = urllib.parse.unquote(match.group(0).lower().rstrip(".")) if match else ""

        if not host:
            return False

        # Recursively unquote host in case of nested percent-encoding
        while "%" in host:
            new_host = urllib.parse.unquote(host).lower().rstrip(".")
            if new_host == host:
                break
            host = new_host

        for q in self.QUARANTINED_DOMAINS:
            if host == q or host.endswith("." + q):
                return True
        return False

    def validate_target_url(self, url: str, raise_on_violation: bool = False) -> bool:
        """Validates that a URL does not touch quarantined domains or personal identities.

        Returns True if safe. If unsafe, returns False or raises QuarantineViolationError.
        """
        if not url or not isinstance(url, str) or not url.strip():
            if raise_on_violation:
                raise QuarantineViolationError(
                    "Target URL cannot be empty or whitespace",
                    violation_type="URL",
                    target=str(url),
                )
            return False

        # 1. Check domain quarantine
        if self.is_quarantined_domain(url):
            msg = (
                f"Quarantine violation: Target URL '{url}' points to quarantined domain. "
                "Automated interaction with personal LinkedIn, Facebook, and Instagram accounts is strictly prohibited."
            )
            if raise_on_violation:
                raise QuarantineViolationError(msg, violation_type="DOMAIN", target=url)
            return False

        # 2. Check identity string leaks in URL (both raw lower and unquoted lower)
        url_lower = url.lower()
        url_unquoted = urllib.parse.unquote(url).lower()

        urls_to_check = {url_lower, url_unquoted}
        curr = url_unquoted
        while "%" in curr:
            nxt = urllib.parse.unquote(curr).lower()
            if nxt == curr:
                break
            urls_to_check.add(nxt)
            curr = nxt

        for ident in self.QUARANTINED_IDENTIFIERS:
            ident_lower = ident.lower()
            for u in urls_to_check:
                if ident_lower in u:
                    msg = (
                        f"Quarantine violation: Target URL '{url}' contains quarantined personal identifier '{ident}'."
                    )
                    if raise_on_violation:
                        raise QuarantineViolationError(msg, violation_type="IDENTITY", target=url)
                    return False

        for email in self.QUARANTINED_EMAILS:
            email_lower = email.lower()
            for u in urls_to_check:
                if email_lower in u:
                    msg = (
                        f"Quarantine violation: Target URL '{url}' contains quarantined personal email '{email}'."
                    )
                    if raise_on_violation:
                        raise QuarantineViolationError(msg, violation_type="IDENTITY", target=url)
                    return False

        return True

    def check_browser_profile(
        self, profile_dir: str, raise_on_violation: bool = False
    ) -> bool:
        """Validates whether a Chrome profile directory is safe and authorized for SEO operations."""
        if not profile_dir or not isinstance(profile_dir, str):
            if raise_on_violation:
                raise QuarantineViolationError(
                    "Empty or invalid profile directory specified",
                    violation_type="PROFILE",
                    target=str(profile_dir),
                )
            return False

        p_norm = profile_dir.strip()

        # Strict prohibition on Default
        if p_norm.lower() == "default" or p_norm in self.QUARANTINED_PROFILES:
            msg = (
                f"CRITICAL QUARANTINE VIOLATION: Access to Chrome profile '{p_norm}' "
                "(ghulammujtaba1005@gmail.com) is strictly prohibited. "
                "All operations must run under 'Profile 26' (megicode@gmail.com) or 'Profile 28'."
            )
            if raise_on_violation:
                raise QuarantineViolationError(msg, violation_type="PROFILE", target=p_norm)
            return False

        # Check authorized profiles
        if p_norm in self.ALLOWED_PROFILES:
            return True

        # Any other profile is unauthorized for MegiCode SEO
        msg = (
            f"Unauthorized profile directory: '{p_norm}'. "
            f"Allowed profiles are: {list(self.ALLOWED_PROFILES.keys())}."
        )
        if raise_on_violation:
            raise QuarantineViolationError(msg, violation_type="PROFILE", target=p_norm)
        return False

    def assert_safe_operation(self, context: Dict[str, Any]) -> None:
        """Comprehensive gatekeeper asserting that an operation context violates no quarantine rules.

        Raises QuarantineViolationError immediately if any violation is detected.
        """
        if not isinstance(context, dict):
            raise QuarantineViolationError(
                "Context must be a dictionary", violation_type="CONTEXT", target=str(context)
            )

        # Check profile
        profile_key = (
            context.get("profile_dir")
            or context.get("profile")
            or context.get("profile_name")
        )
        if profile_key:
            self.check_browser_profile(str(profile_key), raise_on_violation=True)

        # Check URL
        for key in ("url", "target_url", "href"):
            if key in context:
                self.validate_target_url(str(context[key]), raise_on_violation=True)
                break

        domain_key = context.get("domain")
        if domain_key:
            if not isinstance(domain_key, str) or not domain_key.strip():
                raise QuarantineViolationError(
                    "Target domain cannot be empty or whitespace",
                    violation_type="DOMAIN",
                    target=str(domain_key),
                )
            if self.is_quarantined_domain(str(domain_key)):
                raise QuarantineViolationError(
                    f"Quarantine violation: domain '{domain_key}' is quarantined.",
                    violation_type="DOMAIN",
                    target=str(domain_key),
                )

        # Deep scan values for quarantined identity strings, quarantined domains, and circular refs
        visited: Set[int] = set()

        def _scan_obj(val: Any) -> None:
            if isinstance(val, (dict, list, tuple, set)):
                val_id = id(val)
                if val_id in visited:
                    return
                visited.add(val_id)

                if isinstance(val, dict):
                    for k, v in val.items():
                        _scan_obj(k)
                        _scan_obj(v)
                else:
                    for item in val:
                        _scan_obj(item)
                return

            if isinstance(val, str):
                v_lower = val.lower()
                v_unquoted = urllib.parse.unquote(val).lower()
                vals_to_check = {v_lower, v_unquoted}
                curr = v_unquoted
                while "%" in curr:
                    nxt = urllib.parse.unquote(curr).lower()
                    if nxt == curr:
                        break
                    vals_to_check.add(nxt)
                    curr = nxt

                for ident in self.QUARANTINED_IDENTIFIERS:
                    i_lower = ident.lower()
                    for v in vals_to_check:
                        if i_lower in v:
                            raise QuarantineViolationError(
                                f"Quarantine violation: context contains personal identifier '{ident}' in value '{val}'.",
                                violation_type="IDENTITY",
                                target=val,
                            )
                for email in self.QUARANTINED_EMAILS:
                    e_lower = email.lower()
                    for v in vals_to_check:
                        if e_lower in v:
                            raise QuarantineViolationError(
                                f"Quarantine violation: context contains personal email '{email}'.",
                                violation_type="IDENTITY",
                                target=val,
                            )

                # For string values that resemble URLs or hostnames, execute is_quarantined_domain(val)
                val_stripped = val.strip()
                if val_stripped:
                    if self.is_quarantined_domain(val_stripped):
                        raise QuarantineViolationError(
                            message=f"Quarantined domain detected in context payload: {val}",
                            violation_type="DOMAIN",
                            target=val,
                        )
                    if " " in val_stripped or "\n" in val_stripped or "\t" in val_stripped:
                        for token in val_stripped.split():
                            clean_token = token.strip("(),;\"'<>[]{}")
                            if clean_token and self.is_quarantined_domain(clean_token):
                                raise QuarantineViolationError(
                                    message=f"Quarantined domain detected in context payload: {val}",
                                    violation_type="DOMAIN",
                                    target=val,
                                )

        _scan_obj(context)

    def verify_environment(self) -> Dict[str, Any]:
        """Inspects the local Chrome environment, validates Local State info_cache, and checks active ports."""
        report: Dict[str, Any] = {
            "status": "UNKNOWN",
            "local_state_path": str(self.local_state_path),
            "local_state_found": False,
            "devtools_active_port_found": False,
            "devtools_port": None,
            "devtools_ws_path": None,
            "quarantined_profile_detected": False,
            "quarantined_profile_info": None,
            "allowed_profiles_found": {},
            "active_profiles": [],
            "last_used_profile": None,
            "violations": [],
            "recommendations": [],
        }

        # 1. Inspect Local State
        if self.local_state_path.exists():
            report["local_state_found"] = True
            try:
                content = self.local_state_path.read_text(encoding="utf-8")
                data = json.loads(content)
                profile_sec = data.get("profile", {})
                info_cache = profile_sec.get("info_cache", {})
                report["active_profiles"] = profile_sec.get("last_active_profiles", [])
                report["last_used_profile"] = profile_sec.get("last_used")

                # Verify Default quarantine detection
                if "Default" in info_cache:
                    default_info = info_cache["Default"]
                    report["quarantined_profile_detected"] = True
                    report["quarantined_profile_info"] = {
                        "name": default_info.get("name"),
                        "user_name": default_info.get("user_name"),
                        "gaia_id": default_info.get("gaia_id"),
                        "quarantined": True,
                    }

                # Verify Allowed Profiles
                for p_dir, p_meta in self.ALLOWED_PROFILES.items():
                    if p_dir in info_cache:
                        actual = info_cache[p_dir]
                        report["allowed_profiles_found"][p_dir] = {
                            "name": actual.get("name"),
                            "user_name": actual.get("user_name"),
                            "gaia_id": actual.get("gaia_id"),
                            "matches_expected_email": (
                                actual.get("user_name") == p_meta["user_name"]
                            ),
                            "matches_expected_gaia": (
                                str(actual.get("gaia_id")) == str(p_meta["gaia_id"])
                            ),
                            "role": p_meta["role"],
                        }
                    else:
                        report["violations"].append(
                            f"Expected allowed profile '{p_dir}' not found in info_cache"
                        )

            except Exception as e:
                report["violations"].append(f"Error parsing Local State JSON: {e}")
        else:
            report["violations"].append(
                f"Local State file not found at: {self.local_state_path}"
            )

        # 2. Inspect DevToolsActivePort
        user_data_dir = self.local_state_path.parent
        port_file = user_data_dir / "DevToolsActivePort"
        if port_file.exists():
            report["devtools_active_port_found"] = True
            try:
                lines = [
                    line.strip()
                    for line in port_file.read_text(encoding="utf-8").splitlines()
                    if line.strip()
                ]
                if len(lines) >= 2:
                    report["devtools_port"] = int(lines[0])
                    report["devtools_ws_path"] = lines[1]
            except Exception as e:
                report["violations"].append(f"Error reading DevToolsActivePort: {e}")

        # Status determination
        has_primary = "Profile 26" in report["allowed_profiles_found"]
        if has_primary and report["quarantined_profile_detected"] and not report["violations"]:
            report["status"] = "SAFE"
            report["recommendations"].append(
                "Environment ready: Profile 26 active and Default successfully quarantined."
            )
        elif has_primary and report["violations"]:
            report["status"] = "WARNING"
        else:
            report["status"] = "ERROR"

        return report


def main() -> None:
    """CLI runner for MegiCode SEO Isolation & Quarantine Guard."""
    parser = argparse.ArgumentParser(
        description="MegiCode SEO Isolation & Quarantine Guard CLI"
    )
    parser.add_argument(
        "--check-env",
        action="store_true",
        help="Inspect and verify local Chrome environment",
    )
    parser.add_argument(
        "--validate-url",
        type=str,
        metavar="URL",
        help="Validate a target URL against quarantine rules",
    )
    parser.add_argument(
        "--check-profile",
        type=str,
        metavar="PROFILE_NAME",
        help="Check if a browser profile is allowed",
    )
    parser.add_argument(
        "--json", action="store_true", help="Output results in JSON format"
    )
    parser.add_argument(
        "--local-state",
        type=str,
        metavar="PATH",
        help="Custom path to Local State file",
    )

    args = parser.parse_args()
    guard = IsolationGuard(local_state_path=args.local_state)

    if args.check_env:
        report = guard.verify_environment()
        if args.json:
            print(json.dumps(report, indent=2))
        else:
            print("=== Chrome Environment Isolation Report ===")
            print(f"Status: {report['status']}")
            print(f"Local State Found: {report['local_state_found']} ({report['local_state_path']})")
            print(f"Quarantined Profile (Default) Detected: {report['quarantined_profile_detected']}")
            if report['quarantined_profile_info']:
                q = report['quarantined_profile_info']
                print(f"  -> Quarantined User: {q.get('user_name')} (Gaia: {q.get('gaia_id')}) [BLOCKED]")
            print("Allowed Profiles Detected:")
            for p_dir, p_info in report['allowed_profiles_found'].items():
                print(f"  -> {p_dir} ({p_info.get('role')}): {p_info.get('user_name')}")
            devtools_status = (
                f"ACTIVE (Port {report['devtools_port']})"
                if report['devtools_active_port_found']
                else "INACTIVE"
            )
            print(f"DevTools Remote Debugging: {devtools_status}")
            if report['violations']:
                print(f"Violations: {report['violations']}")
        sys.exit(0 if report['status'] in ('SAFE', 'WARNING') else 1)

    elif args.validate_url:
        target = args.validate_url
        is_safe = guard.validate_target_url(target)
        is_quarantined_domain = guard.is_quarantined_domain(target)
        result = {
            "target_url": target,
            "safe": is_safe,
            "quarantined_domain": is_quarantined_domain,
            "status": "SAFE" if is_safe else "QUARANTINED",
        }
        if args.json:
            print(json.dumps(result, indent=2))
        else:
            print(f"URL: {target}")
            print(f"Status: {result['status']}")
            print(f"Quarantined Domain: {is_quarantined_domain}")
        sys.exit(0 if is_safe else 1)

    elif args.check_profile:
        profile = args.check_profile
        is_allowed = guard.check_browser_profile(profile)
        is_default = profile.strip().lower() == "default"
        result = {
            "profile": profile,
            "allowed": is_allowed,
            "is_quarantined_default": is_default,
            "status": "ALLOWED" if is_allowed else ("QUARANTINED" if is_default else "UNAUTHORIZED"),
        }
        if args.json:
            print(json.dumps(result, indent=2))
        else:
            print(f"Profile: {profile}")
            print(f"Status: {result['status']}")
            print(f"Allowed: {is_allowed}")
        sys.exit(0 if is_allowed else 1)

    else:
        parser.print_help()
        sys.exit(2)


if __name__ == "__main__":
    main()
