import json

lines = open(r'e:\megicode\outreach\pipelines\google_sheets_prospects.tsv', encoding='utf-8').readlines()

batch1_tsv = "".join(lines[:35])
batch2_tsv = "".join(lines[35:])

def make_js(start_cell, tsv):
    return f"""() => {{
    const nameBox = document.querySelector("#t-name-box");
    nameBox.value = "{start_cell}";
    nameBox.dispatchEvent(new Event("input", {{ bubbles: true }}));
    nameBox.dispatchEvent(new KeyboardEvent("keydown", {{ key: "Enter", code: "Enter", keyCode: 13, bubbles: true }}));
    
    const tsv = {json.dumps(tsv)};
    const dt = new DataTransfer();
    dt.setData("text/plain", tsv);
    const pasteEvent = new ClipboardEvent("paste", {{ bubbles: true, cancelable: true, clipboardData: dt }});
    const cellInput = document.querySelector(".cell-input") || document.activeElement;
    cellInput.dispatchEvent(pasteEvent);
    
    return {{
        success: true,
        startCell: "{start_cell}",
        nameBox: document.querySelector("#t-name-box")?.value,
        formula: document.querySelector("#t-formula-bar-input")?.innerText?.trim()
    }};
}}"""

with open(r'e:\megicode\outreach\pipelines\paste_batch1.js', 'w', encoding='utf-8') as f:
    f.write(make_js("A2", batch1_tsv))

with open(r'e:\megicode\outreach\pipelines\paste_batch2.js', 'w', encoding='utf-8') as f:
    f.write(make_js("A37", batch2_tsv))

print(f"Generated batch1 ({len(lines[:35])} rows) and batch2 ({len(lines[35:])} rows)")
