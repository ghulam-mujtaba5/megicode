import csv
import json
import urllib.request
import time
from pathlib import Path

MCP_URL = "https://mail-sending-replies-946323577.zohomcp.com/mcp/ed12a165bb2dae2ab1a5a274081db67f/message"
CSV_PATH = Path("e:/megicode/outreach/pipelines/campaign_batch3_tomorrow_35.deliverable.csv")
CRM_SYNC_LOG = Path("e:/megicode/outreach/pipelines/logs/zoho_crm_sync.log")
CRM_SYNC_LOG.parent.mkdir(parents=True, exist_ok=True)

def mcp_call(method, params, req_id=1):
    payload = {
        "jsonrpc": "2.0",
        "id": req_id,
        "method": method,
        "params": params
    }
    req = urllib.request.Request(
        MCP_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "User-Agent": "MegiCode/1.0"}
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))

def sync_batch_to_zoho_crm():
    with open(CSV_PATH, mode="r", encoding="utf-8") as f:
        leads = list(csv.DictReader(f))

    print(f"Total leads to sync to Zoho CRM: {len(leads)}")
    
    # Initialize MCP
    mcp_call("initialize", {
        "protocolVersion": "2024-11-05",
        "capabilities": {},
        "clientInfo": {"name": "megicode-bde", "version": "1.0"}
    }, req_id=1)
    
    synced = []
    chunk_size = 10
    for i in range(0, len(leads), chunk_size):
        chunk = leads[i:i+chunk_size]
        data_records = []
        for lead in chunk:
            data_records.append({
                "First_Name": lead.get("First_Name") or "",
                "Last_Name": lead.get("Last_Name") or lead.get("Company_Name") or "Founder",
                "Email": lead["Email"],
                "Company": lead["Company_Name"],
                "Designation": lead.get("Title") or "Founder / Executive",
                "Website": lead.get("Website") or "",
                "Lead_Source": "Cold Outreach",
                "Description": f"MegiCode ID: {lead['Lead_ID']} | Offer: {lead.get('Offer_Tier')} | Vulnerability: {lead.get('Key_Vulnerability')}"
            })
            
        call_params = {
            "name": "ZohoCRM_createLeadsRecords",
            "arguments": {
                "body": {
                    "data": data_records
                }
            }
        }
        
        try:
            res = mcp_call("tools/call", call_params, req_id=i+2)
            content = res.get("result", {}).get("content", [{}])[0].get("text", "")
            parsed = json.loads(content) if content else {}
            api_data = parsed.get("data", {}).get("data", [])
            for lead, item in zip(chunk, api_data):
                record_id = item.get("details", {}).get("id")
                status = item.get("status")
                print(f"Synced {lead['Lead_ID']} ({lead['Email']}) -> Zoho CRM Lead ID: {record_id} ({status})")
                synced.append({
                    "lead_id": lead["Lead_ID"],
                    "email": lead["Email"],
                    "company": lead["Company_Name"],
                    "zoho_crm_id": record_id,
                    "status": status,
                    "timestamp": time.strftime("%Y-%m-%dT%H:%M:%S+05:00")
                })
        except Exception as e:
            print(f"Error syncing chunk {i}: {e}")

    with open(CRM_SYNC_LOG, "w", encoding="utf-8") as f:
        for s in synced:
            f.write(json.dumps(s) + "\n")

    print(f"\nSuccessfully synced {len(synced)} leads into Zoho CRM!")

if __name__ == "__main__":
    sync_batch_to_zoho_crm()
