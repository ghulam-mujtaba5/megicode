import json
import csv
import urllib.request
import time
from pathlib import Path

MCP_URL = "https://mail-sending-replies-946323577.zohomcp.com/mcp/ed12a165bb2dae2ab1a5a274081db67f/message"

with open("e:/megicode/outreach/pipelines/master_pipeline.json", "r", encoding="utf-8") as f:
    master = json.load(f)["leads"]

with open("e:/megicode/outreach/pipelines/quarantine_leads.json", "r", encoding="utf-8") as f:
    quarantine = json.load(f)
quarantine_ids = {q.get("id") or q.get("lead_id") for q in quarantine}

# Already synced batch 3 leads
with open("e:/megicode/outreach/pipelines/campaign_batch3_tomorrow_35.deliverable.csv", "r", encoding="utf-8") as f:
    batch3 = list(csv.DictReader(f))
batch3_ids = {b["Lead_ID"] for b in batch3}

candidates = [l for l in master if (l.get("id") or l.get("lead_id")) not in quarantine_ids and (l.get("id") or l.get("lead_id")) not in batch3_ids]
print(f"Remaining active leads to sync: {len(candidates)}")

def mcp_call(method, params, req_id=1):
    payload = {"jsonrpc": "2.0", "id": req_id, "method": method, "params": params}
    req = urllib.request.Request(MCP_URL, data=json.dumps(payload).encode("utf-8"), headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))

synced_count = 0
chunk_size = 20
for i in range(0, len(candidates), chunk_size):
    chunk = candidates[i:i+chunk_size]
    data_records = []
    for lead in chunk:
        contact = lead.get("decision_maker") or lead.get("contact") or {}
        company_name = lead.get("company_name") or "SaaS Target"
        vuln = lead.get("key_vulnerability") or "Optimization"
        lid = lead.get("id") or lead.get("lead_id")
        
        name_parts = (contact.get("name") or "").split(" ")
        first_name = name_parts[0] if name_parts else ""
        last_name = " ".join(name_parts[1:]) if len(name_parts) > 1 else company_name
        
        email = contact.get("email") or ""
        if not email or "@" not in email:
            continue
            
        data_records.append({
            "First_Name": first_name,
            "Last_Name": last_name,
            "Email": email,
            "Company": company_name,
            "Designation": contact.get("title") or "Founder / Executive",
            "Website": lead.get("website") or "",
            "Lead_Source": "Cold Outreach",
            "Description": f"MegiCode ID: {lid} | Vulnerability: {vuln}"
        })
        
    if not data_records:
        continue
        
    call_params = {
        "name": "ZohoCRM_createLeadsRecords",
        "arguments": {"body": {"data": data_records}}
    }
    try:
        res = mcp_call("tools/call", call_params, req_id=100+i)
        content = res.get("result", {}).get("content", [{}])[0].get("text", "")
        parsed = json.loads(content) if content else {}
        added = len(parsed.get("data", {}).get("data", []))
        synced_count += added
        print(f"Chunk {i//chunk_size + 1}: synced {added} records")
    except Exception as e:
        print(f"Error on chunk {i}: {e}")

print(f"Done! Synced {synced_count} additional leads into Zoho CRM.")
