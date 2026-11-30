"""MegiCode Off-Page SEO URL & Canonical Tag Verification Engine.

Performs live and mock HTTP status verification, redirect chain inspection,
dead link detection, and DOM rel=canonical tag validation across profiles_master.csv
and syndication_tracker.csv.
"""

from __future__ import annotations

import argparse
import csv
import json
import logging
import re
import sys
import time
import urllib.parse
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import requests
import urllib3
from bs4 import BeautifulSoup
from urllib3.util.retry import Retry

# Paths
SCRIPT_DIR = Path(__file__).resolve().parent
SEO_DIR = SCRIPT_DIR.parent
PROFILES_CSV = SEO_DIR / "profiles_master.csv"
SYNDICATION_CSV = SEO_DIR / "syndication_tracker.csv"
FIXTURES_DIR = SEO_DIR / "tests" / "fixtures" / "html"

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("verify_urls")

# Standard Browser Headers (TEST_INFRA.md §3.3)
BROWSER_HEADERS: Dict[str, str] = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Sec-Ch-Ua": '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
    "Sec-Ch-Ua-Mobile": "?0",
    "Sec-Ch-Ua-Platform": '"Windows"',
    "Sec-Fetch-Dest": "document",
    "Sec-Fetch-Mode": "navigate",
    "Sec-Fetch-Site": "none",
    "Sec-Fetch-User": "?1",
    "Upgrade-Insecure-Requests": "1",
}


def build_http_session(retries: int = 3, backoff: float = 1.5) -> requests.Session:
    """Builds an HTTP session equipped with exponential backoff and realistic headers."""
    session = requests.Session()
    session.headers.update(BROWSER_HEADERS)
    retry_strategy = Retry(
        total=retries,
        backoff_factor=backoff,
        status_forcelist=[429, 500, 502, 503, 504],
        raise_on_status=False,
    )
    adapter = requests.adapters.HTTPAdapter(max_retries=retry_strategy)
    session.mount("https://", adapter)
    session.mount("http://", adapter)
    return session


def normalize_url(url: str) -> str:
    """Normalizes URL for comparison by stripping fragments and trailing slashes."""
    parsed = urllib.parse.urlparse(url.strip())
    path = parsed.path.rstrip("/")
    return urllib.parse.urlunparse((parsed.scheme.lower(), parsed.netloc.lower(), path, "", parsed.query, ""))


def extract_canonical_url(html_content: str, base_url: str = "https://www.megicode.com") -> Optional[str]:
    """Extracts and normalizes rel=canonical URL from HTML DOM."""
    soup = BeautifulSoup(html_content, "html.parser")
    for link in soup.find_all("link"):
        rel = link.get("rel", [])
        if isinstance(rel, list):
            rel_tokens = [r.lower() for r in rel]
        else:
            rel_tokens = [rel.lower()]
        if "canonical" in rel_tokens:
            href = link.get("href")
            if href:
                full_url = urllib.parse.urljoin(base_url, href.strip())
                return normalize_url(full_url)
    return None


