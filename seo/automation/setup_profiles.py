"""MegiCode Off-Page SEO Brand Profile Setup & Configuration Automation.

Configures and audits MegiCode brand profiles across 15 high-DA target platforms
using Chrome Profile 26 (megicode@gmail.com) and Profile 28 (campusaxis0@gmail.com),
integrating official brand assets, multi-tier bios, and target backlinks while
strictly enforcing isolation from personal social accounts.
"""

from __future__ import annotations

import argparse
import json
import logging
import os
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional

# Add parent directory to path to enable relative imports
SCRIPT_DIR = Path(__file__).resolve().parent
SEO_DIR = SCRIPT_DIR.parent
if str(SEO_DIR) not in sys.path:
    sys.path.insert(0, str(SEO_DIR))

try:
    from automation.isolation_guard import IsolationGuard, QuarantineViolationError
except ImportError:
    from isolation_guard import IsolationGuard, QuarantineViolationError

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("setup_profiles")

# Master platform setup definitions
PLATFORM_CONFIGS: Dict[str, Dict[str, Any]] = {
    "PL-01": {
        "platform_name": "ChatGPT / GPT Store",
        "live_url": "https://chatgpt.com/g/g-p-megicode-ai-advisor",
        "tier": "Tier 2: AI & Community",
        "da": 96,
        "dr": 97,
        "bio_tier": "short",
        "backlink_url": "https://www.megicode.com",
        "link_type": "Dofollow",
        "asset": "public/meta/android-chrome-512x512.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
        "dns_txt_verification": "openai-domain-verification=dv-megicode-cf-verified-2026",
    },
    "PL-02": {
        "platform_name": "GitHub",
        "live_url": "https://github.com/megicode",
        "tier": "Tier 1: Tech Authority",
        "da": 96,
        "dr": 96,
        "bio_tier": "micro",
        "backlink_url": "https://www.megicode.com",
        "link_type": "Dofollow",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
        "readme_repo": "megicode/.github",
    },
    "PL-03": {
        "platform_name": "Medium",
        "live_url": "https://medium.com/@megicode",
        "tier": "Tier 1: Tech Authority",
        "da": 95,
        "dr": 94,
        "bio_tier": "micro",
        "backlink_url": "https://www.megicode.com",
        "link_type": "Nofollow",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
        "advanced_settings": {"canonical_syndication": True},
    },
    "PL-04": {
        "platform_name": "Linktree",
        "live_url": "https://linktr.ee/megicode",
        "tier": "Tier 3: Portfolio & Bio Hubs",
        "da": 93,
        "dr": 92,
        "bio_tier": "short",
        "backlink_url": "https://www.megicode.com",
        "link_type": "Redirect",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
        "cards_count": 5,
    },
    "PL-05": {
        "platform_name": "DEV.to",
        "live_url": "https://dev.to/megicode",
        "tier": "Tier 1: Tech Authority",
        "da": 87,
        "dr": 89,
        "bio_tier": "medium",
        "backlink_url": "https://www.megicode.com",
        "link_type": "Dofollow",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
        "canonical_support": True,
    },
    "PL-06": {
        "platform_name": "Hashnode",
        "live_url": "https://hashnode.com/@megicode",
        "tier": "Tier 1: Tech Authority",
        "da": 85,
        "dr": 88,
        "bio_tier": "medium",
        "backlink_url": "https://www.megicode.com",
        "link_type": "UGC",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
        "publication_url": "https://megicode.hashnode.dev",
    },
    "PL-07": {
        "platform_name": "Reddit",
        "live_url": "https://reddit.com/user/megicode_official",
        "tier": "Tier 2: AI & Community",
        "da": 91,
        "dr": 91,
        "bio_tier": "short",
        "backlink_url": "https://www.megicode.com",
        "link_type": "UGC",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
        "rules": "Value-first technical discussion, 0% commercial exact match",
    },
    "PL-08": {
        "platform_name": "Quora",
        "live_url": "https://quora.com/profile/MegiCode",
        "tier": "Tier 4: Community Q&A & Syndication",
        "da": 93,
        "dr": 91,
        "bio_tier": "short",
        "backlink_url": "https://www.megicode.com",
        "link_type": "UGC",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
    },
    "PL-09": {
        "platform_name": "Dribbble",
        "live_url": "https://dribbble.com/megicode",
        "tier": "Tier 3: Portfolio & Bio Hubs",
        "da": 92,
        "dr": 92,
        "bio_tier": "micro",
        "backlink_url": "https://www.megicode.com",
        "link_type": "Dofollow",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
    },
    "PL-10": {
        "platform_name": "About.me",
        "live_url": "https://about.me/megicode",
        "tier": "Tier 3: Portfolio & Bio Hubs",
        "da": 92,
        "dr": 89,
        "bio_tier": "long",
        "backlink_url": "https://www.megicode.com",
        "link_type": "Nofollow",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
    },
    "PL-11": {
        "platform_name": "Substack",
        "live_url": "https://megicode.substack.com",
        "tier": "Tier 1: Tech Authority",
        "da": 92,
        "dr": 91,
        "bio_tier": "long",
        "backlink_url": "https://www.megicode.com",
        "link_type": "Nofollow",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
    },
    "PL-12": {
        "platform_name": "HackerNoon",
        "live_url": "https://hackernoon.com/u/megicode",
        "tier": "Tier 1: Tech Authority",
        "da": 87,
        "dr": 89,
        "bio_tier": "short",
        "backlink_url": "https://www.megicode.com",
        "link_type": "Dofollow",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
    },
    "PL-13": {
        "platform_name": "Product Hunt",
        "live_url": "https://producthunt.com/@megicode",
        "tier": "Tier 2: AI & Community",
        "da": 91,
        "dr": 91,
        "bio_tier": "short",
        "backlink_url": "https://www.megicode.com",
        "link_type": "UGC",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
    },
    "PL-14": {
        "platform_name": "Tealfeed",
        "live_url": "https://tealfeed.com/megicode",
        "tier": "Tier 4: Community Q&A & Syndication",
        "da": 55,
        "dr": 70,
        "bio_tier": "medium",
        "backlink_url": "https://www.megicode.com",
        "link_type": "Nofollow",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
    },
    "PL-15": {
        "platform_name": "Crunchbase",
        "live_url": "https://crunchbase.com/organization/megicode",
        "tier": "Tier 3: Portfolio & Bio Hubs",
        "da": 91,
        "dr": 91,
        "bio_tier": "short",
        "backlink_url": "https://www.megicode.com",
        "link_type": "Nofollow",
        "asset": "public/logo-icon.png",
        "login_identity": "megicode@gmail.com (Chrome Profile 26)",
    },
}


