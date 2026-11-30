"""
test_m6_verification_engine.py — Milestone 6 Email Verification Engine Test Suite
Canonical wrapper exposing all verification engine test cases from test_verify_recipients.py.
"""
import sys
from pathlib import Path

# Add scripts directory to sys.path
scripts_dir = Path(__file__).resolve().parent
if str(scripts_dir) not in sys.path:
    sys.path.insert(0, str(scripts_dir))

from test_verify_recipients import *
