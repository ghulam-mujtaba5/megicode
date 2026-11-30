"""
Outreach Pipeline & Dossier Validator CLI
MegiCode Outreach Engine (e:\\megicode\\outreach)
Author: MegiCode Engineering (https://megicode.com | megicode.tech)
"""
import os
import sys
import json
import argparse
from pathlib import Path
from typing import Dict, List, Any, Tuple

import re

# Strict RFC-compliant email regex pattern
EMAIL_REGEX = re.compile(r"^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$")

def is_valid_email(email: str) -> bool:
    """Validate email string strictly against RFC-compliant pattern."""
    if not isinstance(email, str):
        return False
    return bool(EMAIL_REGEX.match(email))

# Try importing jsonschema, else fallback to basic dictionary checks
try:
    import jsonschema
    HAS_JSONSCHEMA = True
    FORMAT_CHECKER = jsonschema.FormatChecker()

    # Register strict RFC email validation on jsonschema FormatChecker
    @FORMAT_CHECKER.checks("email")
    def _validate_rfc_email(instance: Any) -> bool:
        return is_valid_email(instance)
except ImportError:
    HAS_JSONSCHEMA = False
    FORMAT_CHECKER = None

# 1. Profile Schema (targets/<vertical>/<slug>/profile.json)
PROFILE_SCHEMA = {
    "$schema": "http://json-schema.org/draft-07/schema#",
    "title": "TargetDossierProfile",
    "type": "object",
    "required": [
        "id",
        "slug",
        "company_name",
        "domain",
        "website",
        "industry_vertical",
        "status",
        "tech_stack",
        "decision_makers",
        "mx_records",
        "notes"
    ],
    "properties": {
        "id": {
            "type": "string",
            "pattern": "^MEGI-LEAD-\\d{4}-\\d{3,4}$",
            "description": "Unique canonical identifier e.g. MEGI-LEAD-2026-001"
        },
        "slug": {
            "type": "string",
            "pattern": "^[a-z0-9-]+$",
            "description": "Target filesystem slug e.g. placeco"
        },
        "company_name": { "type": "string", "minLength": 1 },
        "domain": {
            "type": "string",
            "pattern": "^[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
            "description": "Clean target domain e.g. placeco.co"
        },
        "website": {
            "type": "string",
            "format": "uri",
            "description": "Full HTTPS URL e.g. https://placeco.co/"
        },
        "industry_vertical": {
            "type": "string",
            "enum": ["healthcare", "marketplaces", "ai_saas", "edtech", "fintech"]
        },
        "status": {
            "type": "string",
            "enum": [
                "lead_identified",
                "audit_completed",
                "pitch_generated",
                "synced_sheets",
                "synced_hubspot",
                "contacted",
                "warm_reply",
                "meeting_booked",
                "proposal_delivered",
                "closed_won",
                "closed_lost",
                "nurture"
            ]
        },
        "stage_history": {
            "type": "array",
            "items": {
                "type": "object",
                "required": ["stage", "timestamp", "actor"],
                "properties": {
                    "stage": { "type": "string" },
                    "timestamp": { "type": "string" },
                    "actor": { "type": "string" },
                    "note": { "type": "string" }
                }
            }
        },
        "tech_stack": {
            "type": "object",
            "required": ["frontend", "backend_database", "prototype_tool", "hosting"],
            "properties": {
                "frontend": { "type": "string" },
                "backend_database": { "type": "string" },
                "prototype_tool": { "type": "string" },
                "hosting": { "type": "string" },
                "auth_system": { "type": "string" },
                "detected_libraries": {
                    "type": "array",
                    "items": { "type": "string" }
                }
            }
        },
        "decision_makers": {
            "type": "array",
            "minItems": 1,
            "items": {
                "type": "object",
                "required": [
                    "name",
                    "title",
                    "email",
                    "verification_status",
                    "verification_sources"
                ],
                "properties": {
                    "name": {
                        "type": "object",
                        "required": ["full_name"],
                        "properties": {
                            "full_name": { "type": "string", "minLength": 1 },
                            "first_name": { "type": "string" },
                            "last_name": { "type": "string" }
                        }
                    },
                    "title": { "type": "string", "minLength": 1 },
                    "email": { "type": "string", "format": "email" },
                    "linkedin": { "type": "string" },
                    "verification_status": {
                        "type": "string",
                        "enum": ["verified_smtp", "pattern_match", "catch_all", "unverified"]
                    },
                    "verification_sources": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "required": ["source", "verified_at", "confidence"],
                            "properties": {
                                "source": { "type": "string" },
                                "verified_at": { "type": "string" },
                                "confidence": {
                                    "type": "string",
                                    "enum": ["high", "medium", "low"]
                                },
                                "details": { "type": "string" }
                            }
                        }
                    }
                }
            }
        },
        "mx_records": {
            "type": "array",
            "minItems": 1,
            "items": {
                "type": "object",
                "required": ["host", "priority", "provider", "verified_at"],
                "properties": {
                    "host": { "type": "string" },
                    "priority": { "type": "integer" },
                    "provider": { "type": "string" },
                    "verified_at": { "type": "string" }
                }
            }
        },
        "osint_discovery": {
            "type": "object",
            "properties": {
                "platform": {
                    "type": "string",
                    "enum": ["upwork", "freelancer", "contra", "yc_founder_match", "google_dork", "direct_web"]
                },
                "posting_title": { "type": "string" },
                "posting_url": { "type": ["string", "null"] },
                "discovered_at": { "type": "string" },
                "clues_matched": {
                    "type": "array",
                    "items": { "type": "string" }
                }
            }
        },
        "audit_summary": {
            "type": "object",
            "properties": {
                "audit_score": {
                    "type": ["integer", "null"],
                    "minimum": 0,
                    "maximum": 100
                },
                "rls_status": {
                    "type": "string",
                    "enum": ["hardened", "permissive", "missing", "unknown"]
                },
                "storage_security": {
                    "type": "string",
                    "enum": ["secure_private_signed", "public_unauthenticated", "unknown"]
                },
                "security_headers_missing": {
                    "type": "array",
                    "items": { "type": "string" }
                },
                "hipaa_phi_risk": {
                    "type": "string",
                    "enum": ["critical", "high", "medium", "low", "none", "unknown"]
                },
                "key_vulnerabilities": {
                    "type": "array",
                    "items": { "type": "string" }
                }
            }
        },
        "notes": {
            "type": ["string", "array"],
            "description": "Unstructured or structured reconnaissance notes"
        },
        "crm_sync": {
            "type": "object",
            "properties": {
                "sheets_synced": { "type": "boolean", "default": False },
                "sheets_synced_at": { "type": ["string", "null"] },
                "hubspot_synced": { "type": "boolean", "default": False },
                "hubspot_synced_at": { "type": ["string", "null"] },
                "hubspot_contact_id": { "type": ["string", "null"] },
                "hubspot_deal_id": { "type": ["string", "null"] }
            }
        }
    }
}

