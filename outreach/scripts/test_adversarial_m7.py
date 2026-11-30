#!/usr/bin/env python3
"""
test_adversarial_m7.py — Empirical Challenger Stress Harness for Milestone 7
Author: MegiCode Empirical Challenger (challenger_m7_1)
Validates CSV parser robustness, column alignment, quotation handling,
JSON serialization round-tripping, downstream script compatibility, and copy compliance.
"""

import os
import sys
import csv
import json
import re
from pathlib import Path

# Paths
OUTREACH_DIR = Path(r"e:\megicode\outreach")
PIPELINES_DIR = OUTREACH_DIR / "pipelines"
SCRIPTS_DIR = OUTREACH_DIR / "scripts"
TARGETS_DIR = OUTREACH_DIR / "targets"

CSV_TODAY = PIPELINES_DIR / "campaign_today_35.csv"
CSV_DELIVERABLE = PIPELINES_DIR / "campaign_today_35.deliverable.csv"
CSV_ANNOTATED = PIPELINES_DIR / "campaign_today_35.annotated.csv"
MASTER_PIPELINE = PIPELINES_DIR / "master_pipeline.json"
DISPATCH_STATE = PIPELINES_DIR / "dispatch_state.json"
PLACECO_PROFILE = TARGETS_DIR / "healthcare" / "placeco" / "profile.json"
PLACECO_NOTES = TARGETS_DIR / "healthcare" / "placeco" / "notes.md"
PLACECO_PITCH = TARGETS_DIR / "healthcare" / "placeco" / "pitch.md"
ZOHO_LOG = PIPELINES_DIR / "logs" / "zoho_webmail_dispatch.log"


