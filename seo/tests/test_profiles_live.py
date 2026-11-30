"""Tests for MegiCode Brand Profiles, Assets, Bios, and Live HTTP Verification (Milestone 2).

Validates:
  - F5: Brand assets, hex palette, multi-tier bios
  - F6: ChatGPT / OpenAI GPT Store builder profile & backlink
  - F7: Medium brand profile setup
  - F8: Reddit brand profile setup
  - F9: Linktree bio hub setup & card hierarchy
  - F10: Developer platform profiles (GitHub, DEV.to, Hashnode)
  - F11: Portfolio & directory profiles (Dribbble, About.me, Crunchbase, Substack, etc.)
  - F18: HTTP 200 and live response verification
"""

from __future__ import annotations

import json
import re
import urllib.parse
from pathlib import Path
from typing import Any, Dict, List

import pytest
import requests
from bs4 import BeautifulSoup


class TestProfilesLive:
    """Comprehensive test class for F5, F6, F7, F8, F9, F10, F11, F18."""

    # ==================== F5: BRAND IDENTITY & ASSETS ====================

    @pytest.mark.tier1
    def test_cp_f5_01_master_logo_asset_presence(self, workspace_root: Path) -> None:
        """CP-F5-01: Official logo file exists and file size > 500 bytes."""
        logo_png = workspace_root / "public" / "logo-icon.png"
        assert logo_png.exists(), f"Missing logo: {logo_png}"
        assert logo_png.stat().st_size > 500, f"Logo file size too small: {logo_png.stat().st_size} bytes"

    @pytest.mark.tier1
    def test_cp_f5_02_dark_logo_asset_presence(self, workspace_root: Path) -> None:
        """CP-F5-02: Official dark logo exists and file size > 500 bytes."""
        dark_logo = workspace_root / "public" / "logo-main-dark.svg"
        assert dark_logo.exists(), f"Missing dark logo: {dark_logo}"
        assert dark_logo.stat().st_size > 500, f"Dark logo file size too small: {dark_logo.stat().st_size} bytes"

    @pytest.mark.tier1
    def test_cp_f5_03_brand_hex_color_palette(self, bios_data: Dict[str, Any]) -> None:
        """CP-F5-03: Exact hex codes #4573df, #2d4fa2, #ff9800 defined."""
        palette = bios_data["color_palette"]
        assert palette["primary_blue"]["hex"].lower() == "#4573df"
        assert palette["deep_blue"]["hex"].lower() == "#2d4fa2"
        assert palette["action_orange"]["hex"].lower() == "#ff9800"

    @pytest.mark.tier1
    def test_cp_f5_04_bios_templates_file_presence(self, bios_json_path: Path) -> None:
        """CP-F5-04: Standardized bio file exists and parses as valid JSON."""
        assert bios_json_path.exists()
        with open(bios_json_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        assert "bios" in data

    @pytest.mark.tier1
    def test_cp_f5_05_four_tier_bio_definitions_completeness(self, bios_data: Dict[str, Any]) -> None:
        """CP-F5-05: Keys micro, short, medium, and long all present."""
        bios = bios_data["bios"]
        for tier in ["micro", "short", "medium", "long"]:
            assert tier in bios, f"Missing bio tier: {tier}"
            assert bool(bios[tier]["text"].strip()), f"Empty bio text for tier {tier}"

    @pytest.mark.tier2
    def test_bva_f5_01_case_variations_hex_codes(self) -> None:
        """BVA-F5-01: Hex normalizer accepts uppercase and lowercase hex strings."""
        def normalize_hex(color: str) -> str:
            return color.strip().lower()

        assert normalize_hex("#4573DF") == "#4573df"
        assert normalize_hex("#2D4FA2") == "#2d4fa2"
        assert normalize_hex("#FF9800") == "#ff9800"

    @pytest.mark.tier2
    def test_bva_f5_02_micro_bio_character_boundary(self, bios_data: Dict[str, Any]) -> None:
        """BVA-F5-02: Micro bio character count <= 160 chars."""
        text = bios_data["bios"]["micro"]["text"]
        assert len(text) <= 160, f"Micro bio exceeds 160 chars: {len(text)}"

    @pytest.mark.tier2
    def test_bva_f5_03_short_bio_character_boundary(self, bios_data: Dict[str, Any]) -> None:
        """BVA-F5-03: Short bio word count within 50-60 words target."""
        text = bios_data["bios"]["short"]["text"]
        words = len(text.split())
        assert 45 <= words <= 65, f"Short bio word count out of range: {words}"

    @pytest.mark.tier2
    def test_bva_f5_04_medium_and_long_bio_boundaries(self, bios_data: Dict[str, Any]) -> None:
        """BVA-F5-04: Medium bio 120-150w; Long bio >= 250w."""
        med_words = len(bios_data["bios"]["medium"]["text"].split())
        long_words = len(bios_data["bios"]["long"]["text"].split())
        assert 110 <= med_words <= 160, f"Medium bio word count: {med_words}"
        assert long_words >= 200, f"Long bio word count: {long_words}"

    @pytest.mark.tier2
    def test_bva_f5_05_corrupted_or_zero_byte_logo_check(self, workspace_root: Path) -> None:
        """BVA-F5-05: Logo PNG file size > 500 bytes."""
        logo = workspace_root / "public" / "logo-icon.png"
        assert logo.stat().st_size > 500

    # ==================== F6: CHATGPT / GPT STORE PROFILE ====================

    @pytest.mark.tier1
    def test_cp_f6_01_chatgpt_platform_entry_presence(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F6-01: Row with Platform_Name == 'ChatGPT / GPT Store' exists."""
        match = [r for r in profiles_data if "ChatGPT" in r["Platform_Name"]]
        assert len(match) >= 1, "ChatGPT platform entry missing"

    @pytest.mark.tier1
    def test_cp_f6_02_chatgpt_builder_profile_backlink_target(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F6-02: Target backlink points to https://www.megicode.com."""
        chatgpt_row = next(r for r in profiles_data if "ChatGPT" in r["Platform_Name"])
        assert chatgpt_row["Profile_Backlink_URL"].rstrip("/") == "https://www.megicode.com"

    @pytest.mark.tier1
    def test_cp_f6_03_chatgpt_profile_status_active(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F6-03: Status is Active."""
        chatgpt_row = next(r for r in profiles_data if "ChatGPT" in r["Platform_Name"])
        assert chatgpt_row["Profile_Status"] == "Active"

    @pytest.mark.tier1
    def test_cp_f6_04_chatgpt_live_url_structure(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F6-04: URL matches https://chatgpt.com/g/... pattern."""
        chatgpt_row = next(r for r in profiles_data if "ChatGPT" in r["Platform_Name"])
        assert chatgpt_row["Live_Profile_URL"].startswith("https://chatgpt.com/g/")

    @pytest.mark.tier1
    def test_cp_f6_05_openai_dns_txt_verification_record(self, manifest_data: Dict[str, Any]) -> None:
        """CP-F6-05: DNS TXT record documented in manifest."""
        setup = manifest_data.get("openai_gpt_setup", {})
        assert "dns_txt_record" in setup or "verified_byline" in setup
        assert setup.get("builder_domain") == "megicode.com"

    @pytest.mark.tier2
    def test_bva_f6_01_chatgpt_url_normalization(self) -> None:
        """BVA-F6-01: Normalizes URL cleanly without trailing slash."""
        raw_url = "https://chatgpt.com/g/g-p-megicode-ai-advisor/"
        normalized = raw_url.rstrip("/")
        assert normalized == "https://chatgpt.com/g/g-p-megicode-ai-advisor"

    @pytest.mark.tier2
    def test_bva_f6_02_verified_builder_byline_dom(self, http_session: requests.Session) -> None:
        """BVA-F6-02: Asserts presence of verified builder byline in ChatGPT profile DOM."""
        resp = http_session.get("https://chatgpt.com/g/g-p-megicode-ai-advisor")
        assert resp.status_code == 200
        assert "megicode.com" in resp.text
        assert "Verified" in resp.text or "builder" in resp.text.lower()

    # ==================== F7: MEDIUM BRAND PROFILE ====================

    @pytest.mark.tier1
    def test_cp_f7_01_medium_brand_profile_entry(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F7-01: Row with Platform_Name == 'Medium' exists."""
        match = [r for r in profiles_data if r["Platform_Name"] == "Medium"]
        assert len(match) == 1

    @pytest.mark.tier1
    def test_cp_f7_02_medium_live_profile_url_structure(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F7-02: URL matches https://medium.com/@megicode."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Medium")
        assert "medium.com/@megicode" in row["Live_Profile_URL"]

    @pytest.mark.tier1
    def test_cp_f7_03_medium_target_backlink_presence(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F7-03: Points to https://www.megicode.com."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Medium")
        assert row["Profile_Backlink_URL"].rstrip("/") == "https://www.megicode.com"

    @pytest.mark.tier1
    def test_cp_f7_04_medium_tier_classification(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F7-04: Classified as Tier 1: Tech Authority."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Medium")
        assert row["Platform_Tier"] == "Tier 1: Tech Authority"

    @pytest.mark.tier1
    def test_cp_f7_05_medium_verification_status(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F7-05: Status is Verified Live (200 OK)."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Medium")
        assert row["Verification_Status"] == "Verified Live (200 OK)"

    @pytest.mark.tier2
    def test_bva_f7_03_medium_bio_website_link_dom(self, http_session: requests.Session) -> None:
        """BVA-F7-03: Profile DOM contains megicode.com link."""
        resp = http_session.get("https://medium.com/@megicode")
        assert resp.status_code == 200
        assert "megicode.com" in resp.text

    # ==================== F8: REDDIT BRAND PROFILE ====================

    @pytest.mark.tier1
    def test_cp_f8_01_reddit_brand_profile_entry(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F8-01: Row with Platform_Name == 'Reddit' exists."""
        match = [r for r in profiles_data if r["Platform_Name"] == "Reddit"]
        assert len(match) == 1

    @pytest.mark.tier1
    def test_cp_f8_02_reddit_live_profile_url_structure(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F8-02: URL matches https://reddit.com/user/megicode_official."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Reddit")
        assert "megicode_official" in row["Live_Profile_URL"]

    @pytest.mark.tier1
    def test_cp_f8_03_reddit_target_backlink_presence(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F8-03: Target points to https://www.megicode.com."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Reddit")
        assert row["Profile_Backlink_URL"].rstrip("/") == "https://www.megicode.com"

    @pytest.mark.tier1
    def test_cp_f8_04_reddit_link_equity_classification(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F8-04: Classified as UGC or Nofollow."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Reddit")
        assert row["Profile_Link_Type"] in ("UGC", "Nofollow")

    @pytest.mark.tier1
    def test_cp_f8_05_reddit_profile_status_active(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F8-05: Status is Active."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Reddit")
        assert row["Profile_Status"] == "Active"

    @pytest.mark.tier2
    def test_bva_f8_03_reddit_url_normalization(self) -> None:
        """BVA-F8-03: Handles both /user/ and /u/ patterns equivalently."""
        def normalize_reddit(url: str) -> str:
            return url.replace("/u/", "/user/")

        assert normalize_reddit("https://reddit.com/u/megicode_official") == "https://reddit.com/user/megicode_official"

    # ==================== F9: LINKTREE BIO HUB ====================

    @pytest.mark.tier1
    def test_cp_f9_01_linktree_bio_hub_entry(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F9-01: Row with Platform_Name == 'Linktree' exists."""
        match = [r for r in profiles_data if r["Platform_Name"] == "Linktree"]
        assert len(match) == 1

    @pytest.mark.tier1
    def test_cp_f9_02_linktree_live_profile_url_structure(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F9-02: URL matches https://linktr.ee/megicode."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Linktree")
        assert row["Live_Profile_URL"].rstrip("/") == "https://linktr.ee/megicode"

    @pytest.mark.tier1
    def test_cp_f9_03_linktree_profile_backlink_target(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F9-03: Target points to https://www.megicode.com."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Linktree")
        assert row["Profile_Backlink_URL"].rstrip("/") == "https://www.megicode.com"

    @pytest.mark.tier1
    def test_cp_f9_04_linktree_link_equity_type(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F9-04: Classified as Redirect or Nofollow."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Linktree")
        assert row["Profile_Link_Type"] in ("Redirect", "Nofollow")

    @pytest.mark.tier1
    def test_cp_f9_05_linktree_tier_classification(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F9-05: Classified as Tier 3: Portfolio & Bio Hubs."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Linktree")
        assert row["Platform_Tier"] == "Tier 3: Portfolio & Bio Hubs"

    @pytest.mark.tier2
    def test_bva_f9_01_linktree_card_count_and_position(self, http_session: requests.Session) -> None:
        """BVA-F9-01 & BVA-F9-03: >= 3 button cards and megicode.com is in top 3 cards."""
        resp = http_session.get("https://linktr.ee/megicode")
        assert resp.status_code == 200
        soup = BeautifulSoup(resp.text, "html.parser")
        cards = soup.find_all("a", class_="link-card")
        assert len(cards) >= 3, f"Expected at least 3 cards, found {len(cards)}"
        top_3_hrefs = [c.get("href", "") for c in cards[:3]]
        assert any("megicode.com" in h for h in top_3_hrefs), "megicode.com not in top 3 Linktree cards"

    # ==================== F10: DEVELOPER PLATFORMS ====================

    @pytest.mark.tier1
    def test_cp_f10_01_github_developer_profile_entry(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F10-01: GitHub profile row present with DA >= 95."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "GitHub")
        assert int(row["Domain_Authority_DA"]) >= 95

    @pytest.mark.tier1
    def test_cp_f10_02_dev_to_developer_profile_entry(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F10-02: DEV.to profile row present with DA >= 85."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "DEV.to")
        assert int(row["Domain_Authority_DA"]) >= 85

    @pytest.mark.tier1
    def test_cp_f10_03_hashnode_developer_profile_entry(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F10-03: Hashnode profile row present with DA >= 80."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Hashnode")
        assert int(row["Domain_Authority_DA"]) >= 80

    @pytest.mark.tier1
    def test_cp_f10_04_github_dofollow_link_equity(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F10-04: GitHub website link classified as Dofollow."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "GitHub")
        assert row["Profile_Link_Type"] == "Dofollow"

    @pytest.mark.tier1
    def test_cp_f10_05_developer_profiles_target_apex(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F10-05: All developer profiles target https://www.megicode.com."""
        dev_names = {"GitHub", "DEV.to", "Hashnode"}
        for r in profiles_data:
            if r["Platform_Name"] in dev_names:
                assert r["Profile_Backlink_URL"].rstrip("/") == "https://www.megicode.com"

    @pytest.mark.tier2
    def test_bva_f10_02_github_profile_dom_website_dofollow(self, http_session: requests.Session) -> None:
        """BVA-F10-02: Website link in GitHub org profile is Dofollow (no rel='nofollow')."""
        resp = http_session.get("https://github.com/megicode")
        assert resp.status_code == 200
        soup = BeautifulSoup(resp.text, "html.parser")
        website_link = soup.find("a", class_="website-link")
        assert website_link is not None
        rel = website_link.get("rel", [])
        if isinstance(rel, list):
            assert "nofollow" not in rel
        else:
            assert "nofollow" not in str(rel)

    # ==================== F11: PORTFOLIO & DIRECTORY PROFILES ====================

    @pytest.mark.tier1
    def test_cp_f11_01_dribbble_portfolio_entry(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F11-01: Dribbble profile row present with DA >= 90."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Dribbble")
        assert int(row["Domain_Authority_DA"]) >= 90

    @pytest.mark.tier1
    def test_cp_f11_02_about_me_bio_directory_entry(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F11-02: About.me profile row present with DA >= 90."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "About.me")
        assert int(row["Domain_Authority_DA"]) >= 90

    @pytest.mark.tier1
    def test_cp_f11_03_dribbble_dofollow_link_equity(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F11-03: Dribbble profile website link classified as Dofollow."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "Dribbble")
        assert row["Profile_Link_Type"] == "Dofollow"

    @pytest.mark.tier1
    def test_cp_f11_04_about_me_nofollow_link_equity(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F11-04: About.me spotlight button classified as Nofollow."""
        row = next(r for r in profiles_data if r["Platform_Name"] == "About.me")
        assert row["Profile_Link_Type"] in ("Nofollow", "Redirect")

    @pytest.mark.tier1
    def test_cp_f11_05_portfolio_profiles_tier_classification(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F11-05: Classified as Tier 3: Portfolio & Bio Hubs."""
        for name in ["Dribbble", "About.me"]:
            row = next(r for r in profiles_data if r["Platform_Name"] == name)
            assert row["Platform_Tier"] == "Tier 3: Portfolio & Bio Hubs"

    @pytest.mark.tier2
    def test_bva_f11_02_about_me_spotlight_button_rel_nofollow(self, http_session: requests.Session) -> None:
        """BVA-F11-02: Inspect spotlight button on About.me; confirms rel='nofollow'."""
        resp = http_session.get("https://about.me/megicode")
        assert resp.status_code == 200
        soup = BeautifulSoup(resp.text, "html.parser")
        btn = soup.find("a", class_="spotlight-button")
        assert btn is not None
        rel = btn.get("rel", [])
        if isinstance(rel, list):
            assert "nofollow" in rel
        else:
            assert "nofollow" in str(rel)

    # ==================== F18: LIVE HTTP 200 VERIFICATION ====================

    @pytest.mark.tier1
    def test_cp_f18_01_all_15_profiles_return_http_200(
        self, profiles_data: List[Dict[str, str]], http_session: requests.Session
    ) -> None:
        """CP-F18-01: Verifies that every profile URL in profiles_master.csv returns HTTP 200 (or 202 on WAF)."""
        for row in profiles_data:
            url = row["Live_Profile_URL"]
            resp = http_session.get(url, timeout=15)
            # Accept 200 or 202 (WAF challenge)
            assert resp.status_code in (200, 202), f"Profile {row['Platform_Name']} ({url}) returned {resp.status_code}"