# 2. Master Pipeline Schema
MASTER_PIPELINE_SCHEMA = {
    "$schema": "http://json-schema.org/draft-07/schema#",
    "title": "MasterPipelineRegistry",
    "type": "object",
    "required": ["version", "updated_at", "metrics", "leads"],
    "properties": {
        "version": { "type": "string" },
        "updated_at": { "type": "string" },
        "metrics": {
            "type": "object",
            "required": ["total_leads", "by_status", "sheets_synced_count", "hubspot_synced_count"],
            "properties": {
                "total_leads": { "type": "integer", "minimum": 0 },
                "by_status": {
                    "type": "object",
                    "additionalProperties": { "type": "integer" }
                },
                "by_vertical": {
                    "type": "object",
                    "additionalProperties": { "type": "integer" }
                },
                "sheets_synced_count": { "type": "integer", "minimum": 0 },
                "hubspot_synced_count": { "type": "integer", "minimum": 0 },
                "average_audit_score": { "type": ["number", "null"] }
            }
        },
        "leads": {
            "type": "array",
            "items": {
                "type": "object",
                "required": [
                    "id",
                    "slug",
                    "company_name",
                    "website",
                    "target_vertical",
                    "status",
                    "decision_maker",
                    "audit_score",
                    "dates",
                    "crm_sync"
                ],
                "properties": {
                    "id": { "type": "string", "pattern": "^MEGI-LEAD-\\d{4}-\\d{3,4}$" },
                    "slug": { "type": "string", "pattern": "^[a-z0-9-]+$" },
                    "company_name": { "type": "string" },
                    "website": { "type": "string", "format": "uri" },
                    "target_vertical": { "type": "string" },
                    "status": {
                        "type": "string",
                        "enum": [
                            "lead_identified",
                            "audit_completed",
                            "pitch_generated",
                            "synced_sheets",
                            "synced_hubspot",
                            "contacted",
                            "warm_reply",
                            "meeting_booked",
                            "proposal_delivered",
                            "closed_won",
                            "closed_lost",
                            "nurture"
                        ]
                    },
                    "decision_maker": {
                        "type": "object",
                        "required": ["name", "title", "email", "verification_status"],
                        "properties": {
                            "name": { "type": "string" },
                            "title": { "type": "string" },
                            "email": { "type": "string", "format": "email" },
                            "linkedin_url": { "type": "string" },
                            "verification_status": { "type": "string" }
                        }
                    },
                    "tech_stack": {
                        "type": "object",
                        "properties": {
                            "summary": { "type": "string" },
                            "frontend": { "type": "string" },
                            "backend": { "type": "string" },
                            "database": { "type": "string" }
                        }
                    },
                    "audit_score": { "type": ["integer", "null"], "minimum": 0, "maximum": 100 },
                    "key_vulnerability": { "type": ["string", "null"] },
                    "offer_tier": { "type": "string" },
                    "dates": {
                        "type": "object",
                        "required": ["identified_at", "updated_at"],
                        "properties": {
                            "identified_at": { "type": "string" },
                            "audit_completed_at": { "type": ["string", "null"] },
                            "pitch_generated_at": { "type": ["string", "null"] },
                            "synced_sheets_at": { "type": ["string", "null"] },
                            "synced_hubspot_at": { "type": ["string", "null"] },
                            "last_contacted_at": { "type": ["string", "null"] },
                            "updated_at": { "type": "string" }
                        }
                    },
                    "crm_sync": {
                        "type": "object",
                        "required": ["sheets_synced", "hubspot_synced"],
                        "properties": {
                            "sheets_synced": { "type": "boolean" },
                            "sheets_row": { "type": ["integer", "null"] },
                            "hubspot_synced": { "type": "boolean" },
                            "hubspot_contact_id": { "type": ["string", "null"] },
                            "hubspot_deal_id": { "type": ["string", "null"] }
                        }
                    },
                    "outreach_delivery": {
                        "type": "object",
                        "properties": {
                            "sending_domain": { "type": "string" },
                            "sender_email": { "type": "string" },
                            "cadence_step": { "type": "string" },
                            "followup_count": { "type": "integer" }
                        }
                    },
                    "paths": {
                        "type": "object",
                        "properties": {
                            "profile_path": { "type": ["string", "null"] },
                            "audit_path": { "type": ["string", "null"] },
                            "pitch_path": { "type": ["string", "null"] },
                            "notes_path": { "type": ["string", "null"] }
                        }
                    }
                }
            }
        }
    }
}

