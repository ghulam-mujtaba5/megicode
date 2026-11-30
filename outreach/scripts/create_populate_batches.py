import json
import html

headers = [
    'company_name', 'website', 'icp_segment', 'decision_maker_name', 'decision_maker_role',
    'public_contact_route', 'tech_stack', 'pain_signal', 'signal_source_url', 'personalization_hook',
    'lead_score', 'channel', 'status', 'last_touch_date', 'next_action', 'next_action_date',
    'in_hubspot', 'notes'
]

with open('e:/megicode/outreach/pipelines/google_sheets_prospects.tsv', 'r', encoding='utf-8') as f:
    lead_lines = [line.strip().split('\t') for line in f if line.strip()]

all_rows = [headers] + lead_lines

batch1 = all_rows[:36]  # row 1 (header) to row 36 (leads 1-35)
batch2 = all_rows[36:]  # row 37 to row 71 (leads 36-70)

def make_script(rows, start_cell):
    tsv = '\n'.join(['\t'.join(r) for r in rows])
    html_rows = []
    for r in rows:
        cells = ''.join([f'<td>{html.escape(c)}</td>' for c in r])
        html_rows.append(f'<tr>{cells}</tr>')
    html_tab = '<table>' + ''.join(html_rows) + '</table>'
    
    return f"""() => {{
    const nameBox = document.querySelector("#t-name-box");
    nameBox.value = "{start_cell}";
    nameBox.dispatchEvent(new Event("input", {{ bubbles: true }}));
    nameBox.dispatchEvent(new KeyboardEvent("keydown", {{ key: "Enter", code: "Enter", keyCode: 13, bubbles: true }}));
    
    const tsv = {json.dumps(tsv)};
    const html = {json.dumps(html_tab)};
    
    const dt = new DataTransfer();
    dt.setData("text/plain", tsv);
    dt.setData("text/html", html);
    
    const pasteEvt = new ClipboardEvent("paste", {{ bubbles: true, cancelable: true, clipboardData: dt }});
    document.activeElement.dispatchEvent(pasteEvt);
    document.dispatchEvent(pasteEvt);
    
    return {{
        startCell: "{start_cell}",
        nameBox: document.querySelector("#t-name-box")?.value,
        active: document.activeElement.tagName + "." + document.activeElement.className,
        rowsCount: {len(rows)}
    }};
}}"""

with open('e:/megicode/outreach/pipelines/populate_batch1.js', 'w', encoding='utf-8') as f:
    f.write(make_script(batch1, "A1"))

with open('e:/megicode/outreach/pipelines/populate_batch2.js', 'w', encoding='utf-8') as f:
    f.write(make_script(batch2, "A37"))

print(f"Batch 1: {len(batch1)} rows starting at A1. Batch 2: {len(batch2)} rows starting at A37.")
