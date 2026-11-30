"""Comprehensive test suite for MegiCode Off-Page SEO Isolation Guard.

Validates all 5 quarantine axes:
  1. Domain quarantine (exact matches, subdomains, case insensitivity, non-matching safe domains)
  2. URL & identity leak validation (safe URLs, quarantined domains, identity leaks in query/path)
  3. Browser profile access control (Default quarantine, Profile 26 & 28 authorization, unauthorized profiles)
  4. Context deep scan gatekeeper (profile, url, nested dict/list personal identity leaks)
  5. Environment verification & mock Local State introspection
"""

import json
import os
import sys
from pathlib import Path

# Add project root (e:\megicode\seo) to sys.path so tests can run from anywhere
CURRENT_DIR = Path(__file__).resolve().parent
PROJECT_DIR = CURRENT_DIR.parent
if str(PROJECT_DIR) not in sys.path:
    sys.path.insert(0, str(PROJECT_DIR))

import pytest
from automation.isolation_guard import IsolationGuard, QuarantineViolationError


def test_domain_quarantine_exact_and_subdomains():
    """Axis 1: Test domain quarantine matching logic."""
    guard = IsolationGuard()

    # Quarantined base domains
    assert guard.is_quarantined_domain("linkedin.com") is True
    assert guard.is_quarantined_domain("facebook.com") is True
    assert guard.is_quarantined_domain("fb.com") is True
    assert guard.is_quarantined_domain("instagram.com") is True
    assert guard.is_quarantined_domain("instagr.am") is True
    assert guard.is_quarantined_domain("messenger.com") is True

    # Quarantined subdomains
    assert guard.is_quarantined_domain("www.linkedin.com") is True
    assert guard.is_quarantined_domain("m.facebook.com") is True
    assert guard.is_quarantined_domain("l.instagram.com") is True
    assert guard.is_quarantined_domain("sub.fb.com") is True
    assert guard.is_quarantined_domain("api.linkedin.com") is True
    assert guard.is_quarantined_domain("touch.facebook.com") is True

    # Full URLs with protocol, path, and casing
    assert guard.is_quarantined_domain("HTTPS://WWW.LINKEDIN.COM/IN/GHULAM") is True
    assert guard.is_quarantined_domain("http://facebook.com/profile") is True
    assert guard.is_quarantined_domain("https://instagram.com/explore") is True
    assert guard.is_quarantined_domain("HTTP://INSTAGRAM.COM:443/PATH") is True

    # Safe / Authorized target domains (must return False)
    assert guard.is_quarantined_domain("megicode.com") is False
    assert guard.is_quarantined_domain("https://www.megicode.com") is False
    assert guard.is_quarantined_domain("https://chatgpt.com") is False
    assert guard.is_quarantined_domain("https://medium.com/@megicode") is False
    assert guard.is_quarantined_domain("https://reddit.com/r/technology") is False
    assert guard.is_quarantined_domain("https://linktr.ee/megicode") is False
    assert guard.is_quarantined_domain("https://dev.to/megicode") is False
    assert guard.is_quarantined_domain("https://hashnode.com/@megicode") is False
    assert guard.is_quarantined_domain("https://github.com/megicode") is False
    assert guard.is_quarantined_domain("https://dribbble.com/megicode") is False
    assert guard.is_quarantined_domain("https://about.me/megicode") is False
    assert guard.is_quarantined_domain("https://megicode.substack.com") is False
    assert guard.is_quarantined_domain("https://campusaxis.pk") is False
    assert guard.is_quarantined_domain("https://aestheticsplace.pk") is False

    # Partial / boundary non-matches
    assert guard.is_quarantined_domain("notlinkedin.com") is False
    assert guard.is_quarantined_domain("myfacebook.com") is False
    assert guard.is_quarantined_domain("facebooker.org") is False