# 3. Sync Queue Schema
SYNC_QUEUE_SCHEMA = {
    "$schema": "http://json-schema.org/draft-07/schema#",
    "title": "SyncQueue",
    "type": "object",
    "required": ["queue_version", "updated_at", "stats", "jobs"],
    "properties": {
        "queue_version": { "type": "string" },
        "updated_at": { "type": "string" },
        "stats": {
            "type": "object",
            "required": ["total_jobs", "pending", "in_progress", "completed", "failed"],
            "properties": {
                "total_jobs": { "type": "integer", "minimum": 0 },
                "pending": { "type": "integer", "minimum": 0 },
                "in_progress": { "type": "integer", "minimum": 0 },
                "completed": { "type": "integer", "minimum": 0 },
                "failed": { "type": "integer", "minimum": 0 }
            }
        },
        "jobs": {
            "type": "array",
            "items": {
                "type": "object",
                "required": [
                    "job_id",
                    "action",
                    "lead_id",
                    "target_slug",
                    "destinations",
                    "priority",
                    "status",
                    "retry_count",
                    "max_retries",
                    "destination_results",
                    "payload_snapshot",
                    "created_at"
                ],
                "properties": {
                    "job_id": { "type": "string", "pattern": "^SYNC-JOB-\\d{4}-\\d{4}$" },
                    "action": {
                        "type": "string",
                        "enum": ["upsert_lead", "update_status", "sync_audit", "sync_outreach"]
                    },
                    "lead_id": { "type": "string", "pattern": "^MEGI-LEAD-\\d{4}-\\d{3,4}$" },
                    "target_slug": { "type": "string", "pattern": "^[a-z0-9-]+$" },
                    "destinations": {
                        "type": "array",
                        "items": { "type": "string", "enum": ["google_sheets", "hubspot"] },
                        "minItems": 1
                    },
                    "priority": { "type": "string", "enum": ["high", "normal", "low"] },
                    "status": {
                        "type": "string",
                        "enum": ["pending", "in_progress", "completed", "partially_completed", "failed"]
                    },
                    "retry_count": { "type": "integer", "minimum": 0 },
                    "max_retries": { "type": "integer", "minimum": 1 },
                    "next_retry_at": { "type": ["string", "null"] },
                    "destination_results": {
                        "type": "object",
                        "required": ["google_sheets", "hubspot"],
                        "properties": {
                            "google_sheets": {
                                "type": "object",
                                "required": ["status"],
                                "properties": {
                                    "status": { "type": "string", "enum": ["pending", "synced", "failed", "skipped"] },
                                    "synced_at": { "type": ["string", "null"] },
                                    "row_id": { "type": ["integer", "null"] },
                                    "error": { "type": ["string", "null"] }
                                }
                            },
                            "hubspot": {
                                "type": "object",
                                "required": ["status"],
                                "properties": {
                                    "status": { "type": "string", "enum": ["pending", "synced", "failed", "skipped"] },
                                    "synced_at": { "type": ["string", "null"] },
                                    "hubspot_contact_id": { "type": ["string", "null"] },
                                    "hubspot_deal_id": { "type": ["string", "null"] },
                                    "error": { "type": ["string", "null"] }
                                }
                            }
                        }
                    },
                    "payload_snapshot": {
                        "type": "object",
                        "required": [
                            "lead_id",
                            "company_name",
                            "website",
                            "vertical",
                            "contact_name",
                            "contact_email",
                            "contact_role",
                            "linkedin_url",
                            "tech_stack",
                            "audit_score",
                            "key_vulnerability",
                            "pipeline_stage",
                            "outreach_domain",
                            "outreach_sender"
                        ]
                    },
                    "created_at": { "type": "string" },
                    "completed_at": { "type": ["string", "null"] }
                }
            }
        }
    }
}

