"""Pytest configuration and shared fixtures for MegiCode Off-Page SEO test suite."""

from __future__ import annotations

import csv
import json
import os
import re
import urllib.parse
from pathlib import Path
from typing import Any, Dict, Generator, List, Optional

import pytest
import requests

SEO_DIR = Path(__file__).resolve().parent.parent
WORKSPACE_DIR = SEO_DIR.parent
FIXTURES_DIR = Path(__file__).resolve().parent / "fixtures" / "html"


def pytest_addoption(parser: pytest.Parser) -> None:
    parser.addoption(
        "--mock-network",
        action="store_true",
        default=True,
        help="Use deterministic offline fixtures instead of public internet requests",
    )
    parser.addoption(
        "--live-network",
        action="store_true",
        default=False,
        help="Execute real HTTP requests over the public internet",
    )


def pytest_configure(config: pytest.Config) -> None:
    config.addinivalue_line("markers", "tier1: Category-partition functional baseline tests")
    config.addinivalue_line("markers", "tier2: Boundary value analysis & corner case tests")
    config.addinivalue_line("markers", "tier3: Pairwise combinatorial interaction tests")
    config.addinivalue_line("markers", "tier4: Real-world operational workload scenario tests")


def build_mock_response(status_code: int, text: str, url: str) -> requests.Response:
    """Builds a genuine requests.Response object for mock responses."""
    import io
    resp = requests.Response()
    resp.status_code = status_code
    resp._content = text.encode("utf-8")
    resp.url = url
    resp.headers = requests.structures.CaseInsensitiveDict({
        "Content-Type": "text/html; charset=utf-8",
        "Content-Length": str(len(resp._content)),
    })
    resp.raw = io.BytesIO(resp._content)
    return resp


class MockNetworkAdapter(requests.adapters.BaseAdapter):
    """Deterministic offline adapter intercepting HTTP requests and serving verified fixtures."""

    def __init__(self, fixtures_dir: Path) -> None:
        super().__init__()
        self.fixtures_dir = fixtures_dir

    def send(
        self,
        request: requests.PreparedRequest,
        stream: bool = False,
        timeout: Optional[float] = None,
        verify: bool = True,
        cert: Optional[Any] = None,
        proxies: Optional[Dict[str, str]] = None,
    ) -> requests.Response:
        url = request.url or ""
        normalized = url.lower()

        # Map URLs to fixture files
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
            if "/answer/" in normalized or "/what-are" in normalized:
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

        path = self.fixtures_dir / fixture_name
        html_content = ""
        if path.exists():
            html_content = path.read_text(encoding="utf-8")
        else:
            default_path = self.fixtures_dir / "default_canonical.html"
            if default_path.exists():
                html_content = default_path.read_text(encoding="utf-8")
            else:
                html_content = "<html><head><title>MegiCode Test Mock</title></head><body><h1>OK</h1></body></html>"

        # Align canonical tag for specific blog slugs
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

        # Simulate WAF Challenge on Dribbble if requested
        if "dribbble-waf-challenge" in normalized:
            return build_mock_response(202, '<html><script>window.awsWafCookie="challenge";</script></html>', url)

        return build_mock_response(200, html_content, url)

    def close(self) -> None:
        pass


@pytest.fixture(scope="session")
def seo_root() -> Path:
    return SEO_DIR


@pytest.fixture(scope="session")
def workspace_root() -> Path:
    return WORKSPACE_DIR


@pytest.fixture(scope="session")
def profiles_csv_path() -> Path:
    return SEO_DIR / "profiles_master.csv"


@pytest.fixture(scope="session")
def syndication_csv_path() -> Path:
    return SEO_DIR / "syndication_tracker.csv"


@pytest.fixture(scope="session")
def manifest_json_path() -> Path:
    return SEO_DIR / "tracking_manifest.json"


@pytest.fixture(scope="session")
def bios_json_path() -> Path:
    return SEO_DIR / "templates" / "bios.json"


@pytest.fixture(scope="session")
def profiles_data(profiles_csv_path: Path) -> List[Dict[str, str]]:
    with open(profiles_csv_path, "r", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        return list(reader)


@pytest.fixture(scope="session")
def syndication_data(syndication_csv_path: Path) -> List[Dict[str, str]]:
    with open(syndication_csv_path, "r", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        return list(reader)


@pytest.fixture(scope="session")
def manifest_data(manifest_json_path: Path) -> Dict[str, Any]:
    with open(manifest_json_path, "r", encoding="utf-8") as f:
        return json.load(f)


@pytest.fixture(scope="session")
def bios_data(bios_json_path: Path) -> Dict[str, Any]:
    with open(bios_json_path, "r", encoding="utf-8") as f:
        return json.load(f)


@pytest.fixture
def http_session(request: pytest.FixtureRequest) -> Generator[requests.Session, None, None]:
    """Provides an HTTP session with mock network adapter or live requests based on flags."""
    live = request.config.getoption("--live-network", default=False)
    session = requests.Session()

    if not live:
        adapter = MockNetworkAdapter(FIXTURES_DIR)
        session.mount("https://", adapter)
        session.mount("http://", adapter)
    else:
        # Live network retry adapter
        retries = urllib3.util.Retry(total=3, backoff_factor=1.5, status_forcelist=[429, 500, 502, 503, 504], raise_on_status=False)
        adapter = requests.adapters.HTTPAdapter(max_retries=retries)
        session.mount("https://", adapter)
        session.mount("http://", adapter)

    yield session
    session.close()