def test_url_validation_and_identity_leak_checks():
    """Axis 2: Test URL validation and personal identity leak prevention."""
    guard = IsolationGuard()

    # Safe MegiCode & Platform URLs
    assert guard.validate_target_url("https://www.megicode.com") is True
    assert guard.validate_target_url("https://www.megicode.com/insights/build-ai-saas-mvp") is True
    assert guard.validate_target_url("https://chatgpt.com/g/g-p-test") is True
    assert guard.validate_target_url("https://medium.com/@megicode/story-slug") is True
    assert guard.validate_target_url("https://dev.to/megicode/article-one") is True

    # Quarantined social URLs return False when raise_on_violation=False
    assert guard.validate_target_url("https://www.linkedin.com/feed") is False
    assert guard.validate_target_url("https://instagram.com/explore") is False
    assert guard.validate_target_url("https://www.facebook.com/groups") is False

    # Identity leak in URL query string or path
    assert guard.validate_target_url("https://github.com/ghulammujtaba1005") is False
    assert guard.validate_target_url("https://google.com/search?q=ghulammujtaba1005") is False
    assert guard.validate_target_url("https://example.com/api?email=ghulammujtaba1005@gmail.com") is False

    # Exception raising on domain violation
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url("https://linkedin.com", raise_on_violation=True)
    assert exc_info.value.violation_type == "DOMAIN"
    assert "linkedin.com" in exc_info.value.target

    # Exception raising on identity leak in URL
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url("https://example.com/user/ghulammujtaba1005", raise_on_violation=True)
    assert exc_info.value.violation_type == "IDENTITY"

    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url("https://service.com?ref=ghulammujtaba1005@gmail.com", raise_on_violation=True)
    assert exc_info.value.violation_type == "IDENTITY"

    # Edge inputs
    assert guard.validate_target_url("") is False
    assert guard.validate_target_url("   ") is False
    assert guard.validate_target_url("\t \n ") is False
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url("", raise_on_violation=True)
    assert exc_info.value.violation_type == "URL"

    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url("   ", raise_on_violation=True)
    assert exc_info.value.violation_type == "URL"


def test_browser_profile_checks():
    """Axis 3: Test Chrome browser profile access controls."""
    guard = IsolationGuard()

    # Default profile must be strictly prohibited (case-insensitive)
    assert guard.check_browser_profile("Default") is False
    assert guard.check_browser_profile("default") is False
    assert guard.check_browser_profile(" DEFAULT ") is False

    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.check_browser_profile("Default", raise_on_violation=True)
    assert exc_info.value.violation_type == "PROFILE"
    assert "Default" in exc_info.value.target

    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.check_browser_profile("default", raise_on_violation=True)
    assert exc_info.value.violation_type == "PROFILE"

    # Authorized profiles: Profile 26 and Profile 28
    assert guard.check_browser_profile("Profile 26") is True
    assert guard.check_browser_profile("Profile 26", raise_on_violation=True) is True
    assert guard.check_browser_profile("Profile 28") is True
    assert guard.check_browser_profile("Profile 28", raise_on_violation=True) is True

    # Unauthorized profiles
    assert guard.check_browser_profile("Profile 1") is False
    assert guard.check_browser_profile("Profile 50") is False
    assert guard.check_browser_profile("Guest Profile") is False

    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.check_browser_profile("Profile 1", raise_on_violation=True)
    assert exc_info.value.violation_type == "PROFILE"

    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.check_browser_profile("", raise_on_violation=True)
    assert exc_info.value.violation_type == "PROFILE"


def test_assert_safe_operation_context_scan():
    """Axis 4: Test context gatekeeper and recursive identity leak deep-scan."""
    guard = IsolationGuard()

    # 1. Clean valid operation
    clean_context = {
        "profile_dir": "Profile 26",
        "url": "https://www.megicode.com",
        "action": "publish_backlink",
        "platform": "Medium",
        "meta": {
            "tags": ["seo", "ai", "mvp"],
            "category": "Technology",
            "author": "MegiCode Engineering Team",
        },
    }
    guard.assert_safe_operation(clean_context)  # Should succeed without raising

    # 2. Violation: Quarantined profile
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation({
            "profile_dir": "Default",
            "url": "https://www.megicode.com",
            "action": "check_page",
        })
    assert exc_info.value.violation_type == "PROFILE"

    # 3. Violation: Quarantined target URL
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation({
            "profile_dir": "Profile 26",
            "url": "https://www.linkedin.com/company/megicode",
        })
    assert exc_info.value.violation_type == "DOMAIN"

    # 4. Violation: Quarantined domain field
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation({
            "profile_dir": "Profile 26",
            "domain": "instagram.com",
        })
    assert exc_info.value.violation_type == "DOMAIN"

    # 5. Violation: Nested personal email leak
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation({
            "profile_dir": "Profile 26",
            "url": "https://www.megicode.com",
            "meta": {
                "author": {
                    "email": "ghulammujtaba1005@gmail.com",
                }
            },
        })
    assert exc_info.value.violation_type == "IDENTITY"

    # 6. Violation: Nested personal identifier in list
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation({
            "profile_dir": "Profile 26",
            "url": "https://www.megicode.com",
            "collaborators": ["team", "ghulammujtaba1005"],
        })
    assert exc_info.value.violation_type == "IDENTITY"

    # 7. Invalid context format
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation("not a dict")  # type: ignore
    assert exc_info.value.violation_type == "CONTEXT"