def validate_profile_dict(profile_data: Dict[str, Any], filepath: str = "") -> Tuple[bool, List[str]]:
    errors = []
    if HAS_JSONSCHEMA:
        try:
            jsonschema.validate(instance=profile_data, schema=PROFILE_SCHEMA, format_checker=FORMAT_CHECKER)
        except jsonschema.ValidationError as e:
            errors.append(f"Schema validation error in {filepath}: {e.message} (path: {'/'.join(str(p) for p in e.path)})")
            return False, errors
    else:
        # Fallback basic checks
        required_keys = ["id", "slug", "company_name", "domain", "website", "industry_vertical", "status", "decision_makers", "mx_records"]
        for k in required_keys:
            if k not in profile_data:
                errors.append(f"Missing required key '{k}' in {filepath}")
    
    # Custom business logic validations
    decision_makers = profile_data.get("decision_makers")
    if not decision_makers:
        errors.append(f"At least one decision-maker is required in {filepath}")
    else:
        for idx, dm in enumerate(decision_makers):
            email = dm.get("email", "")
            if not is_valid_email(email):
                errors.append(f"Decision-maker #{idx} has invalid email '{email}' in {filepath}")
            if dm.get("verification_status") not in ["verified_smtp", "pattern_match", "catch_all", "unverified"]:
                errors.append(f"Invalid verification status '{dm.get('verification_status')}' in {filepath}")
                
    if not profile_data.get("mx_records"):
        errors.append(f"At least one MX record required in {filepath}")

    return len(errors) == 0, errors

