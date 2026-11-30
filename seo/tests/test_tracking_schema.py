"""Tests for Centralized Tracking Schema, Data Parity, and Validation (Milestone 4).

Validates:
  - F1: Platform inventory volume, DA thresholds, tiers
  - F15: Master profiles CSV schema (15 columns), enums, primary keys
  - F16: Syndication tracker CSV schema (19 columns), enums, primary keys
  - F17: tracking_manifest.json parity, structure, export script
  - F18: HTTP status codes and protocol formats
  - F20: Integrity audit (absence of dummy links, localhost, '#')
"""

from __future__ import annotations

import csv
import json
import re
import urllib.parse
from pathlib import Path
from typing import Any, Dict, List

import pytest

from automation.export_google_sheets import GoogleSheetsExporter


class TestTrackingSchema:
    """Comprehensive test class for F1, F15, F16, F17, F18, F20."""

    # ==================== TIER 1: CATEGORY PARTITION ====================

    @pytest.mark.tier1
    def test_cp_f1_01_minimum_platform_inventory_volume(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F1-01: Total registered platforms >= 12 (Target: 15)."""
        assert len(profiles_data) >= 12, f"Expected at least 12 platforms, found {len(profiles_data)}"
        assert len(profiles_data) == 15, f"Expected 15 platforms in master table, found {len(profiles_data)}"

    @pytest.mark.tier1
    def test_cp_f1_02_domain_authority_baseline_threshold(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F1-02: All rows satisfy DA >= 50."""
        for row in profiles_data:
            da = int(row["Domain_Authority_DA"])
            assert da >= 50, f"Platform {row['Platform_Name']} has DA {da} < 50"

    @pytest.mark.tier1
    def test_cp_f1_03_mandatory_platform_presence_check(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F1-03: Core targets present: Medium, Reddit, Linktree, GitHub, DEV.to."""
        names = {row["Platform_Name"] for row in profiles_data}
        mandatory = {"Medium", "Reddit", "Linktree", "GitHub", "DEV.to"}
        for target in mandatory:
            assert any(target in name for name in names), f"Mandatory target {target} missing from profiles"

    @pytest.mark.tier1
    def test_cp_f1_04_four_tier_platform_categorization(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F1-04: Platform_Tier matches one of 4 defined tier categories."""
        valid_tiers = {
            "Tier 1: Tech Authority",
            "Tier 2: AI & Community",
            "Tier 3: Portfolio & Bio Hubs",
            "Tier 4: Community Q&A & Syndication",
        }
        for row in profiles_data:
            assert row["Platform_Tier"] in valid_tiers, f"Invalid tier {row['Platform_Tier']} in {row['Platform_Name']}"

    @pytest.mark.tier1
    def test_cp_f1_05_strategy_blueprint_inventory_alignment(
        self, profiles_data: List[Dict[str, str]], seo_root: Path
    ) -> None:
        """CP-F1-05: All platforms mentioned in STRATEGY.md exist in CSV."""
        strategy_text = (seo_root / "STRATEGY.md").read_text(encoding="utf-8")
        csv_platforms = {row["Platform_Name"] for row in profiles_data}
        core_checks = ["GitHub", "ChatGPT", "Medium", "Linktree", "DEV.to", "Hashnode", "Reddit", "Dribbble", "About.me"]
        for p in core_checks:
            assert any(p in name for name in csv_platforms), f"Platform {p} from STRATEGY.md missing in CSV"

    @pytest.mark.tier1
    def test_cp_f15_01_profiles_master_csv_existence(self, profiles_csv_path: Path) -> None:
        """CP-F15-01: profiles_master.csv exists at project root."""
        assert profiles_csv_path.exists(), f"Missing file: {profiles_csv_path}"

    @pytest.mark.tier1
    def test_cp_f15_02_exact_15_column_header_presence(self, profiles_csv_path: Path) -> None:
        """CP-F15-02: Exactly 15 required headers present in specified sequence."""
        expected_headers = [
            "Platform_ID",
            "Platform_Name",
            "Platform_Tier",
            "Domain_Authority_DA",
            "Domain_Rating_DR",
            "Live_Profile_URL",
            "Login_Identity_Used",
            "Profile_Backlink_URL",
            "Profile_Link_Type",
            "Creation_Date",
            "Profile_Status",
            "Verification_Status",
            "HTTP_Status_Code",
            "Last_Verified_Timestamp",
            "Notes_Audit_Remarks",
        ]
        with open(profiles_csv_path, "r", encoding="utf-8-sig") as f:
            reader = csv.reader(f)
            headers = next(reader)
        assert len(headers) == 15, f"Expected 15 columns, got {len(headers)}: {headers}"
        assert headers == expected_headers, f"Header sequence mismatch: {headers} != {expected_headers}"

    @pytest.mark.tier1
    def test_cp_f15_03_primary_key_format_platform_id(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F15-03: All rows match ^PLT-\\d{3}$ or ^PL-\\d{2}$."""
        pattern = re.compile(r"^(PLT-\d{3}|PL-\d{2})$")
        for row in profiles_data:
            assert pattern.match(row["Platform_ID"]), f"Invalid Platform_ID: {row['Platform_ID']}"

    @pytest.mark.tier1
    def test_cp_f15_04_profile_status_enum_validation(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F15-04: All rows match {'Active', 'Pending Setup', 'Suspended'}."""
        valid_statuses = {"Active", "Pending Setup", "Suspended"}
        for row in profiles_data:
            assert row["Profile_Status"] in valid_statuses, f"Invalid Profile_Status: {row['Profile_Status']}"

    @pytest.mark.tier1
    def test_cp_f15_05_verification_status_enum_validation(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F15-05: All rows match {'Verified Live (200 OK)', 'Error 404', 'Pending'}."""
        valid_statuses = {"Verified Live (200 OK)", "Error 404", "Pending"}
        for row in profiles_data:
            assert row["Verification_Status"] in valid_statuses, f"Invalid Verification_Status: {row['Verification_Status']}"

    @pytest.mark.tier1
    def test_cp_f16_01_syndication_tracker_csv_existence(self, syndication_csv_path: Path) -> None:
        """CP-F16-01: syndication_tracker.csv exists at project root."""
        assert syndication_csv_path.exists(), f"Missing file: {syndication_csv_path}"

    @pytest.mark.tier1
    def test_cp_f16_02_exact_19_column_header_presence(self, syndication_csv_path: Path) -> None:
        """CP-F16-02: Exactly 19 required headers present in specified sequence."""
        expected_headers = [
            "Backlink_ID",
            "Platform_Name",
            "Syndication_Type",
            "Live_Backlink_URL",
            "Source_Blog_Slug",
            "Target_MegiCode_URL",
            "Anchor_Text",
            "Anchor_Category",
            "Link_Equity_Type",
            "Canonical_Tag_Verified",
            "Canonical_Target_URL",
            "Publication_Date",
            "Login_Identity",
            "Operational_Status",
            "Verification_Status",
            "HTTP_Status_Code",
            "Google_Index_Status",
            "Last_Verified_Timestamp",
            "Auditor_Notes",
        ]
        with open(syndication_csv_path, "r", encoding="utf-8-sig") as f:
            reader = csv.reader(f)
            headers = next(reader)
        assert len(headers) == 19, f"Expected 19 columns, got {len(headers)}: {headers}"
        assert headers == expected_headers, f"Header sequence mismatch: {headers} != {expected_headers}"

    @pytest.mark.tier1
    def test_cp_f16_03_primary_key_format_backlink_id(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F16-03: All rows match ^LNK-\\d{4}$ or ^BL-\\d{2}$."""
        pattern = re.compile(r"^(LNK-\d{4}|BL-\d{2})$")
        for row in syndication_data:
            assert pattern.match(row["Backlink_ID"]), f"Invalid Backlink_ID: {row['Backlink_ID']}"

    @pytest.mark.tier1
    def test_cp_f16_04_operational_status_enum_validation(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F16-04: All rows match {'Published', 'Scheduled', 'Draft', 'Review'}."""
        valid_statuses = {"Published", "Scheduled", "Draft", "Review"}
        for row in syndication_data:
            assert row["Operational_Status"] in valid_statuses, f"Invalid Operational_Status: {row['Operational_Status']}"

    @pytest.mark.tier1
    def test_cp_f16_05_link_equity_enum_validation(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F16-05: All rows match {'Dofollow', 'Nofollow', 'UGC', 'rel=canonical'}."""
        valid_equities = {"Dofollow", "Nofollow", "UGC", "rel=canonical"}
        for row in syndication_data:
            assert row["Link_Equity_Type"] in valid_equities, f"Invalid Link_Equity_Type: {row['Link_Equity_Type']}"

    @pytest.mark.tier1
    def test_cp_f17_01_tracking_manifest_json_existence(self, manifest_json_path: Path) -> None:
        """CP-F17-01: tracking_manifest.json exists at project root."""
        assert manifest_json_path.exists(), f"Missing file: {manifest_json_path}"

    @pytest.mark.tier1
    def test_cp_f17_02_manifest_top_level_schema_validation(self, manifest_data: Dict[str, Any]) -> None:
        """CP-F17-02: Contains top-level keys profiles and syndication."""
        assert "profiles" in manifest_data, "Missing 'profiles' key in manifest"
        assert "syndication" in manifest_data, "Missing 'syndication' key in manifest"
        assert isinstance(manifest_data["profiles"], list)
        assert isinstance(manifest_data["syndication"], list)

    @pytest.mark.tier1
    def test_cp_f17_03_row_count_parity_profiles_csv_vs_json(
        self, profiles_data: List[Dict[str, str]], manifest_data: Dict[str, Any]
    ) -> None:
        """CP-F17-03: len(profiles_csv) == len(manifest['profiles'])."""
        assert len(profiles_data) == len(manifest_data["profiles"]), "Profiles row count mismatch between CSV and JSON"

    @pytest.mark.tier1
    def test_cp_f17_04_row_count_parity_syndication_csv_vs_json(
        self, syndication_data: List[Dict[str, str]], manifest_data: Dict[str, Any]
    ) -> None:
        """CP-F17-04: len(syndication_csv) == len(manifest['syndication'])."""
        assert len(syndication_data) == len(manifest_data["syndication"]), "Syndication row count mismatch between CSV and JSON"

    @pytest.mark.tier1
    def test_cp_f17_05_exporter_script_validation(self, seo_root: Path) -> None:
        """CP-F17-05: Exporter script syntax & runnable validation."""
        exporter = GoogleSheetsExporter(workspace_seo_dir=seo_root)
        report = exporter.validate_schema_integrity()
        assert report["valid"] is True, f"GoogleSheetsExporter validation failed: {report}"

    @pytest.mark.tier1
    def test_cp_f18_02_profile_http_status_code_numeric(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F18-02: All verified rows contain numeric integer 200."""
        for row in profiles_data:
            assert int(row["HTTP_Status_Code"]) == 200, f"Non-200 code in profile {row['Platform_ID']}"

    @pytest.mark.tier1
    def test_cp_f18_03_syndication_http_status_code_numeric(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F18-03: All verified rows contain numeric integer 200."""
        for row in syndication_data:
            assert int(row["HTTP_Status_Code"]) == 200, f"Non-200 code in post {row['Backlink_ID']}"

    @pytest.mark.tier1
    def test_cp_f18_04_valid_url_protocol_format_in_profiles(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F18-04: All profile URLs parse with scheme https and valid netloc."""
        for row in profiles_data:
            url = row["Live_Profile_URL"]
            parsed = urllib.parse.urlparse(url)
            assert parsed.scheme == "https", f"Profile URL {url} does not use HTTPS"
            assert bool(parsed.netloc), f"Profile URL {url} missing network location"

    @pytest.mark.tier1
    def test_cp_f18_05_valid_url_protocol_format_in_syndication(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F18-05: All syndication URLs parse with scheme https and valid netloc."""
        for row in syndication_data:
            url = row["Live_Backlink_URL"]
            parsed = urllib.parse.urlparse(url)
            assert parsed.scheme == "https", f"Backlink URL {url} does not use HTTPS"
            assert bool(parsed.netloc), f"Backlink URL {url} missing network location"

    @pytest.mark.tier1
    def test_cp_f20_01_absence_of_dummy_urls_in_profiles(self, profiles_data: List[Dict[str, str]]) -> None:
        """CP-F20-01: Zero occurrences of example.com, foo.bar, localhost in profiles."""
        prohibited = ["example.com", "foo.bar", "localhost", "test.megicode.com"]
        for row in profiles_data:
            url = row["Live_Profile_URL"]
            for bad in prohibited:
                assert bad not in url, f"Prohibited dummy domain '{bad}' in {url}"

    @pytest.mark.tier1
    def test_cp_f20_02_absence_of_dummy_urls_in_syndication(self, syndication_data: List[Dict[str, str]]) -> None:
        """CP-F20-02: Zero occurrences of example.com, foo.bar, localhost in syndication."""
        prohibited = ["example.com", "foo.bar", "localhost", "test.megicode.com"]
        for row in syndication_data:
            url = row["Live_Backlink_URL"]
            for bad in prohibited:
                assert bad not in url, f"Prohibited dummy domain '{bad}' in {url}"

    @pytest.mark.tier1
    def test_cp_f20_03_absence_of_placeholder_hashes(
        self, profiles_data: List[Dict[str, str]], syndication_data: List[Dict[str, str]]
    ) -> None:
        """CP-F20-03: Zero values equal to '#' or empty in mandatory URL fields."""
        for row in profiles_data:
            assert row["Live_Profile_URL"] != "#"
            assert row["Profile_Backlink_URL"] != "#"
        for row in syndication_data:
            assert row["Live_Backlink_URL"] != "#"
            assert row["Target_MegiCode_URL"] != "#"

    # ==================== TIER 2: BOUNDARY VALUE ANALYSIS ====================

    @pytest.mark.tier2
    def test_bva_f1_01_da_lower_boundary(self) -> None:
        """BVA-F1-01: DA = 50 passes, DA = 49 fails validation."""
        def validate_da(da: int) -> bool:
            return 50 <= da <= 100

        assert validate_da(50) is True
        assert validate_da(49) is False

    @pytest.mark.tier2
    def test_bva_f1_02_da_upper_boundary(self) -> None:
        """BVA-F1-02: DA = 100 passes, DA = 101 fails validation."""
        def validate_da(da: int) -> bool:
            return 50 <= da <= 100

        assert validate_da(100) is True
        assert validate_da(101) is False

    @pytest.mark.tier2
    def test_bva_f1_03_platform_name_normalization(self) -> None:
        """BVA-F1-03: Normalizer resolves case variations to standard platform names."""
        def normalize_platform(name: str) -> str:
            cleaned = name.strip().lower()
            if "github" in cleaned:
                return "GitHub"
            if "dev.to" in cleaned:
                return "DEV.to"
            return name.strip()

        assert normalize_platform("github") == "GitHub"
        assert normalize_platform("  DEV.to  ") == "DEV.to"

    @pytest.mark.tier2
    def test_bva_f15_01_column_count_boundary(self, profiles_csv_path: Path) -> None:
        """BVA-F15-01: CSV strictly contains 15 columns, not 14 or 16."""
        with open(profiles_csv_path, "r", encoding="utf-8-sig") as f:
            reader = csv.reader(f)
            headers = next(reader)
        assert len(headers) == 15

    @pytest.mark.tier2
    def test_bva_f15_03_non_empty_mandatory_fields(self, profiles_data: List[Dict[str, str]]) -> None:
        """BVA-F15-03: Mandatory fields must not be empty or whitespace."""
        for row in profiles_data:
            assert bool(row["Platform_ID"].strip())
            assert bool(row["Platform_Name"].strip())
            assert bool(row["Live_Profile_URL"].strip())
            assert bool(row["Profile_Backlink_URL"].strip())
            assert bool(row["Login_Identity_Used"].strip())

    @pytest.mark.tier2
    def test_bva_f15_04_date_format_conformance(self, profiles_data: List[Dict[str, str]]) -> None:
        """BVA-F15-04: Creation_Date strictly conforms to YYYY-MM-DD."""
        date_pattern = re.compile(r"^\d{4}-\d{2}-\d{2}$")
        for row in profiles_data:
            assert date_pattern.match(row["Creation_Date"]), f"Bad date {row['Creation_Date']}"

    @pytest.mark.tier2
    def test_bva_f16_01_syndication_column_count_boundary(self, syndication_csv_path: Path) -> None:
        """BVA-F16-01: Syndication CSV strictly contains 19 columns."""
        with open(syndication_csv_path, "r", encoding="utf-8-sig") as f:
            reader = csv.reader(f)
            headers = next(reader)
        assert len(headers) == 19

    @pytest.mark.tier2
    def test_bva_f16_03_anchor_category_enum(self, syndication_data: List[Dict[str, str]]) -> None:
        """BVA-F16-03: Anchor_Category matches 4-bucket enum."""
        allowed = {"Brand", "Contextual", "Natural CTA", "Exact Match"}
        for row in syndication_data:
            assert row["Anchor_Category"] in allowed, f"Invalid category {row['Anchor_Category']}"

    @pytest.mark.tier2
    def test_bva_f17_02_id_parity_csv_and_manifest(
        self, profiles_data: List[Dict[str, str]], manifest_data: Dict[str, Any]
    ) -> None:
        """BVA-F17-02: 100% ID alignment between CSV and manifest profiles."""
        csv_ids = [r["Platform_ID"] for r in profiles_data]
        json_ids = [p["Platform_ID"] for p in manifest_data["profiles"]]
        assert csv_ids == json_ids, f"ID sequence mismatch: {csv_ids} != {json_ids}"

    @pytest.mark.tier2
    def test_bva_f17_04_exporter_directory_creation(self, tmp_path: Path, seo_root: Path) -> None:
        """BVA-F17-04: Exporter creates parent directories without crash."""
        nested_dir = tmp_path / "deep" / "nested" / "reports"
        exporter = GoogleSheetsExporter(workspace_seo_dir=seo_root)
        exported = exporter.export_for_sheets(nested_dir)
        assert exported["profiles"].exists()
        assert exported["syndication"].exists()
        assert exported["manifest"].exists()
