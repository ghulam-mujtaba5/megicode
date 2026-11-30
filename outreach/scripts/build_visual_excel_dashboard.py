#!/usr/bin/env python3
"""
build_visual_excel_dashboard.py — MegiCode B2B Lead Engine Visual Excel Dashboard Generator
Embeds native openpyxl charts (Bar, Pie, Column) directly into the Excel workbook
author: Ghulam Mujtaba / MegiCode Engineering (https://megicode.com | megicode.tech)
"""

import os
import json
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.chart import BarChart, PieChart, Reference, Series
from openpyxl.chart.label import DataLabelList
from datetime import datetime, timezone

def create_visual_dashboard():
    # 1. Load Master Pipeline
    pipeline_path = r"e:\megicode\outreach\pipelines\master_pipeline.json"
    with open(pipeline_path, "r", encoding="utf-8") as f:
        pipe_data = json.load(f)
    leads = pipe_data.get("leads", [])

    wb = openpyxl.Workbook()
    # Remove default sheet
    wb.remove(wb.active)

    # -------------------------------------------------------------
    # TAB 1: 📊 Executive Visual Dashboard (Charts & KPIs)
    # -------------------------------------------------------------
    ws_dash = wb.create_sheet(title="📊 Executive Dashboard")
    ws_dash.views.sheetView[0].showGridLines = True

    # Color definitions
    navy_fill = PatternFill(start_color="0B132B", end_color="0B132B", fill_type="solid")
    header_fill = PatternFill(start_color="1F4E79", end_color="1F4E79", fill_type="solid")
    card_fill = PatternFill(start_color="1C2541", end_color="1C2541", fill_type="solid")
    gold_fill = PatternFill(start_color="D4AF37", end_color="D4AF37", fill_type="solid")
    zebra_fill = PatternFill(start_color="F0F4F8", end_color="F0F4F8", fill_type="solid")
    accent_green = PatternFill(start_color="10B981", end_color="10B981", fill_type="solid")

    font_title = Font(name="Calibri", size=16, bold=True, color="FFFFFF")
    font_subtitle = Font(name="Calibri", size=10, italic=True, color="CBD5E1")
    font_card_num = Font(name="Calibri", size=20, bold=True, color="38BDF8")
    font_card_lbl = Font(name="Calibri", size=9, bold=True, color="94A3B8")
    font_sec_hdr = Font(name="Calibri", size=12, bold=True, color="FFFFFF")
    font_table_hdr = Font(name="Calibri", size=10, bold=True, color="FFFFFF")
    font_regular = Font(name="Calibri", size=10)
    font_bold = Font(name="Calibri", size=10, bold=True)

    border_thin = Border(
        left=Side(style='thin', color='CBD5E1'),
        right=Side(style='thin', color='CBD5E1'),
        top=Side(style='thin', color='CBD5E1'),
        bottom=Side(style='thin', color='CBD5E1')
    )

    # Title Banner
    ws_dash.merge_cells("A1:M2")
    cell_t = ws_dash["A1"]
    cell_t.value = "MegiCode B2B Lead Generation & Outreach — Executive Visual Command Center"
    cell_t.font = font_title
    cell_t.fill = navy_fill
    cell_t.alignment = Alignment(horizontal="center", vertical="center")

    ws_dash.merge_cells("A3:M3")
    cell_sub = ws_dash["A3"]
    cell_sub.value = "Autonomous 4-Pillar Pipeline Engine | Verified Domain: megicode.tech | 100% Zero-Dollar Freemium Wedge"
    cell_sub.font = font_subtitle
    cell_sub.fill = navy_fill
    cell_sub.alignment = Alignment(horizontal="center", vertical="center")

    # KPI Summary Cards (Row 5 to 7)
    kpis = [
        ("A5", "B6", "Total Targets", str(len(leads)), "Verified Accounts"),
        ("C5", "D6", "Today's Sends", "35 / 35", "Strict Deliverability Cap"),
        ("E5", "F6", "Tomorrow's Queue", "35", "Touch 1 Scheduled"),
        ("G5", "H6", "Avg Security Score", "71.8 / 100", "Vulnerability Wedge"),
        ("I5", "J6", "Core Wedge", "100% Free", "48-Hr Production Audit"),
        ("K5", "M6", "Proof Point", "Aesthetics Place", "<3s queries, 0 billing errs"),
    ]

    for start_c, end_c, title, val, sub in kpis:
        c_col = start_c[0]
        c_row = int(start_c[1])
        e_col = end_c[0]
        e_row = int(end_c[1])
        
        ws_dash.merge_cells(f"{start_c}:{end_c}")
        c = ws_dash[start_c]
        c.value = f"{title}\n{val}\n{sub}"
        c.font = font_regular
        c.fill = card_fill
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        # Apply border to card region
        for r in range(c_row, e_row + 1):
            col_start_idx = openpyxl.utils.column_index_from_string(c_col)
            col_end_idx = openpyxl.utils.column_index_from_string(e_col)
            for col_idx in range(col_start_idx, col_end_idx + 1):
                ws_dash.cell(row=r, column=col_idx).fill = card_fill

    # Table 1: Pillar Distribution (Rows 9 to 14)
    ws_dash.merge_cells("A9:C9")
    ws_dash["A9"].value = "🏛️ 4-Pillar Strategy Distribution"
    ws_dash["A9"].font = font_sec_hdr
    ws_dash["A9"].fill = header_fill
    ws_dash["A9"].alignment = Alignment(horizontal="left", vertical="center")

    pillar_headers = ["Pillar Code", "Strategy Pillar Focus", "Leads Count", "Expected Reply %"]
    for i, h in enumerate(pillar_headers, start=1):
        cell = ws_dash.cell(row=10, column=i, value=h)
        cell.font = font_table_hdr
        cell.fill = header_fill
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = border_thin

    pillar_rows = [
        ["P1", "AI Prototype Hardening & Rescue", 38, 0.098],
        ["P2", "Zero-PHI & Healthcare Isolation", 11, 0.108],
        ["P3", "Clinical Speed & Edge Database", 17, 0.097],
        ["P4", "Direct Founder Trojan Horse Audit", 15, 0.112]
    ]

    for r_idx, r_data in enumerate(pillar_rows, start=11):
        for c_idx, val in enumerate(r_data, start=1):
            cell = ws_dash.cell(row=r_idx, column=c_idx, value=val)
            cell.font = font_regular
            cell.border = border_thin
            if c_idx == 3:
                cell.alignment = Alignment(horizontal="right")
            elif c_idx == 4:
                cell.number_format = "0.0%"
                cell.alignment = Alignment(horizontal="right")
            else:
                cell.alignment = Alignment(horizontal="left")

    # Table 2: Regional & Cultural Affinity Distribution (Rows 16 to 21)
    ws_dash.merge_cells("A16:C16")
    ws_dash["A16"].value = "🌍 Cultural & Regional Affinity Segmentation"
    ws_dash["A16"].font = font_sec_hdr
    ws_dash["A16"].fill = header_fill
    ws_dash["A16"].alignment = Alignment(horizontal="left", vertical="center")

    region_headers = ["Region / Persona", "Affinity & Psychological Angle", "Leads Count", "Share %"]
    for i, h in enumerate(region_headers, start=1):
        cell = ws_dash.cell(row=17, column=i, value=h)
        cell.font = font_table_hdr
        cell.fill = header_fill
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = border_thin

    region_rows = [
        ["GCC & MENA Region", "Shared Values, Timezone Synergy, Saudi PDPL", 26, 26/81],
        ["Pakistani Diaspora (UK/US)", "Direct Founder Solidarity, Senior Engineering", 28, 28/81],
        ["Global AI SaaS Rescue", "Lovable / Bolt / Cursor Prototype Hardening", 27, 27/81]
    ]

    for r_idx, r_data in enumerate(region_rows, start=18):
        for c_idx, val in enumerate(r_data, start=1):
            cell = ws_dash.cell(row=r_idx, column=c_idx, value=val)
            cell.font = font_regular
            cell.border = border_thin
            if c_idx == 3:
                cell.alignment = Alignment(horizontal="right")
            elif c_idx == 4:
                cell.number_format = "0.0%"
                cell.alignment = Alignment(horizontal="right")
            else:
                cell.alignment = Alignment(horizontal="left")

    # Table 3: Target Verticals (Rows 23 to 28)
    ws_dash.merge_cells("A23:C23")
    ws_dash["A23"].value = "🏢 Industry Verticals Breakdown"
    ws_dash["A23"].font = font_sec_hdr
    ws_dash["A23"].fill = header_fill
    ws_dash["A23"].alignment = Alignment(horizontal="left", vertical="center")

    vert_headers = ["Vertical Code", "Industry Sector", "Leads Count", "Share %"]
    for i, h in enumerate(vert_headers, start=1):
        cell = ws_dash.cell(row=24, column=i, value=h)
        cell.font = font_table_hdr
        cell.fill = header_fill
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = border_thin

    vert_rows = [
        ["AI", "AI SaaS & Prototype Rescue", 38, 38/81],
        ["Health", "Healthcare & Telehealth SaaS", 18, 18/81],
        ["Market", "Marketplaces & Fleet / DMS", 17, 17/81],
        ["FinTech", "FinTech & EdTech Platforms", 8, 8/81]
    ]

    for r_idx, r_data in enumerate(vert_rows, start=25):
        for c_idx, val in enumerate(r_data, start=1):
            cell = ws_dash.cell(row=r_idx, column=c_idx, value=val)
            cell.font = font_regular
            cell.border = border_thin
            if c_idx == 3:
                cell.alignment = Alignment(horizontal="right")
            elif c_idx == 4:
                cell.number_format = "0.0%"
                cell.alignment = Alignment(horizontal="right")
            else:
                cell.alignment = Alignment(horizontal="left")

    # -------------------------------------------------------------
    # EMBED NATIVE CHARTS ON DASHBOARD
    # -------------------------------------------------------------
    # Chart 1: Bar Chart for 4-Pillar Strategy Distribution
    chart1 = BarChart()
    chart1.type = "col"
    chart1.style = 10
    chart1.title = "Lead Distribution by Strategy Pillar"
    chart1.y_axis.title = "Number of Targets"
    chart1.x_axis.title = "Outreach Pillar"
    chart1.width = 16
    chart1.height = 11

    data1 = Reference(ws_dash, min_col=3, min_row=10, max_row=14)
    cats1 = Reference(ws_dash, min_col=2, min_row=11, max_row=14)
    chart1.add_data(data1, titles_from_data=True)
    chart1.set_categories(cats1)
    chart1.legend = None
    chart1.dataLabels = DataLabelList()
    chart1.dataLabels.showVal = True
    ws_dash.add_chart(chart1, "F9")

    # Chart 2: Pie Chart for Industry Verticals
    chart2 = PieChart()
    chart2.title = "Target Leads by Industry Vertical"
    chart2.width = 15
    chart2.height = 11

    data2 = Reference(ws_dash, min_col=3, min_row=24, max_row=28)
    cats2 = Reference(ws_dash, min_col=2, min_row=25, max_row=28)
    chart2.add_data(data2, titles_from_data=True)
    chart2.set_categories(cats2)
    chart2.dataLabels = DataLabelList()
    chart2.dataLabels.showPercent = True
    ws_dash.add_chart(chart2, "F22")

    # Adjust Column Widths for Dashboard
    ws_dash.column_dimensions["A"].width = 16
    ws_dash.column_dimensions["B"].width = 38
    ws_dash.column_dimensions["C"].width = 14
    ws_dash.column_dimensions["D"].width = 14
    ws_dash.column_dimensions["E"].width = 4
    for col_l in ["F", "G", "H", "I", "J", "K", "L", "M"]:
        ws_dash.column_dimensions[col_l].width = 12

    # -------------------------------------------------------------
    # TAB 2: 🎯 Master 81 Leads Pipeline (Data Sheet)
    # -------------------------------------------------------------
    ws_leads = wb.create_sheet(title="🎯 Master Pipeline (81 Leads)")
    ws_leads.views.sheetView[0].showGridLines = True

    # Read from master_pipeline.json or sheets_export.csv
    import pandas as pd
    df_leads = pd.read_csv(r"e:\megicode\outreach\pipelines\sheets_export.csv")

    # Headers
    headers = list(df_leads.columns)
    for col_idx, h in enumerate(headers, start=1):
        cell = ws_leads.cell(row=1, column=col_idx, value=h)
        cell.font = font_table_hdr
        cell.fill = header_fill
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = border_thin

    # Rows
    for row_idx, row in df_leads.iterrows():
        current_r = row_idx + 2
        is_even = (row_idx % 2 == 0)
        row_fill = zebra_fill if is_even else None
        
        for col_idx, h in enumerate(headers, start=1):
            val = row[h]
            if pd.isna(val):
                val = ""
            cell = ws_leads.cell(row=current_r, column=col_idx, value=val)
            cell.font = font_regular
            cell.border = border_thin
            if row_fill:
                cell.fill = row_fill
            
            # Alignments
            if h in ["Lead_ID", "Date_Added", "Email_Status", "Pipeline_Stage", "Last_Touch_Date", "Cadence_Step"]:
                cell.alignment = Alignment(horizontal="center")
            elif h in ["Audit_Score"]:
                cell.alignment = Alignment(horizontal="right")
                cell.font = font_bold
            else:
                cell.alignment = Alignment(horizontal="left")

    # Enable AutoFilter
    max_col_letter = get_column_letter(len(headers))
    ws_leads.auto_filter.ref = f"A1:{max_col_letter}{len(df_leads) + 1}"

    # Set Column Widths for Leads tab
    for col_idx, h in enumerate(headers, start=1):
        c_letter = get_column_letter(col_idx)
        max_len = max(len(str(h)), max((len(str(val)) for val in df_leads[h].dropna()[:30]), default=10))
        ws_leads.column_dimensions[c_letter].width = min(max(max_len + 3, 12), 45)

    # -------------------------------------------------------------
    # TAB 3: 🏛️ Sequences & Content Pillars Library
    # -------------------------------------------------------------
    ws_seq = wb.create_sheet(title="🏛️ Sequences & Pillar Library")
    ws_seq.views.sheetView[0].showGridLines = True

    seq_headers = ["Pillar Code", "Pillar Name", "Touch Step", "Day Offset", "Subject Line", "Email Body Template", "Primary Proof / CTA Link"]
    for col_idx, h in enumerate(seq_headers, start=1):
        cell = ws_seq.cell(row=1, column=col_idx, value=h)
        cell.font = font_table_hdr
        cell.fill = header_fill
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = border_thin

    # Read from campaign_content_pillars.csv if exists
    seq_csv = r"e:\megicode\outreach\campaign_content_pillars.csv"
    if os.path.exists(seq_csv):
        df_seq = pd.read_csv(seq_csv)
        for r_idx, r_data in df_seq.iterrows():
            current_r = r_idx + 2
            is_even = (r_idx % 2 == 0)
            row_fill = zebra_fill if is_even else None
            for c_idx, col_name in enumerate(df_seq.columns, start=1):
                cell = ws_seq.cell(row=current_r, column=c_idx, value=r_data[col_name])
                cell.font = font_regular
                cell.border = border_thin
                if row_fill:
                    cell.fill = row_fill
                cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)

    for col_idx in range(1, len(seq_headers) + 1):
        c_letter = get_column_letter(col_idx)
        if col_idx in [1, 3, 4]:
            ws_seq.column_dimensions[c_letter].width = 14
        elif col_idx in [2, 5]:
            ws_seq.column_dimensions[c_letter].width = 30
        elif col_idx == 6:
            ws_seq.column_dimensions[c_letter].width = 60
        else:
            ws_seq.column_dimensions[c_letter].width = 35

    # Save to both target locations
    target_1 = r"e:\megicode\outreach\MegiCode_B2B_Executive_Dashboard.xlsx"
    target_2 = r"e:\megicode\outreach\campaign_content_pillars.xlsx"
    
    wb.save(target_1)
    wb.save(target_2)
    print(f"Successfully generated Visual Excel Dashboard with embedded native charts:")
    print(f"  1. {target_1}")
    print(f"  2. {target_2}")

if __name__ == "__main__":
    create_visual_dashboard()