def validate_master_pipeline_dict(pipeline_data: Dict[str, Any], filepath: str = "") -> Tuple[bool, List[str]]:
    errors = []
    if HAS_JSONSCHEMA:
        try:
            jsonschema.validate(instance=pipeline_data, schema=MASTER_PIPELINE_SCHEMA, format_checker=FORMAT_CHECKER)
        except jsonschema.ValidationError as e:
            errors.append(f"Master pipeline schema error in {filepath}: {e.message}")
            return False, errors
            
    leads = pipeline_data.get("leads") or []
    seen_ids = set()
    seen_slugs = set()
    for lead in leads:
        if not isinstance(lead, dict):
            continue
        lid = lead.get("id")
        slug = lead.get("slug")
        if lid in seen_ids:
            errors.append(f"Duplicate lead ID '{lid}' in master pipeline")
        seen_ids.add(lid)
        if slug in seen_slugs:
            errors.append(f"Duplicate slug '{slug}' in master pipeline")
        seen_slugs.add(slug)
        dm = lead.get("decision_maker") or {}
        email = dm.get("email", "")
        if email and not is_valid_email(email):
            errors.append(f"Lead '{lid}' has invalid decision-maker email '{email}' in master pipeline")
        
    return len(errors) == 0, errors

def validate_sync_queue_dict(queue_data: Dict[str, Any], filepath: str = "") -> Tuple[bool, List[str]]:
    errors = []
    if HAS_JSONSCHEMA:
        try:
            jsonschema.validate(instance=queue_data, schema=SYNC_QUEUE_SCHEMA, format_checker=FORMAT_CHECKER)
        except jsonschema.ValidationError as e:
            errors.append(f"Sync queue schema error in {filepath}: {e.message}")
            return False, errors
            
    jobs = queue_data.get("jobs") or []
    seen_jobs = set()
    for job in jobs:
        if not isinstance(job, dict):
            continue
        jid = job.get("job_id")
        if jid in seen_jobs:
            errors.append(f"Duplicate job ID '{jid}' in sync queue")
        seen_jobs.add(jid)
        snap = job.get("payload_snapshot") or {}
        email = snap.get("contact_email", "")
        if email and not is_valid_email(email):
            errors.append(f"Job '{jid}' payload snapshot has invalid email '{email}' in sync queue")
        
    return len(errors) == 0, errors