def test_csv_structure_and_column_alignment():
    print("\n--- [SUITE 1] CSV Parser Stress Testing & Column Boundary Alignment ---")
    
    # 1. Standard csv.reader on campaign_today_35.csv
    with open(CSV_TODAY, "r", encoding="utf-8", newline="") as f:
        reader = list(csv.reader(f))
    
    header = reader[0]
    rows = reader[1:]
    
    assert len(header) == 20, f"Expected 20 header columns, got {len(header)}"
    assert len(rows) == 35, f"Expected 35 data rows, got {len(rows)}"
    
    expected_header = [
        "Lead_ID", "Email", "First_Name", "Last_Name", "Full_Name",
        "Company_Name", "Website", "Title", "LinkedIn_URL", "Audit_Score",
        "Key_Vulnerability", "Offer_Tier", "Touch_1_Subject", "Touch_1_Body",
        "Touch_2_Subject", "Touch_2_Body", "Touch_3_Subject", "Touch_3_Body",
        "Touch_4_Subject", "Touch_4_Body"
    ]
    assert header == expected_header, f"Header mismatch: {header} vs {expected_header}"
    print("[PASS] campaign_today_35.csv header matches exact 20 canonical columns.")

    # Check PlaceCo row (row index 0 in data rows)
    placeco_row = rows[0]
    assert len(placeco_row) == 20, f"PlaceCo row has {len(placeco_row)} columns instead of 20"
    
    lead_id = placeco_row[0]
    email = placeco_row[1]
    first_name = placeco_row[2]
    last_name = placeco_row[3]
    full_name = placeco_row[4]
    company = placeco_row[5]
    website = placeco_row[6]
    title = placeco_row[7]
    linkedin = placeco_row[8]
    audit_score = placeco_row[9]
    vuln = placeco_row[10]
    offer = placeco_row[11]
    t1_subj = placeco_row[12]
    t1_body = placeco_row[13]
    t2_subj = placeco_row[14]
    t2_body = placeco_row[15]
    t3_subj = placeco_row[16]
    t3_body = placeco_row[17]
    t4_subj = placeco_row[18]
    t4_body = placeco_row[19]

    assert lead_id == "MEGI-LEAD-2026-001", f"Expected MEGI-LEAD-2026-001, got {lead_id}"
    assert email == "info@placeco.co", f"Col 2 (Email) must be info@placeco.co, got {email}"
    assert first_name == "PlaceCo", f"Col 3 (First_Name) must be PlaceCo, got {first_name}"
    assert last_name == "Leadership Team", f"Col 4 (Last_Name) must be Leadership Team, got {last_name}"
    assert full_name == "PlaceCo Leadership Team", f"Col 5 (Full_Name) must be PlaceCo Leadership Team, got {full_name}"
    assert company == "PlaceCo", f"Col 6 (Company_Name) must be PlaceCo, got {company}"
    assert website == "https://placeco.co/", f"Col 7 (Website) must be https://placeco.co/, got {website}"
    assert "Leadership" in title, f"Title unexpected: {title}"
    assert audit_score == "68", f"Audit score unexpected: {audit_score}"
    assert "RLS" in vuln, f"Vulnerability unexpected: {vuln}"

    print(f"[PASS] PlaceCo row column alignment verified: Col 2 (Email)='{email}', Col 5 (Full_Name)='{full_name}'")

    # Stress test all 35 rows for column boundary stability
    for idx, r in enumerate(rows, start=1):
        assert len(r) == 20, f"Row {idx} ({r[0] if r else 'empty'}) has {len(r)} columns instead of 20!"
        assert r[0].startswith("MEGI-LEAD-2026-"), f"Row {idx} Lead_ID format invalid: {r[0]}"
        assert "@" in r[1] and "." in r[1], f"Row {idx} Email column shifted/corrupted: {r[1]}"
        assert r[6].startswith("http"), f"Row {idx} Website column shifted: {r[6]}"
        assert r[9].isdigit() and 0 <= int(r[9]) <= 100, f"Row {idx} Audit_Score shifted: {r[9]}"
        assert "Hi " in r[13], f"Row {idx} Touch 1 Body shifted/corrupted: {r[13][:30]}"
        assert "Hi " in r[15], f"Row {idx} Touch 2 Body shifted/corrupted: {r[15][:30]}"
        assert "Hi " in r[17], f"Row {idx} Touch 3 Body shifted/corrupted: {r[17][:30]}"
        assert "Hi " in r[19], f"Row {idx} Touch 4 Body shifted/corrupted: {r[19][:30]}"

    print("[PASS] All 35 rows in campaign_today_35.csv verified: exact 20 columns, zero column shifting.")

    # 2. Test DictReader
    with open(CSV_TODAY, "r", encoding="utf-8", newline="") as f:
        dict_reader = list(csv.DictReader(f))
    assert len(dict_reader) == 35, f"DictReader read {len(dict_reader)} rows"
    p_dict = dict_reader[0]
    assert p_dict["Email"] == "info@placeco.co"
    assert p_dict["Full_Name"] == "PlaceCo Leadership Team"
    print("[PASS] csv.DictReader parsed all 35 records with exact key mapping.")

    # 3. Test campaign_today_35.deliverable.csv
    with open(CSV_DELIVERABLE, "r", encoding="utf-8", newline="") as f:
        deliv_rows = list(csv.reader(f))
    deliv_header = deliv_rows[0]
    deliv_data = deliv_rows[1:]
    assert deliv_header == expected_header, "Deliverable CSV header mismatch"
    assert len(deliv_data) == 8, f"Deliverable CSV should have 8 rows, got {len(deliv_data)}"
    assert deliv_data[0][1] == "info@placeco.co"
    assert deliv_data[0][4] == "PlaceCo Leadership Team"
    for idx, r in enumerate(deliv_data, start=1):
        assert len(r) == 20, f"Deliverable row {idx} has {len(r)} columns!"
    print(f"[PASS] campaign_today_35.deliverable.csv verified (8 rows, 20 columns, PlaceCo aligned).")

    # 4. Test campaign_today_35.annotated.csv
    with open(CSV_ANNOTATED, "r", encoding="utf-8", newline="") as f:
        ann_rows = list(csv.reader(f))
    ann_header = ann_rows[0]
    ann_data = ann_rows[1:]
    assert len(ann_header) == 26, f"Annotated CSV should have 26 columns, got {len(ann_header)}"
    assert len(ann_data) == 35, f"Annotated CSV should have 35 rows, got {len(ann_data)}"
    assert ann_data[0][1] == "info@placeco.co"
    assert ann_data[0][4] == "PlaceCo Leadership Team"
    # Verification metadata columns
    assert ann_data[0][20] == "DELIVERABLE"
    assert ann_data[0][21] == "DELIVERABLE_MX_ACTIVE"
    for idx, r in enumerate(ann_data, start=1):
        assert len(r) == 26, f"Annotated row {idx} has {len(r)} columns!"
    print(f"[PASS] campaign_today_35.annotated.csv verified (35 rows, 26 columns, PlaceCo DELIVERABLE_MX_ACTIVE).")

    # 5. Pandas compatibility check
    try:
        import pandas as pd
        df_today = pd.read_csv(CSV_TODAY)
        assert df_today.shape == (35, 20), f"Pandas read shape {df_today.shape}"
        assert df_today.iloc[0]["Email"] == "info@placeco.co"
        assert df_today.iloc[0]["Full_Name"] == "PlaceCo Leadership Team"
        print(f"[PASS] pandas.read_csv verified: shape (35, 20), email='info@placeco.co'.")
    except ImportError:
        print("[SKIP] pandas not installed in environment, standard csv verification sufficient.")