def test_verify_environment_live():
    """Axis 5: Test real environment introspection against live Chrome installation."""
    guard = IsolationGuard()
    env = guard.verify_environment()

    assert env["local_state_found"] is True
    assert env["quarantined_profile_detected"] is True
    assert env["quarantined_profile_info"]["user_name"] == "ghulammujtaba1005@gmail.com"
    assert "Profile 26" in env["allowed_profiles_found"]
    assert env["allowed_profiles_found"]["Profile 26"]["user_name"] == "megicode@gmail.com"
    assert env["allowed_profiles_found"]["Profile 26"]["matches_expected_email"] is True
    assert "Profile 28" in env["allowed_profiles_found"]
    assert env["allowed_profiles_found"]["Profile 28"]["user_name"] == "campusaxis0@gmail.com"
    assert env["status"] in ("SAFE", "WARNING")


def test_verify_environment_synthetic_mock(tmp_path):
    """Axis 5: Test synthetic mock Local State configurations."""
    mock_local_state = tmp_path / "Local State"

    # 1. Mock missing Profile 26 -> should flag ERROR
    bad_data = {
        "profile": {
            "info_cache": {
                "Default": {
                    "name": "Your Chrome",
                    "user_name": "ghulammujtaba1005@gmail.com",
                    "gaia_id": "109601396316828399754",
                }
            }
        }
    }
    mock_local_state.write_text(json.dumps(bad_data), encoding="utf-8")
    guard = IsolationGuard(local_state_path=mock_local_state)
    report = guard.verify_environment()
    assert report["status"] == "ERROR"
    assert any("Profile 26" in v for v in report["violations"])

    # 2. Mock valid config with Profile 26 and Profile 28
    valid_data = {
        "profile": {
            "info_cache": {
                "Default": {
                    "name": "Your Chrome",
                    "user_name": "ghulammujtaba1005@gmail.com",
                    "gaia_id": "109601396316828399754",
                },
                "Profile 26": {
                    "name": "MegiCode",
                    "user_name": "megicode@gmail.com",
                    "gaia_id": "110764874488579028607",
                },
                "Profile 28": {
                    "name": "Campus",
                    "user_name": "campusaxis0@gmail.com",
                    "gaia_id": "100231168425778903964",
                },
            }
        }
    }
    mock_local_state.write_text(json.dumps(valid_data), encoding="utf-8")
    guard_valid = IsolationGuard(local_state_path=mock_local_state)
    report_valid = guard_valid.verify_environment()
    assert report_valid["status"] == "SAFE"


def test_whitespace_url_bypass():
    """Vulnerability 1: Test whitespace-only URLs cannot bypass validation."""
    guard = IsolationGuard()

    # Whitespace strings must return False
    assert guard.validate_target_url("   ") is False
    assert guard.validate_target_url("\t\n\r ") is False
    assert guard.validate_target_url("   \t   ") is False

    # Whitespace strings with raise_on_violation=True must raise QuarantineViolationError with violation_type 'URL'
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url("   ", raise_on_violation=True)
    assert exc_info.value.violation_type == "URL"
    assert "empty or whitespace" in str(exc_info.value).lower()

    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url("\t\n ", raise_on_violation=True)
    assert exc_info.value.violation_type == "URL"

    # In assert_safe_operation, whitespace or empty URL must raise
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation({"profile_dir": "Profile 26", "url": "   "})
    assert exc_info.value.violation_type == "URL"

    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation({"profile_dir": "Profile 26", "url": ""})
    assert exc_info.value.violation_type == "URL"


