"""Tests for Content Syndication, rel=canonical Tags, Teaser Word Counts, and Anchor Text Distribution (Milestone 3).

Validates:
  - F2: Mathematical anchor text model (40/30/20/10), spam limits, non-generic anchors
  - F3: Dual-track syndication protocol (Native rel=canonical vs Executive Teaser)
  - F12: DEV.to & Hashnode blog post syndication
  - F13: Medium story syndication & custom canonical
  - F14: Substack & Reddit executive teasers (300-450 words, proof citations)
  - F19: DOM <link rel="canonical"> parsing, casing, attribute order, query/fragment stripping
  - F20: Proof anchors (The Aesthetics Place, CampusAxis) and forensic compliance
"""

from __future__ import annotations

import html
import re
import urllib.parse
from pathlib import Path
from typing import Any, Dict, List

import pytest
import requests
from bs4 import BeautifulSoup

from automation.verify_urls import extract_canonical_url, normalize_url


class TestCanonicals:
    """Comprehensive test class for F2, F3, F12, F13, F14, F19, F20."""

    # ==================== F2: ANCHOR TEXT DISTRIBUTION ====================

    @pytest.mark.tier1
    def test_cp_f2_01_non_empty_anchor_text(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F2-01: No empty strings, nulls, or pure whitespace in anchor text."""
        for row in syndication_data:
            anchor = row["Anchor_Text"].strip()
            assert bool(anchor), f"Empty anchor text in post {row['Backlink_ID']}"
            assert len(anchor) > 2, f"Anchor text too short in post {row['Backlink_ID']}: '{anchor}'"

    @pytest.mark.tier1
    def test_cp_f2_02_anchor_category_classification_enum(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F2-02: Values strictly in {'Brand', 'Contextual', 'Natural CTA', 'Exact Match'}."""
        allowed = {"Brand", "Contextual", "Natural CTA", "Exact Match"}
        for row in syndication_data:
            cat = row["Anchor_Category"]
            assert cat in allowed, f"Invalid Anchor_Category '{cat}' in post {row['Backlink_ID']}"

    @pytest.mark.tier1
    def test_cp_f2_03_exact_match_spam_safety_cap(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F2-03: Exact Match category <= 15% of total links (target 10%)."""
        total = len(syndication_data)
        exact_count = sum(1 for r in syndication_data if r["Anchor_Category"] == "Exact Match")
        ratio = exact_count / total
        assert ratio <= 0.15, f"Exact Match ratio {ratio:.1%} exceeds 15% safety cap"

    @pytest.mark.tier1
    def test_cp_f2_04_brand_and_contextual_dominance_ratio(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F2-04: Brand + Contextual anchors >= 60% of total links (target 70%)."""
        total = len(syndication_data)
        brand_ctx_count = sum(1 for r in syndication_data if r["Anchor_Category"] in ("Brand", "Contextual"))
        ratio = brand_ctx_count / total
        assert ratio >= 0.60, f"Brand + Contextual ratio {ratio:.1%} below 60% threshold"

    @pytest.mark.tier1
    def test_cp_f2_05_prohibition_of_generic_dummy_anchors(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F2-05: Zero occurrences of naked generic phrases like 'click here' or 'link'."""
        generic_phrases = {"click here", "link", "here", "website", "read more"}
        for row in syndication_data:
            anchor_lower = row["Anchor_Text"].strip().lower()
            assert anchor_lower not in generic_phrases, f"Prohibited generic anchor '{anchor_lower}' in {row['Backlink_ID']}"

    @pytest.mark.tier2
    def test_bva_f2_01_single_character_anchor_boundary(self) -> None:
        """BVA-F2-01: Anchor text must be > 2 characters."""
        def validate_anchor(text: str) -> bool:
            return len(text.strip()) > 2

        assert validate_anchor(">") is False
        assert validate_anchor("AI") is False
        assert validate_anchor("MegiCode") is True

    @pytest.mark.tier2
    def test_bva_f2_02_excessively_long_anchor_boundary(self) -> None:
        """BVA-F2-02: Flags warning/failure if anchor text > 120 characters."""
        def validate_anchor_length(text: str) -> bool:
            return 3 <= len(text.strip()) <= 120

        assert validate_anchor_length("A" * 121) is False
        assert validate_anchor_length("A" * 80) is True

    @pytest.mark.tier2
    def test_bva_f2_03_html_entities_in_anchor(self) -> None:
        """BVA-F2-03: Decodes HTML entities cleanly."""
        raw = "MegiCode &amp; AI Development"
        decoded = html.unescape(raw)
        assert decoded == "MegiCode & AI Development"

    @pytest.mark.tier2
    def test_bva_f2_04_emoji_handling_in_anchor(self) -> None:
        """BVA-F2-04: Handles emojis without encoding crashes or corruptions."""
        anchor = "MegiCode AI SaaS Guide 🚀"
        encoded = anchor.encode("utf-8")
        assert encoded.decode("utf-8") == anchor

    # ==================== F3: DUAL-TRACK CANONICAL PROTOCOLS ====================

    @pytest.mark.tier1
    def test_cp_f3_01_dual_track_syndication_classification(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F3-01: Values strictly in valid syndication type enums."""
        valid_types = {
            "Full Canonical Cross-Post",
            "Executive Teaser",
            "Community Q&A",
            "AI Knowledge Citation",
            "Profile Bio Link",
        }
        for row in syndication_data:
            assert row["Syndication_Type"] in valid_types, f"Invalid Syndication_Type '{row['Syndication_Type']}'"

    @pytest.mark.tier1
    def test_cp_f3_02_type_a_platforms_canonical_support(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F3-02: DEV.to, Hashnode, Medium have Canonical_Tag_Verified == 'Yes (rel=canonical verified)'."""
        type_a_platforms = {"DEV.to", "Hashnode", "Medium", "HackerNoon"}
        for row in syndication_data:
            if row["Platform_Name"] in type_a_platforms:
                assert row["Canonical_Tag_Verified"] == "Yes (rel=canonical verified)", (
                    f"Platform {row['Platform_Name']} missing verified canonical flag"
                )

    @pytest.mark.tier1
    def test_cp_f3_03_type_b_platforms_teaser_attribution(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F3-03: Substack, Reddit have Canonical_Tag_Verified == 'No (Teaser)'."""
        type_b_platforms = {"Substack", "Reddit", "Quora", "Tealfeed"}
        for row in syndication_data:
            if row["Platform_Name"] in type_b_platforms:
                assert row["Canonical_Tag_Verified"] == "No (Teaser)", (
                    f"Platform {row['Platform_Name']} must have 'No (Teaser)'"
                )

    @pytest.mark.tier1
    def test_cp_f3_04_canonical_target_apex_domain(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F3-04: Non-N/A canonical URLs start with https://www.megicode.com/."""
        for row in syndication_data:
            canonical = row["Canonical_Target_URL"]
            if canonical != "N/A":
                assert canonical.startswith("https://www.megicode.com/"), f"Bad canonical target: {canonical}"

    @pytest.mark.tier1
    def test_cp_f3_05_syndication_blueprint_templates_exist(self, seo_root: Path) -> None:
        """CP-F3-05: Teaser blueprint file exists and contains syndication directives."""
        teasers_file = seo_root / "templates" / "teaser_templates.md"
        assert teasers_file.exists()
        content = teasers_file.read_text(encoding="utf-8")
        assert "300–400 word" in content or "300-400" in content
        assert "Executive Teasers" in content

    @pytest.mark.tier2
    def test_bva_f3_01_missing_protocol_in_canonical(self) -> None:
        """BVA-F3-01: Rejects canonical URL without https://."""
        def is_valid_canonical(url: str) -> bool:
            return url.startswith("https://www.megicode.com/")

        assert is_valid_canonical("www.megicode.com/insights/slug") is False
        assert is_valid_canonical("http://www.megicode.com/insights/slug") is False
        assert is_valid_canonical("https://www.megicode.com/insights/slug") is True

    @pytest.mark.tier2
    def test_bva_f3_04_trailing_slash_normalization(self) -> None:
        """BVA-F3-04: Normalizes trailing slashes before equality comparison."""
        u1 = "https://www.megicode.com/insights/slug/"
        u2 = "https://www.megicode.com/insights/slug"
        assert normalize_url(u1) == normalize_url(u2)

    @pytest.mark.tier2
    def test_bva_f3_05_multiple_rel_tokens_in_link_tag(self) -> None:
        """BVA-F3-05: BeautifulSoup checks 'canonical' in space-separated rel tokens."""
        raw_html = '<link rel="canonical alternate" href="https://www.megicode.com/insights/slug" />'
        extracted = extract_canonical_url(raw_html)
        assert extracted == "https://www.megicode.com/insights/slug"

    # ==================== F12: BLOG POST CANONICAL SYNDICATION ====================

    @pytest.mark.tier1
    def test_cp_f12_01_dev_to_blog_syndication_entries(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F12-01: At least 1 entry for DEV.to syndication."""
        matches = [r for r in syndication_data if r["Platform_Name"] == "DEV.to"]
        assert len(matches) >= 1

    @pytest.mark.tier1
    def test_cp_f12_02_hashnode_blog_syndication_entries(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F12-02: At least 1 entry for Hashnode syndication."""
        matches = [r for r in syndication_data if r["Platform_Name"] == "Hashnode"]
        assert len(matches) >= 1

    @pytest.mark.tier1
    def test_cp_f12_04_source_blog_slug_references_local_blogs(
        self, syndication_data: List[Dict[str, str]], workspace_root: Path
    ) -> None:
        """CP-F12-04: Source blog slug matches actual markdown file in content/blog-source/blogs/."""
        blogs_dir = workspace_root / "content" / "blog-source" / "blogs"
        assert blogs_dir.exists()
        existing_stems = {f.stem for f in blogs_dir.glob("*.md")}
        for row in syndication_data:
            slug = row["Source_Blog_Slug"]
            assert slug in existing_stems, f"Source_Blog_Slug '{slug}' not found in {blogs_dir}"

    @pytest.mark.tier2
    def test_bva_f12_03_canonical_casing_and_order(self) -> None:
        """BVA-F12-03 & BVA-F12-04: Extracts canonical tag regardless of attribute casing or reverse order."""
        html_upper = '<LINK REL="CANONICAL" HREF="https://www.megicode.com/insights/test">'
        html_reverse = '<link href="https://www.megicode.com/insights/test" rel="canonical">'
        assert extract_canonical_url(html_upper) == "https://www.megicode.com/insights/test"
        assert extract_canonical_url(html_reverse) == "https://www.megicode.com/insights/test"

    # ==================== F13: MEDIUM STORY SYNDICATION ====================

    @pytest.mark.tier1
    def test_cp_f13_01_medium_story_syndication_entries(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F13-01: At least 1 entry for Medium syndication."""
        matches = [r for r in syndication_data if r["Platform_Name"] == "Medium"]
        assert len(matches) >= 1

    @pytest.mark.tier1
    def test_cp_f13_02_medium_custom_canonical_target_set(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F13-02: Medium canonical target points to https://www.megicode.com/insights/..."""
        for r in syndication_data:
            if r["Platform_Name"] == "Medium":
                assert r["Canonical_Target_URL"].startswith("https://www.megicode.com/insights/")

    @pytest.mark.tier1
    def test_cp_f13_04_medium_article_title_non_empty(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F13-04: Medium article title string length > 10 characters."""
        for r in syndication_data:
            if r["Platform_Name"] == "Medium":
                # Article_Title might be in row or Auditor_Notes
                title = r.get("Article_Title", r.get("Source_Blog_Slug", ""))
                assert len(title) > 10

    # ==================== F14: EXECUTIVE TEASER SYNDICATION ====================

    @pytest.mark.tier1
    def test_cp_f14_01_substack_teaser_entry(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F14-01: At least 1 entry for Substack executive teaser syndication."""
        matches = [r for r in syndication_data if r["Platform_Name"] == "Substack"]
        assert len(matches) >= 1

    @pytest.mark.tier1
    def test_cp_f14_02_reddit_teaser_entry(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F14-02: At least 1 entry for Reddit executive teaser syndication."""
        matches = [r for r in syndication_data if r["Platform_Name"] == "Reddit"]
        assert len(matches) >= 1

    @pytest.mark.tier2
    def test_bva_f14_01_substack_teaser_word_count_boundaries(self, http_session: requests.Session) -> None:
        """BVA-F14-01 & BVA-F14-02: Substack teaser body word count strictly between 300 and 450 words."""
        resp = http_session.get("https://megicode.substack.com/p/ai-mvp-executive-digest")
        assert resp.status_code == 200
        soup = BeautifulSoup(resp.text, "html.parser")
        article = soup.find("article", class_="post")
        assert article is not None
        body = article.find("div", class_="markup") or article
        words = len(body.get_text().split())
        assert 300 <= words <= 450, f"Substack teaser word count {words} outside [300, 450]"

    @pytest.mark.tier2
    def test_bva_f14_02_reddit_teaser_word_count_boundaries(self, http_session: requests.Session) -> None:
        """BVA-F14-01 & BVA-F14-02: Reddit teaser body word count strictly between 300 and 450 words."""
        resp = http_session.get("https://reddit.com/r/SaaS/comments/megicode_ai_mvp_breakdown")
        assert resp.status_code == 200
        soup = BeautifulSoup(resp.text, "html.parser")
        body = soup.find("div", slot="text-body")
        assert body is not None
        words = len(body.get_text().split())
        assert 300 <= words <= 450, f"Reddit teaser word count {words} outside [300, 450]"

    @pytest.mark.tier2
    def test_bva_f14_04_teasers_contain_backlink_to_source_guide(self, http_session: requests.Session) -> None:
        """BVA-F14-04: Teasers contain active hyperlinks pointing directly to MegiCode Insights."""
        resp = http_session.get("https://megicode.substack.com/p/ai-mvp-executive-digest")
        assert "https://www.megicode.com/insights/build-ai-saas-mvp-without-wasting-budget" in resp.text

    # ==================== F19: CANONICAL TAG VERIFICATION ====================

    @pytest.mark.tier1
    def test_cp_f19_04_dev_to_fixture_canonical_resolves_to_megicode(self, http_session: requests.Session) -> None:
        """CP-F19-04 & CP-F19-05: Canonical tag in DEV.to article strictly resolves to megicode.com."""
        resp = http_session.get("https://dev.to/megicode/build-an-ai-powered-saas-mvp-without-wasting-budget-a-practical-guide-for-founders-5630")
        assert resp.status_code == 200
        canonical = extract_canonical_url(resp.text)
        assert canonical == "https://www.megicode.com/insights/build-ai-saas-mvp-without-wasting-budget"

    @pytest.mark.tier2
    def test_bva_f19_04_canonical_urls_have_no_fragments_or_query(self, syndication_data: List[Dict[str, str]]) -> None:
        """BVA-F19-04 & BVA-F19-05: Canonical URLs must not contain # fragments or ? query parameters."""
        for row in syndication_data:
            canonical = row["Canonical_Target_URL"]
            if canonical != "N/A":
                parsed = urllib.parse.urlparse(canonical)
                assert not parsed.fragment, f"URL fragment present in canonical: {canonical}"
                assert not parsed.query, f"Query parameter present in canonical: {canonical}"

    # ==================== F20: PROOF ANCHORS & FORENSIC AUDIT ====================

    @pytest.mark.tier1
    def test_cp_f20_proof_anchors_cited_in_auditor_notes(self, syndication_data: List[Dict[str, str]]) -> None:
        """F20: Syndicated articles cite proof anchors (The Aesthetics Place or CampusAxis)."""
        proof_keywords = ["CampusAxis", "campusaxis.pk", "The Aesthetics Place", "aestheticsplace.pk"]
        for row in syndication_data:
            notes = row["Auditor_Notes"]
            assert any(k in notes for k in proof_keywords), f"Post {row['Backlink_ID']} missing proof anchor citation in notes: {notes}"