def run_validation(base_dir: str = r"e:\megicode\outreach") -> int:
    base_path = Path(base_dir)
    print(f"==================================================")
    print(f"MegiCode Outreach Engine: Dossier & Pipeline Audit")
    print(f"Target Directory: {base_path.resolve()}")
    print(f"==================================================")
    
    total_errors = []

    if not base_path.exists() or not base_path.is_dir():
        err_msg = f"Target outreach base directory does not exist or is not a directory: {base_path.resolve()}"
        total_errors.append(err_msg)
        print(f"[FAIL] {err_msg}")
        print(f"--------------------------------------------------")
        print(f"Validation FAILED with {len(total_errors)} error(s):")
        print(f"  * {err_msg}")
        return 1
    
    # 1. Check master_pipeline.json (MANDATORY CORE FILE)
    pipeline_file = base_path / "pipelines" / "master_pipeline.json"
    if not pipeline_file.is_file():
        err = f"Required core pipeline file missing: {pipeline_file.resolve()}"
        total_errors.append(err)
        print(f"[FAIL] Master Pipeline: {err}")
    elif pipeline_file.stat().st_size == 0:
        err = f"Required core pipeline file is empty (0 bytes): {pipeline_file.resolve()}"
        total_errors.append(err)
        print(f"[FAIL] Master Pipeline: {err}")
    else:
        try:
            with open(pipeline_file, "r", encoding="utf-8") as f:
                p_data = json.load(f)
            valid, errs = validate_master_pipeline_dict(p_data, str(pipeline_file))
            if valid:
                print(f"[OK] Master Pipeline: {pipeline_file} (Total leads: {len(p_data.get('leads') or [])})")
            else:
                total_errors.extend(errs)
                print(f"[FAIL] Master Pipeline: {pipeline_file}")
                for e in errs:
                    print(f"   - {e}")
        except Exception as ex:
            err = f"Failed to read/parse {pipeline_file}: {ex}"
            total_errors.append(err)
            print(f"[FAIL] Master Pipeline: {err}")
        
    # 2. Check sync_queue.json (MANDATORY CORE FILE)
    queue_file = base_path / "pipelines" / "sync_queue.json"
    if not queue_file.is_file():
        err = f"Required core pipeline file missing: {queue_file.resolve()}"
        total_errors.append(err)
        print(f"[FAIL] Sync Queue: {err}")
    elif queue_file.stat().st_size == 0:
        err = f"Required core pipeline file is empty (0 bytes): {queue_file.resolve()}"
        total_errors.append(err)
        print(f"[FAIL] Sync Queue: {err}")
    else:
        try:
            with open(queue_file, "r", encoding="utf-8") as f:
                q_data = json.load(f)
            valid, errs = validate_sync_queue_dict(q_data, str(queue_file))
            if valid:
                print(f"[OK] Sync Queue: {queue_file} (Total jobs: {len(q_data.get('jobs') or [])})")
            else:
                total_errors.extend(errs)
                print(f"[FAIL] Sync Queue: {queue_file}")
                for e in errs:
                    print(f"   - {e}")
        except Exception as ex:
            err = f"Failed to read/parse {queue_file}: {ex}"
            total_errors.append(err)
            print(f"[FAIL] Sync Queue: {err}")

    # 3. Check targets directory
    targets_dir = base_path / "targets"
    profile_count = 0
    if targets_dir.exists():
        for root, dirs, files in os.walk(targets_dir):
            if "profile.json" in files:
                profile_count += 1
                p_path = Path(root) / "profile.json"
                try:
                    with open(p_path, "r", encoding="utf-8") as f:
                        prof_data = json.load(f)
                    valid, errs = validate_profile_dict(prof_data, str(p_path))
                    if valid:
                        print(f"[OK] Target Profile: {prof_data.get('slug')} ({prof_data.get('company_name')})")
                    else:
                        total_errors.extend(errs)
                        print(f"[FAIL] Target Profile: {p_path}")
                        for e in errs:
                            print(f"   - {e}")
                except Exception as ex:
                    total_errors.append(f"Failed to read/parse {p_path}: {ex}")
        print(f"Scanned {profile_count} target profile(s) under {targets_dir}")
    else:
        print(f"[WARN] targets directory not found at {targets_dir}")
        
    print(f"--------------------------------------------------")
    if total_errors:
        print(f"Validation FAILED with {len(total_errors)} error(s):")
        for err in total_errors:
            print(f"  * {err}")
        return 1
    else:
        print("Validation PASSED: All inspected components are strictly compliant.")
        return 0

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Validate MegiCode outreach dossiers and pipelines.")
    parser.add_argument("--base-dir", default=r"e:\megicode\outreach", help="Path to outreach directory")
    args = parser.parse_args()
    sys.exit(run_validation(args.base_dir))