def test_percent_encoded_domain_evasion():
    """Vulnerability 2: Test percent-encoded domain evasion attempts are detected."""
    guard = IsolationGuard()

    # Percent-encoded quarantined domains: linkedin.com (%6c%69%6e%6b%65%64%69%6e%2e%63%6f%6d)
    assert guard.is_quarantined_domain("https://%6c%69%6e%6b%65%64%69%6e%2e%63%6f%6d") is True
    assert guard.is_quarantined_domain("http://%6c%69%6e%6b%65%64%69%6e%2e%63%6f%6d/in/ghulam") is True
    assert guard.is_quarantined_domain("%6c%69%6e%6b%65%64%69%6e%2e%63%6f%6d") is True

    # Percent-encoded facebook.com (%66%61%63%65%62%6f%6f%6b%2e%63%6f%6d)
    assert guard.is_quarantined_domain("https://%66%61%63%65%62%6f%6f%6b%2e%63%6f%6d") is True
    assert guard.is_quarantined_domain("https://www.%66%61%63%65%62%6f%6f%6b.com") is True
    assert guard.is_quarantined_domain("https://sub.%66%62%2e%63%6f%6d") is True

    # Percent-encoded instagram.com (%69%6e%73%74%61%67%72%61%6d%2e%63%6f%6d) and instagr.am (%69%6e%73%74%61%67%72%2e%61%6d)
    assert guard.is_quarantined_domain("https://%69%6e%73%74%61%67%72%61%6d%2e%63%6f%6d") is True
    assert guard.is_quarantined_domain("https://%69%6e%73%74%61%67%72%2e%61%6d") is True

    # Percent-encoded messenger.com (%6d%65%73%73%65%6e%67%65%72%2e%63%6f%6d)
    assert guard.is_quarantined_domain("https://%6d%65%73%73%65%6e%67%65%72%2e%63%6f%6d") is True

    # Full percent-encoded scheme + domain (https%3A%2F%2Flinkedin.com)
    assert guard.is_quarantined_domain("https%3A%2F%2Flinkedin.com") is True

    # validate_target_url must reject percent-encoded quarantined domains
    assert guard.validate_target_url("https://%6c%69%6e%6b%65%64%69%6e%2e%63%6f%6d/feed") is False
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url("https://%6c%69%6e%6b%65%64%69%6e%2e%63%6f%6d/feed", raise_on_violation=True)
    assert exc_info.value.violation_type == "DOMAIN"


def test_percent_encoded_identity_and_email_evasion():
    """Vulnerability 3: Test percent-encoded personal identifiers and emails are detected."""
    guard = IsolationGuard()

    # Quarantined identifier: ghulammujtaba1005 -> %67%68%75%6c%61%6d%6d%75%6a%74%61%62%611005
    encoded_ident = "%67%68%75%6c%61%6d%6d%75%6a%74%61%62%611005"
    assert guard.validate_target_url(f"https://github.com/{encoded_ident}") is False
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url(f"https://github.com/{encoded_ident}", raise_on_violation=True)
    assert exc_info.value.violation_type == "IDENTITY"

    # Query param leak with encoded identifier
    assert guard.validate_target_url(f"https://example.com/api?user={encoded_ident}") is False
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url(f"https://example.com/api?user={encoded_ident}", raise_on_violation=True)
    assert exc_info.value.violation_type == "IDENTITY"

    # Quarantined email with encoded @ symbol: ghulammujtaba1005%40gmail.com
    encoded_email_at = "ghulammujtaba1005%40gmail.com"
    assert guard.validate_target_url(f"https://example.com/auth?email={encoded_email_at}") is False
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url(f"https://example.com/auth?email={encoded_email_at}", raise_on_violation=True)
    assert exc_info.value.violation_type == "IDENTITY"

    # Fully percent-encoded email: %67%68%75%6c%61%6d%6d%75%6a%74%61%62%611005%40gmail%2e%63%6f%6d
    full_encoded_email = "%67%68%75%6c%61%6d%6d%75%6a%74%61%62%611005%40gmail%2e%63%6f%6d"
    assert guard.validate_target_url(f"https://example.com/?ref={full_encoded_email}") is False
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.validate_target_url(f"https://example.com/?ref={full_encoded_email}", raise_on_violation=True)
    assert exc_info.value.violation_type == "IDENTITY"


