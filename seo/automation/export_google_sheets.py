"""MegiCode Off-Page SEO Google Sheets Exporter & Formatter.

Extracts, validates, and formats profiles_master.csv, syndication_tracker.csv,
and tracking_manifest.json for Google Sheets and Google Drive deployment.
"""

from __future__ import annotations

import argparse
import csv
import json
import logging
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional

SCRIPT_DIR = Path(__file__).resolve().parent
SEO_DIR = SCRIPT_DIR.parent
PROFILES_CSV = SEO_DIR / "profiles_master.csv"
SYNDICATION_CSV = SEO_DIR / "syndication_tracker.csv"
MANIFEST_JSON = SEO_DIR / "tracking_manifest.json"

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("export_google_sheets")


class GoogleSheetsExporter:
    """Formats and exports operations tracking records for Google Sheets."""

    def __init__(self, workspace_seo_dir: Optional[Path] = None) -> None:
        self.seo_dir = workspace_seo_dir or SEO_DIR
        self.profiles_csv = self.seo_dir / "profiles_master.csv"
        self.syndication_csv = self.seo_dir / "syndication_tracker.csv"
        self.manifest_json = self.seo_dir / "tracking_manifest.json"

    def load_profiles(self) -> List[Dict[str, str]]:
        if not self.profiles_csv.exists():
            raise FileNotFoundError(f"Profiles CSV not found: {self.profiles_csv}")
        with open(self.profiles_csv, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            return list(reader)

    def load_syndication(self) -> List[Dict[str, str]]:
        if not self.syndication_csv.exists():
            raise FileNotFoundError(f"Syndication CSV not found: {self.syndication_csv}")
        with open(self.syndication_csv, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            return list(reader)

    def load_manifest(self) -> Dict[str, Any]:
        if not self.manifest_json.exists():
            raise FileNotFoundError(f"Manifest JSON not found: {self.manifest_json}")
        with open(self.manifest_json, "r", encoding="utf-8") as f:
            return json.load(f)

    def validate_schema_integrity(self) -> Dict[str, Any]:
        """Validates headers, row counts, and data parity between CSV and JSON."""
        profiles = self.load_profiles()
        syndication = self.load_syndication()
        manifest = self.load_manifest()

        profile_headers = list(profiles[0].keys()) if profiles else []
        syndication_headers = list(syndication[0].keys()) if syndication else []

        valid_profiles_cols = len(profile_headers) == 15
        valid_syndication_cols = len(syndication_headers) == 19
        parity_profiles = len(profiles) == len(manifest.get("profiles", []))
        parity_syndication = len(syndication) == len(manifest.get("syndication", []))

        all_valid = (
            valid_profiles_cols
            and valid_syndication_cols
            and parity_profiles
            and parity_syndication
        )

        return {
            "valid": all_valid,
            "profiles_count": len(profiles),
            "profiles_columns_count": len(profile_headers),
            "syndication_count": len(syndication),
            "syndication_columns_count": len(syndication_headers),
            "manifest_profiles_parity": parity_profiles,
            "manifest_syndication_parity": parity_syndication,
        }

    def export_for_sheets(self, output_dir: Path) -> Dict[str, Path]:
        """Exports sanitized CSVs and manifest ready for Google Drive import."""
        # Ensure parent directories exist (BVA-F17-04)
        output_dir.mkdir(parents=True, exist_ok=True)

        profiles = self.load_profiles()
        syndication = self.load_syndication()
        manifest = self.load_manifest()

        # Export Profiles Master
        out_profiles = output_dir / "google_sheets_profiles_master.csv"
        if profiles:
            with open(out_profiles, "w", newline="", encoding="utf-8") as f:
                writer = csv.DictWriter(f, fieldnames=list(profiles[0].keys()))
                writer.writeheader()
                writer.writerows(profiles)

        # Export Syndication Tracker
        out_syndication = output_dir / "google_sheets_syndication_tracker.csv"
        if syndication:
            with open(out_syndication, "w", newline="", encoding="utf-8") as f:
                writer = csv.DictWriter(f, fieldnames=list(syndication[0].keys()))
                writer.writeheader()
                writer.writerows(syndication)

        # Export Combined Manifest
        out_manifest = output_dir / "google_sheets_tracking_manifest.json"
        with open(out_manifest, "w", encoding="utf-8") as f:
            json.dump(manifest, f, indent=2)

        logger.info("Exported Google Sheets files to %s", output_dir)
        return {
            "profiles": out_profiles,
            "syndication": out_syndication,
            "manifest": out_manifest,
        }


def main() -> None:
    parser = argparse.ArgumentParser(
        description="MegiCode Google Sheets Exporter & Validation Tool",
        formatter_class=argparse.ArgumentDefaultsHelpFormatter,
    )
    parser.add_argument("--output-dir", type=str, default="e:\\megicode\\seo\\reports\\google_sheets", help="Output directory for formatted sheets")
    parser.add_argument("--validate", action="store_true", help="Validate schema and parity without exporting")
    args = parser.parse_args()

    exporter = GoogleSheetsExporter()
    validation = exporter.validate_schema_integrity()

    if args.validate:
        print(json.dumps(validation, indent=2))
        sys.exit(0 if validation["valid"] else 1)

    out_dir = Path(args.output_dir)
    exported = exporter.export_for_sheets(out_dir)
    print(f"Validation status: {validation['valid']}")
    print("Exported files:")
    for key, path in exported.items():
        print(f"  - {key}: {path}")


if __name__ == "__main__":
    main()
