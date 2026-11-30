import json

tsv_content = open(r'e:\megicode\outreach\pipelines\google_sheets_prospects.tsv', encoding='utf-8').read()

js_code = """() => {
    const nameBox = document.querySelector("#t-name-box");
    nameBox.value = "A2";
    nameBox.dispatchEvent(new Event("input", { bubbles: true }));
    nameBox.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true }));
    
    const tsv = """ + json.dumps(tsv_content) + """;
    const dt = new DataTransfer();
    dt.setData("text/plain", tsv);
    const pasteEvent = new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData: dt });
    const cellInput = document.querySelector(".cell-input") || document.activeElement;
    cellInput.dispatchEvent(pasteEvent);
    
    return {
        success: true,
        nameBox: document.querySelector("#t-name-box")?.value,
        formula: document.querySelector("#t-formula-bar-input")?.innerText?.trim()
    };
}"""

with open(r'e:\megicode\outreach\pipelines\paste_to_sheets.js', 'w', encoding='utf-8') as f:
    f.write(js_code)

print("Generated paste_to_sheets.js successfully.")
