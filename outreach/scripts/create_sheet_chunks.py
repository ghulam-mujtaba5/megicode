import json
import html
from pathlib import Path

headers = [
    'company_name', 'website', 'icp_segment', 'decision_maker_name', 'decision_maker_role',
    'public_contact_route', 'tech_stack', 'pain_signal', 'signal_source_url', 'personalization_hook',
    'lead_score', 'channel', 'status', 'last_touch_date', 'next_action', 'next_action_date',
    'in_hubspot', 'notes'
]

with open('e:/megicode/outreach/pipelines/google_sheets_prospects.tsv', 'r', encoding='utf-8') as f:
    lead_lines = [line.strip().split('\t') for line in f if line.strip()]

all_rows = [headers] + lead_lines

chunks = [
    (1, all_rows[0:15], "A1"),
    (2, all_rows[15:30], "A16"),
    (3, all_rows[30:45], "A31"),
    (4, all_rows[45:60], "A46"),
    (5, all_rows[60:71], "A61"),
]

out_dir = Path('e:/megicode/outreach/pipelines/sheet_chunks')
out_dir.mkdir(parents=True, exist_ok=True)

for idx, rows, start_cell in chunks:
    tsv = '\n'.join(['\t'.join(r) for r in rows])
    html_rows = []
    for r in rows:
        cells = ''.join([f'<td>{html.escape(c)}</td>' for c in r])
        html_rows.append(f'<tr>{cells}</tr>')
    html_tab = '<table>' + ''.join(html_rows) + '</table>'
    
    script_js = f"""() => {{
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
        chunk: {idx},
        startCell: "{start_cell}",
        nameBox: document.querySelector("#t-name-box")?.value,
        rowsCount: {len(rows)}
    }};
}}"""
    with open(out_dir / f"chunk_{idx}.js", "w", encoding="utf-8") as f:
        f.write(script_js)

print("Created 5 chunks successfully!")
