import json
import urllib.request
from pathlib import Path

MCP_URL = "https://mail-sending-replies-946323577.zohomcp.com/mcp/ed12a165bb2dae2ab1a5a274081db67f/message"
MASTER_PATH = Path("e:/megicode/outreach/pipelines/master_pipeline.json")

def mcp_call(method, params, req_id=1):
    payload = {"jsonrpc": "2.0", "id": req_id, "method": method, "params": params}
    req = urllib.request.Request(MCP_URL, data=json.dumps(payload).encode("utf-8"), headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))

def enrich():
    with open(MASTER_PATH, "r", encoding="utf-8") as f:
        master_data = json.load(f)

    leads = master_data["leads"]

    # 1. Fetch all leads from Zoho CRM
    print("Fetching all Zoho CRM leads via native MCP...")
    all_crm_leads = []
    page = 1
    more_records = True

    while more_records and page <= 10:
        call_params = {
            "name": "ZohoCRM_getLeadsRecords",
            "arguments": {
                "query_params": {
                    "fields": "First_Name,Last_Name,Company,Email,id,Description",
                    "page": page,
                    "per_page": 200
                }
            }
        }
        try:
            res = mcp_call("tools/call", call_params, req_id=500+page)
            txt = res.get("result", {}).get("content", [{}])[0].get("text", "")
            if not txt:
                break
            parsed = json.loads(txt)
            records = parsed.get("data", {}).get("data", [])
            info = parsed.get("data", {}).get("info", {})
            all_crm_leads.extend(records)
            print(f"  Page {page}: fetched {len(records)} records (more: {info.get('more_records', False)})")
            more_records = info.get("more_records", False)
            page += 1
        except Exception as e:
            print(f"  Page {page} error: {e}")
            break

    print(f"Total Zoho CRM records retrieved: {len(all_crm_leads)}")

    # 2. Map CRM records by email and MegiCode ID
    email_to_crm = {}
    id_to_crm = {}
    for r in all_crm_leads:
        em = (r.get("Email") or "").strip().lower()
        if em:
            email_to_crm[em] = r.get("id")
        desc = r.get("Description") or ""
        if "MegiCode ID:" in desc:
            parts = desc.split("MegiCode ID:")
            if len(parts) > 1:
                mid = parts[1].split("|")[0].strip()
                if mid:
                    id_to_crm[mid] = r.get("id")

    # 3. Enrich master leads
    matched = 0
    for lead in leads:
        lid = lead.get("id") or lead.get("lead_id")
        contact = lead.get("decision_maker") or lead.get("contact") or {}
        email = (contact.get("email") or "").strip().lower()

        crm_id = email_to_crm.get(email) or id_to_crm.get(lid)
        if "crm_sync" not in lead:
            lead["crm_sync"] = {}

        lead["crm_sync"]["primary_crm"] = "zoho_crm"
        lead["crm_sync"]["hubspot_ignored"] = True
        if crm_id:
            lead["crm_sync"]["zoho_crm_lead_id"] = crm_id
            lead["crm_sync"]["zoho_crm_synced"] = True
            matched += 1
        else:
            lead["crm_sync"]["zoho_crm_synced"] = False

    master_data["metrics"]["zoho_crm_leads_synced"] = matched
    master_data["metrics"]["primary_crm"] = "zoho_crm"
    master_data["metrics"]["hubspot_status"] = "paused_ignored"

    with open(MASTER_PATH, "w", encoding="utf-8") as f:
        json.dump(master_data, f, indent=2)

    print(f"Successfully enriched {matched}/{len(leads)} leads with Zoho CRM IDs in master_pipeline.json!")

if __name__ == "__main__":
    enrich()
