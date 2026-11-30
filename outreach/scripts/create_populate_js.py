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

tsv_content = '\n'.join(['\t'.join(row) for row in all_rows])

html_rows = []
for row in all_rows:
    cells = ''.join([f'<td>{html.escape(cell)}</td>' for cell in row])
    html_rows.append(f'<tr>{cells}</tr>')
html_table = '<table>' + ''.join(html_rows) + '</table>'

script_js = f"""() => {{
    const nameBox = document.querySelector("#t-name-box");
    nameBox.value = "A1";
    nameBox.dispatchEvent(new Event("input", {{ bubbles: true }}));
    nameBox.dispatchEvent(new KeyboardEvent("keydown", {{ key: "Enter", code: "Enter", keyCode: 13, bubbles: true }}));
    
    const tsv = {json.dumps(tsv_content)};
    const html = {json.dumps(html_table)};
    
    const dt = new DataTransfer();
    dt.setData("text/plain", tsv);
    dt.setData("text/html", html);
    
    const pasteEvt = new ClipboardEvent("paste", {{ bubbles: true, cancelable: true, clipboardData: dt }});
    document.activeElement.dispatchEvent(pasteEvt);
    document.dispatchEvent(pasteEvt);
    
    return {{
        active: document.activeElement.tagName + "." + document.activeElement.className,
        nameBox: document.querySelector("#t-name-box")?.value,
        totalRows: {len(all_rows)}
    }};
}}"""

with open('e:/megicode/outreach/pipelines/populate_prospects.js', 'w', encoding='utf-8') as f:
    f.write(script_js)

print(f"Generated populate_prospects.js successfully with {len(all_rows)} rows!")
