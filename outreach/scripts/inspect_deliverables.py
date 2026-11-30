import csv
import glob

for p in ['e:/megicode/outreach/pipelines/campaign_today_35.deliverable.csv', 'e:/megicode/outreach/pipelines/campaign_batch3_tomorrow_35.deliverable.csv']:
    print('=== ' + p + ' ===')
    with open(p, 'r', encoding='utf-8') as f:
        for r in csv.DictReader(f):
            print(f"{r.get('Lead_ID')} | {r.get('Email')} | {r.get('Company_Name')} | {r.get('Website')}")