def test_context_circular_recursion_guard():
    """Vulnerability 4a: Test circular dictionary/list structures do not cause RecursionError."""
    guard = IsolationGuard()

    # 1. Self-referential circular dictionary
    circular_dict = {
        "profile_dir": "Profile 26",
        "url": "https://www.megicode.com",
        "action": "crawl",
    }
    circular_dict["self"] = circular_dict
    guard.assert_safe_operation(circular_dict)  # Must complete without RecursionError

    # 2. Circular list reference
    circular_list = ["safe_string", 42]
    circular_list.append(circular_list)
    context_list = {
        "profile_dir": "Profile 26",
        "url": "https://www.megicode.com",
        "nested_items": circular_list,
    }
    guard.assert_safe_operation(context_list)  # Must complete without RecursionError

    # 3. Mutually circular dictionaries
    node_a = {"profile_dir": "Profile 26", "url": "https://www.megicode.com"}
    node_b = {"partner": node_a}
    node_a["partner"] = node_b
    guard.assert_safe_operation(node_a)  # Must complete without RecursionError

    # 4. Circular structure that ALSO contains a quarantine violation must still be caught
    bad_circular = {
        "profile_dir": "Profile 26",
        "url": "https://www.megicode.com",
        "leak_payload": "https://www.facebook.com/profile",
    }
    bad_circular["cycle"] = bad_circular
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation(bad_circular)
    assert exc_info.value.violation_type == "DOMAIN"


def test_context_deep_scan_quarantined_domain_detection():
    """Vulnerability 4b: Test context payload deep-scan catches quarantined domains and URLs."""
    guard = IsolationGuard()

    # Direct quarantined domain in arbitrary context property
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation({
            "profile_dir": "Profile 26",
            "url": "https://www.megicode.com",
            "referrer_site": "https://www.facebook.com",
        })
    assert exc_info.value.violation_type == "DOMAIN"
    assert "Quarantined domain detected in context payload" in str(exc_info.value)

    # Bare quarantined hostname in context property
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation({
            "profile_dir": "Profile 26",
            "url": "https://www.megicode.com",
            "data_source": "linkedin.com",
        })
    assert exc_info.value.violation_type == "DOMAIN"
    assert "Quarantined domain detected in context payload" in str(exc_info.value)

    # Nested payload with percent-encoded domain
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation({
            "profile_dir": "Profile 26",
            "url": "https://www.megicode.com",
            "audit": {
                "external_links": ["https://%69%6e%73%74%61%67%72%61%6d%2e%63%6f%6d/explore"]
            },
        })
    assert exc_info.value.violation_type == "DOMAIN"
    assert "Quarantined domain detected in context payload" in str(exc_info.value)

    # Text containing a quarantined domain token
    with pytest.raises(QuarantineViolationError) as exc_info:
        guard.assert_safe_operation({
            "profile_dir": "Profile 26",
            "url": "https://www.megicode.com",
            "notes": "Please also share to https://www.linkedin.com/feed when ready",
        })
    assert exc_info.value.violation_type == "DOMAIN"
    assert "Quarantined domain detected in context payload" in str(exc_info.value)


if __name__ == "__main__":
    test_domain_quarantine_exact_and_subdomains()
    test_url_validation_and_identity_leak_checks()
    test_browser_profile_checks()
    test_assert_safe_operation_context_scan()
    test_verify_environment_live()
    test_whitespace_url_bypass()
    test_percent_encoded_domain_evasion()
    test_percent_encoded_identity_and_email_evasion()
    test_context_circular_recursion_guard()
    test_context_deep_scan_quarantined_domain_detection()
    print("ALL test_isolation_guard tests passed successfully!")