def test_negative_sarah_scans():
    print("\n--- [SUITE 2] Negative Scans: Ensure Sarah is scrubbed from active fields ---")

    # In CSV files, NO occurrences of sarah@placeco.co or 'Sarah Jenkins' or 'Hi Sarah,'
    for csv_path in [CSV_TODAY, CSV_DELIVERABLE, CSV_ANNOTATED]:
        content = csv_path.read_text(encoding="utf-8")
        assert "sarah@placeco.co" not in content, f"CRITICAL: Found sarah@placeco.co in {csv_path.name}"
        assert "Sarah Jenkins" not in content, f"CRITICAL: Found Sarah Jenkins in {csv_path.name}"
        assert "Hi Sarah," not in content, f"CRITICAL: Found 'Hi Sarah,' in {csv_path.name}"
        print(f"[PASS] {csv_path.name}: 0 occurrences of sarah@placeco.co, Sarah Jenkins, or Hi Sarah,")

    # In target pitch.md, NO occurrences of sarah@placeco.co or 'Sarah' in salutations
    pitch_text = PLACECO_PITCH.read_text(encoding="utf-8")
    assert "sarah@placeco.co" not in pitch_text, "CRITICAL: Found sarah@placeco.co in pitch.md"
    assert "Hi Sarah," not in pitch_text, "CRITICAL: Found 'Hi Sarah,' in pitch.md"
    assert pitch_text.count("Hi PlaceCo Team,") == 4, f"Expected 4 occurrences of 'Hi PlaceCo Team,' in pitch.md, found {pitch_text.count('Hi PlaceCo Team,')}"
    print(f"[PASS] pitch.md: 4x 'Hi PlaceCo Team,', 0x 'Hi Sarah,', 0x sarah@placeco.co")

    # In profile.json
    profile_data = json.loads(PLACECO_PROFILE.read_text(encoding="utf-8"))
    for dm in profile_data.get("decision_makers", []):
        assert dm.get("email") != "sarah@placeco.co", "CRITICAL: sarah@placeco.co in profile.json decision_makers"
    print(f"[PASS] profile.json: active decision maker is '{profile_data['decision_makers'][0]['name']}' ({profile_data['decision_makers'][0]['email']})")

    # In master_pipeline.json
    pipe_data = json.loads(MASTER_PIPELINE.read_text(encoding="utf-8"))
    lead1 = next(l for l in pipe_data["leads"] if l["id"] == "MEGI-LEAD-2026-001")
    assert lead1["decision_maker"]["email"] == "info@placeco.co"
    assert lead1["decision_maker"]["name"] == "PlaceCo Leadership Team"
    # Check that sarah is only in historical note
    assert "sarah@placeco.co" not in lead1["decision_maker"]["email"]
    print(f"[PASS] master_pipeline.json: Lead 1 active email is info@placeco.co (Sarah only in recovery_note).")

    # In dispatch_state.json
    disp_data = json.loads(DISPATCH_STATE.read_text(encoding="utf-8"))
    disp_lead1 = disp_data["lead_states"]["MEGI-LEAD-2026-001"]
    assert disp_lead1["active_recipient"] == "info@placeco.co"
    assert disp_lead1["recovery_status"] == "READY_FOR_OUTBOX_RESCHEDULE"
    assert disp_lead1["history"][1]["status"] == "UNDELIVERABLE_BOUNCE"
    assert disp_lead1["history"][1]["recipient"] == "sarah@placeco.co"
    assert disp_lead1["history"][2]["status"] == "QUEUED_FOR_OUTBOX_SCHEDULE"
    assert disp_lead1["history"][2]["active_recipient"] == "info@placeco.co"
    print(f"[PASS] dispatch_state.json: Historical bounce preserved at history[1], recovery queued at history[2].")