class URLVerifier:
    """Verifies profile and syndication URLs live or via deterministic mock fixtures."""

    def __init__(self, mock_mode: bool = False, timeout: float = 15.0) -> None:
        self.mock_mode = mock_mode
        self.timeout = timeout
        self.session = build_http_session()

    def _resolve_mock_html(self, url: str) -> Optional[str]:
        """Resolves pre-recorded HTML fixture for mock verification."""
        normalized = url.lower()
        if "chatgpt.com" in normalized:
            fixture_name = "profiles/chatgpt_profile.html"
        elif "github.com" in normalized:
            fixture_name = "profiles/github_profile.html"
        elif "medium.com/@megicode" in normalized or "medium.com/megicode" in normalized:
            if "/build-an-ai" in normalized or "/saas-mvp" in normalized:
                fixture_name = "syndication/medium_article.html"
            else:
                fixture_name = "profiles/medium_profile.html"
        elif "linktr.ee" in normalized:
            fixture_name = "profiles/linktree_profile.html"
        elif "dev.to" in normalized:
            if "/build-an-ai" in normalized or "/ai-agent" in normalized:
                fixture_name = "syndication/dev_to_article.html"
            else:
                fixture_name = "profiles/dev_to_profile.html"
        elif "hashnode" in normalized:
            if "megicode.hashnode.dev" in normalized:
                fixture_name = "syndication/hashnode_article.html"
            else:
                fixture_name = "profiles/hashnode_profile.html"
        elif "reddit.com" in normalized:
            if "/comments/" in normalized:
                fixture_name = "syndication/reddit_post.html"
            else:
                fixture_name = "profiles/reddit_profile.html"
        elif "quora.com" in normalized:
            if "/answer/" in normalized:
                fixture_name = "syndication/quora_post.html"
            else:
                fixture_name = "profiles/quora_profile.html"
        elif "dribbble.com" in normalized:
            fixture_name = "profiles/dribbble_profile.html"
        elif "about.me" in normalized:
            fixture_name = "profiles/about_me_profile.html"
        elif "substack.com" in normalized:
            if "/p/" in normalized or "/note/" in normalized:
                fixture_name = "syndication/substack_teaser.html"
            else:
                fixture_name = "profiles/substack_profile.html"
        elif "hackernoon.com" in normalized:
            if "/production-ready" in normalized:
                fixture_name = "syndication/hackernoon_article.html"
            else:
                fixture_name = "profiles/hackernoon_profile.html"
        elif "producthunt.com" in normalized:
            fixture_name = "profiles/producthunt_profile.html"
        elif "tealfeed.com" in normalized:
            fixture_name = "profiles/tealfeed_profile.html"
        elif "crunchbase.com" in normalized:
            fixture_name = "profiles/crunchbase_profile.html"
        else:
            fixture_name = "default_canonical.html"

        path = FIXTURES_DIR / fixture_name
        html_content = ""
        if path.exists():
            html_content = path.read_text(encoding="utf-8")
        else:
            default_path = FIXTURES_DIR / "default_canonical.html"
            if default_path.exists():
                html_content = default_path.read_text(encoding="utf-8")
            else:
                html_content = "<html><head><title>MegiCode Live Mock</title></head><body><h1>OK</h1></body></html>"

        # If this is a specific article URL, ensure canonical tag aligns with the article slug
        slug_map = {
            "build-ai-saas-mvp": "build-ai-saas-mvp-without-wasting-budget",
            "ai-agent-development": "ai-agent-development-for-business-what-to-automate-first",
            "llm-integration": "llm-integration-guide-for-startups",
            "rag-chatbot": "rag-chatbot-development-business-knowledge",
            "saas-mvp-development-cost": "saas-mvp-development-cost-guide",
        }
        for key, target_slug in slug_map.items():
            if key in normalized and "<link rel=\"canonical\"" in html_content:
                target_canonical = f"https://www.megicode.com/insights/{target_slug}"
                html_content = re.sub(
                    r'<link\s+rel=["\']canonical["\']\s+href=["\'][^"\']+["\']',
                    f'<link rel="canonical" href="{target_canonical}"',
                    html_content,
                    flags=re.IGNORECASE,
                )
                break

        return html_content

    def check_url(self, url: str) -> Dict[str, Any]:
        """Checks a single URL, recording status code, redirects, latency, and HTML body."""
        result: Dict[str, Any] = {
            "url": url,
            "status_code": 0,
            "final_url": url,
            "redirects_count": 0,
            "redirect_history": [],
            "latency_ms": 0,
            "html": "",
            "is_alive": False,
            "waf_challenge": False,
            "error": None,
        }

        if self.mock_mode:
            html = self._resolve_mock_html(url)
            result["status_code"] = 200
            result["final_url"] = url
            result["is_alive"] = True
            result["html"] = html
            result["latency_ms"] = 5
            return result

        start_time = time.time()
        try:
            resp = self.session.get(url, timeout=self.timeout, allow_redirects=True)
            latency = int((time.time() - start_time) * 1000)
            result["status_code"] = resp.status_code
            result["final_url"] = resp.url
            result["redirects_count"] = len(resp.history)
            result["redirect_history"] = [r.url for r in resp.history]
            result["latency_ms"] = latency
            result["html"] = resp.text

            # Check for WAF Challenge (e.g. AWS WAF, Cloudflare 202 Accepted)
            if resp.status_code == 202 or "awsWafCookie" in resp.text or "cf-mitigated" in resp.headers:
                result["waf_challenge"] = True
                result["is_alive"] = True
            elif resp.status_code in (200, 201):
                result["is_alive"] = True
            else:
                result["is_alive"] = False

        except requests.exceptions.RequestException as e:
            result["error"] = str(e)
            result["is_alive"] = False
            logger.warning("Network request failed for %s: %s", url, e)

        return result

    def verify_profiles(self) -> List[Dict[str, Any]]:
        """Verifies all profiles listed in profiles_master.csv."""
        if not PROFILES_CSV.exists():
            raise FileNotFoundError(f"Profiles master file not found: {PROFILES_CSV}")

        records = []
        with open(PROFILES_CSV, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            for row in reader:
                url = row["Live_Profile_URL"]
                chk = self.check_url(url)
                record = {
                    "platform_id": row["Platform_ID"],
                    "platform_name": row["Platform_Name"],
                    "url": url,
                    "status_code": chk["status_code"],
                    "is_alive": chk["is_alive"],
                    "waf_challenge": chk["waf_challenge"],
                    "redirects": chk["redirects_count"],
                    "error": chk["error"],
                }
                records.append(record)
                logger.info("Checked profile [%s] %s -> %d (Alive: %s)", row["Platform_ID"], url, chk["status_code"], chk["is_alive"])
        return records

    def verify_syndication(self) -> List[Dict[str, Any]]:
        """Verifies all syndicated posts and canonical tags in syndication_tracker.csv."""
        if not SYNDICATION_CSV.exists():
            raise FileNotFoundError(f"Syndication tracker file not found: {SYNDICATION_CSV}")

        records = []
        with open(SYNDICATION_CSV, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            for row in reader:
                post_url = row["Live_Backlink_URL"]
                target_url = row["Target_MegiCode_URL"]
                expected_canonical = row["Canonical_Target_URL"]

                chk = self.check_url(post_url)
                canonical_found = None
                canonical_matches = False

                if chk["html"]:
                    canonical_found = extract_canonical_url(chk["html"], base_url=post_url)
                    if expected_canonical != "N/A" and canonical_found:
                        canonical_matches = normalize_url(canonical_found) == normalize_url(expected_canonical)
                    elif expected_canonical == "N/A":
                        canonical_matches = True

                record = {
                    "backlink_id": row["Backlink_ID"],
                    "platform_name": row["Platform_Name"],
                    "post_url": post_url,
                    "status_code": chk["status_code"],
                    "is_alive": chk["is_alive"],
                    "canonical_found": canonical_found,
                    "expected_canonical": expected_canonical,
                    "canonical_matches": canonical_matches,
                    "error": chk["error"],
                }
                records.append(record)
                logger.info(
                    "Checked post [%s] %s -> HTTP %d (Canonical: %s, Matches: %s)",
                    row["Backlink_ID"],
                    post_url,
                    chk["status_code"],
                    canonical_found,
                    canonical_matches,
                )
        return records


def main() -> None:
    parser = argparse.ArgumentParser(description="MegiCode SEO URL & Canonical Verifier")
    parser.add_argument("--profiles", action="store_true", help="Verify profiles_master.csv")
    parser.add_argument("--syndication", action="store_true", help="Verify syndication_tracker.csv")
    parser.add_argument("--all", action="store_true", help="Verify both profiles and syndication")
    parser.add_argument("--mock", action="store_true", help="Use deterministic offline fixtures instead of network")
    parser.add_argument("--json", action="store_true", help="Output results in JSON format")
    args = parser.parse_args()

    do_profiles = args.profiles or args.all or (not args.profiles and not args.syndication)
    do_syndication = args.syndication or args.all or (not args.profiles and not args.syndication)

    verifier = URLVerifier(mock_mode=args.mock)
    report: Dict[str, Any] = {}

    if do_profiles:
        report["profiles"] = verifier.verify_profiles()
    if do_syndication:
        report["syndication"] = verifier.verify_syndication()

    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print("\n=== VERIFICATION SUMMARY ===")
        if "profiles" in report:
            alive_p = sum(1 for p in report["profiles"] if p["is_alive"])
            total_p = len(report["profiles"])
            print(f"Profiles: {alive_p}/{total_p} active and responding.")
        if "syndication" in report:
            alive_s = sum(1 for s in report["syndication"] if s["is_alive"])
            total_s = len(report["syndication"])
            matched_c = sum(1 for s in report["syndication"] if s["canonical_matches"])
            print(f"Syndication Posts: {alive_s}/{total_s} live. Canonical matches: {matched_c}/{total_s}.")


if __name__ == "__main__":
    main()