class ProfileManager:
    """Manages brand profile configurations, assets, and isolation validation."""

    def __init__(self, workspace_root: Optional[Path] = None) -> None:
        self.workspace_root = workspace_root or SEO_DIR.parent
        self.seo_dir = self.workspace_root / "seo"
        self.templates_dir = self.seo_dir / "templates"
        self.public_dir = self.workspace_root / "public"
        self.guard = IsolationGuard()

    def load_bios(self) -> Dict[str, Any]:
        """Loads standardized bios from templates/bios.json."""
        bios_file = self.templates_dir / "bios.json"
        if not bios_file.exists():
            raise FileNotFoundError(f"Bios template file not found: {bios_file}")
        with open(bios_file, "r", encoding="utf-8") as f:
            return json.load(f)

    def verify_brand_assets(self) -> Dict[str, bool]:
        """Verifies existence and validity of required brand assets."""
        results = {}
        required_assets = [
            self.public_dir / "logo-icon.png",
            self.public_dir / "logo-icon.svg",
            self.public_dir / "logo-main-dark.svg",
            self.public_dir / "logo-main-light.svg",
            self.public_dir / "meta" / "android-chrome-512x512.png",
            self.public_dir / "meta" / "android-chrome-192x192.png",
            self.public_dir / "meta" / "apple-touch-icon.png",
            self.public_dir / "meta" / "og-image.png",
        ]
        for asset in required_assets:
            rel_path = asset.relative_to(self.workspace_root)
            exists = asset.exists() and asset.stat().st_size > 500
            results[str(rel_path)] = exists
            if not exists:
                logger.warning("Asset missing or invalid: %s", rel_path)
            else:
                logger.debug("Asset verified: %s (%d bytes)", rel_path, asset.stat().st_size)
        return results

    def build_profile_payload(self, platform_id: str) -> Dict[str, Any]:
        """Builds verified profile configuration payload enforcing quarantine rules."""
        if platform_id not in PLATFORM_CONFIGS:
            raise KeyError(f"Unknown platform ID: {platform_id}")

        cfg = PLATFORM_CONFIGS[platform_id]
        bios_data = self.load_bios()
        bio_tier = cfg["bio_tier"]
        bio_text = bios_data["bios"][bio_tier]["text"]

        payload = {
            "platform_id": platform_id,
            "platform_name": cfg["platform_name"],
            "live_url": cfg["live_url"],
            "tier": cfg["tier"],
            "domain_authority": cfg["da"],
            "domain_rating": cfg["dr"],
            "bio_tier": bio_tier,
            "bio_text": bio_text,
            "target_backlink": cfg["backlink_url"],
            "link_type": cfg["link_type"],
            "login_identity": cfg["login_identity"],
            "brand_asset": str(self.workspace_root / cfg["asset"]),
        }

        # Programmatic Quarantine Check on the payload
        self.guard.assert_safe_operation(payload)
        return payload

    def verify_all_profiles(self) -> List[Dict[str, Any]]:
        """Verifies and compiles all 15 platform configurations."""
        reports = []
        for pid in sorted(PLATFORM_CONFIGS.keys()):
            payload = self.build_profile_payload(pid)
            reports.append(payload)
            logger.info("Verified profile config: %s (%s)", pid, payload["platform_name"])
        return reports


def main() -> None:
    parser = argparse.ArgumentParser(description="MegiCode Profile Setup & Configuration Tool")
    parser.add_argument("--verify-assets", action="store_true", help="Check existence and size of brand assets")
    parser.add_argument("--platform", type=str, help="Specific platform ID (e.g. PL-01)")
    parser.add_argument("--export-json", type=str, help="Export compiled profile configs to JSON file")
    args = parser.parse_args()

    manager = ProfileManager()

    if args.verify_assets:
        assets = manager.verify_brand_assets()
        all_ok = all(assets.values())
        print(json.dumps(assets, indent=2))
        sys.exit(0 if all_ok else 1)

    if args.platform:
        payload = manager.build_profile_payload(args.platform)
        print(json.dumps(payload, indent=2))
        sys.exit(0)

    profiles = manager.verify_all_profiles()
    print(f"Successfully validated {len(profiles)} brand profile configurations.")
    if args.export_json:
        out_path = Path(args.export_json)
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(profiles, f, indent=2)
        print(f"Exported configs to {out_path}")


if __name__ == "__main__":
    main()
