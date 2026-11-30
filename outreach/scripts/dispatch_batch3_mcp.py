import csv
import json
import urllib.request
from datetime import datetime, timedelta
from pathlib import Path
import time

MCP_URL = "https://mail-sending-replies-946323577.zohomcp.com/mcp/ed12a165bb2dae2ab1a5a274081db67f/message"
ACCOUNT_ID = "214057000000008002"
SENDER = "ghulam@megicode.tech"
TIMEZONE = "Asia/Karachi"

BASE_DIR = Path("e:/megicode/outreach")
CSV_PATH = BASE_DIR / "pipelines" / "campaign_batch3_tomorrow_35.deliverable.csv"
STATE_PATH = BASE_DIR / "pipelines" / "dispatch_state.json"
LOG_PATH = BASE_DIR / "pipelines" / "logs" / "zoho_webmail_dispatch.log"
MCP_LOG_PATH = BASE_DIR / "pipelines" / "logs" / "zoho_mcp_dispatch.log"
MCP_LOG_PATH.parent.mkdir(parents=True, exist_ok=True)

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
        headers={"Content-Type": "application/json", "User-Agent": "MegiCode-MCP/1.0"}
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))

def text_to_html(text):
    paragraphs = text.strip().split("\n\n")
    html_paragraphs = [f"<p>{p.replace('\n', '<br>')}</p>" for p in paragraphs]
    return "".join(html_paragraphs)

def run_dispatch():
    # 1. Load deliverable leads
    with open(CSV_PATH, "r", encoding="utf-8") as f:
        batch3 = list(csv.DictReader(f))

    # 2. Load state
    if STATE_PATH.exists():
        with open(STATE_PATH, "r", encoding="utf-8") as f:
            state = json.load(f)
    else:
        state = {"current_date": "2026-11-11", "today_dispatches": 0, "lead_states": {}}

    print(f"Loaded {len(batch3)} deliverable Batch 3 leads.")

    # Initialize MCP
    mcp_call("initialize", {
        "protocolVersion": "2024-11-05",
        "capabilities": {},
        "clientInfo": {"name": "megicode-bde", "version": "1.0"}
    }, req_id=1)

    start_dt = datetime(2026, 11, 11, 10, 0, 0)
    scheduled_results = []

    for idx, lead in enumerate(batch3):
        sched_dt = start_dt + timedelta(minutes=idx * 10)
        # Format: dd/MM/yyyy HH:mm:ss
        sched_str = f"{sched_dt.day:02d}/{sched_dt.month:02d}/{sched_dt.year} {sched_dt.hour:02d}:{sched_dt.minute:02d}:00"
        sched_iso = sched_dt.strftime("%Y-%m-%dT%H:%M:00+05:00")
        
        lid = lead["Lead_ID"]
        recipient = lead["Email"]
        company = lead["Company_Name"]
        subject = lead["Touch_1_Subject"]
        body_text = lead["Touch_1_Body"]
        body_html = text_to_html(body_text)

        print(f"[{idx+1}/{len(batch3)}] Scheduling {lid} ({company} <{recipient}>) for {sched_str} PKT...")

        tool_args = {
            "path_variables": {
                "accountId": ACCOUNT_ID
            },
            "body": {
                "fromAddress": SENDER,
                "toAddress": recipient,
                "subject": subject,
                "content": body_html,
                "mailFormat": "html",
                "isSchedule": True,
                "scheduleType": 6,
                "scheduleTime": sched_str,
                "timeZone": TIMEZONE
            }
        }

        try:
            res = mcp_call("tools/call", {
                "name": "ZohoMail_sendEmail",
                "arguments": tool_args
            }, req_id=idx+10)

            content_raw = res.get("result", {}).get("content", [{}])[0].get("text", "")
            resp_json = json.loads(content_raw) if content_raw else {}
            data = resp_json.get("data", {}).get("data", {})
            msg_id = data.get("messageId")
            mail_id = data.get("mailId")
            api_status = resp_json.get("status")

            if api_status == "success" and msg_id:
                print(f"  -> SUCCESS! Zoho MessageID: {msg_id} | MailID: {mail_id}")
                entry = {
                    "timestamp": sched_iso,
                    "lead_id": lid,
                    "company": company,
                    "recipient": recipient,
                    "step": 1,
                    "subject": subject,
                    "sender": SENDER,
                    "status": "SCHEDULED_OUTBOX_MCP",
                    "zoho_message_id": msg_id,
                    "zoho_mail_id": mail_id,
                    "schedule_time_pkt": sched_str,
                    "engine": "Zoho MCP Server (Native API Outbox)"
                }
                scheduled_results.append(entry)

                # Update state
                next_bump = (sched_dt + timedelta(days=3)).strftime("%Y-%m-%dT%H:%M:00+05:00")
                state["lead_states"][lid] = {
                    "current_step": 1,
                    "last_dispatched_at": sched_iso,
                    "next_scheduled_at": next_bump,
                    "status": "SCHEDULED_OUTBOX_MCP",
                    "active_recipient": recipient,
                    "zoho_message_id": msg_id,
                    "history": [
                        {
                            "step": 1,
                            "dispatched_at": sched_iso,
                            "mode": "SCHEDULED_OUTBOX_MCP",
                            "status": "SCHEDULED_OUTBOX_MCP",
                            "recipient": recipient,
                            "subject": subject,
                            "zoho_message_id": msg_id
                        }
                    ]
                }
            else:
                print(f"  -> FAILED: {content_raw}")

        except Exception as e:
            print(f"  -> EXCEPTION: {e}")

        # Slight pause to pace MCP server calls
        time.sleep(1.0)

    # Save state
    with open(STATE_PATH, "w", encoding="utf-8") as f:
        json.dump(state, f, indent=2)

    # Append to logs
    with open(LOG_PATH, "a", encoding="utf-8") as f:
        for r in scheduled_results:
            f.write(json.dumps(r) + "\n")

    with open(MCP_LOG_PATH, "w", encoding="utf-8") as f:
        for r in scheduled_results:
            f.write(json.dumps(r) + "\n")

    print(f"\n==========================================")
    print(f"COMPLETED: {len(scheduled_results)} / {len(batch3)} leads scheduled via Zoho MCP Native Outbox!")
    print(f"Start: {start_dt.strftime('%Y-%m-%d %H:%M:%S PKT')} | End: {(start_dt + timedelta(minutes=(len(batch3)-1)*10)).strftime('%Y-%m-%d %H:%M:%S PKT')}")
    print(f"==========================================")

if __name__ == "__main__":
    run_dispatch()