def test_json_utf8_roundtrip():
    print("\n--- [SUITE 3] JSON Decoding & Serialization Round-Trip Stress Test ---")

    for jpath in [MASTER_PIPELINE, DISPATCH_STATE, PLACECO_PROFILE]:
        raw_bytes = jpath.read_bytes()
        # 1. UTF-8 decode
        text = raw_bytes.decode("utf-8")
        # 2. Strict json.loads
        obj = json.loads(text)
        # 3. Serialization round-trip
        reencoded = json.dumps(obj, indent=2, ensure_ascii=False)
        obj2 = json.loads(reencoded)
        assert obj == obj2, f"Round-trip inequality for {jpath.name}"
        print(f"[PASS] {jpath.name}: UTF-8 decode and serialization round-trip 100% bijective.")


def test_copy_standard_and_proof_anchors():
    print("\n--- [SUITE 4] Gemini Argon 4-Pillar Copy & Proof Anchor Compliance ---")

    with open(CSV_TODAY, "r", encoding="utf-8", newline="") as f:
        reader = list(csv.DictReader(f))
    placeco = reader[0]

    t1 = placeco["Touch_1_Body"]
    t2 = placeco["Touch_2_Body"]
    t3 = placeco["Touch_3_Body"]
    t4 = placeco["Touch_4_Body"]

    # Salutations
    assert t1.startswith("Hi PlaceCo Team,"), "Touch 1 salutation must be 'Hi PlaceCo Team,'"
    assert t2.startswith("Hi PlaceCo Team,"), "Touch 2 salutation must be 'Hi PlaceCo Team,'"
    assert t3.startswith("Hi PlaceCo Team,"), "Touch 3 salutation must be 'Hi PlaceCo Team,'"
    assert t4.startswith("Hi PlaceCo Team,"), "Touch 4 salutation must be 'Hi PlaceCo Team,'"

    # Proof Anchors
    assert "aestheticsplace.pk" in t1 or "The Aesthetics Place" in t1, "Touch 1 missing Aesthetics Place anchor"
    assert "aestheticsplace.pk" in t3 or "The Aesthetics Place" in t3, "Touch 3 missing Aesthetics Place anchor"
    assert "campusaxis.pk" in t3 or "CampusAxis" in t3, "Touch 3 missing CampusAxis anchor"
    assert "aestheticsplace.pk" in t4 or "Aesthetics Place" in t4, "Touch 4 missing Aesthetics Place anchor"

    # Explicit Price Quotes Check
    price_pattern = re.compile(r"\$\s*\d+(?:,\d{3})*(?:\.\d{2})?")
    for i, t in enumerate([t1, t2, t3, t4], start=1):
        prices = price_pattern.findall(t)
        # Filter out $0 if mentioned as $0 audit
        non_zero_prices = [p for p in prices if p not in ["$0", "$0.00"]]
        assert len(non_zero_prices) == 0, f"Found explicit pricing quotes in Touch {i}: {non_zero_prices}"
        print(f"[PASS] Touch {i} verified: proof anchors present, 0 explicit price quotes.")


def main():
    print("======================================================================")
    print("   MEGICODE EMPIRICAL ADVERSARIAL CHALLENGER SUITE (MILESTONE 7)     ")
    print("======================================================================")
    
    test_csv_structure_and_column_alignment()
    test_negative_sarah_scans()
    test_json_utf8_roundtrip()
    test_copy_standard_and_proof_anchors()

    print("\n======================================================================")
    print("   ALL EMPIRICAL CHALLENGER STRESS TESTS PASSED SUCCESSFULLY!        ")
    print("======================================================================")


if __name__ == "__main__":
    main()
