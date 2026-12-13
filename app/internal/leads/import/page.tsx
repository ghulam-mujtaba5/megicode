import Link from 'next/link';
import { redirect } from 'next/navigation';

import { inArray } from 'drizzle-orm';
import ExcelJS from 'exceljs';

import { getDb } from '@/lib/db';
import { events, leads } from '@/lib/db/schema';
import { requireRole } from '@/lib/internal/auth';

import s from '../../styles.module.css';

type ImportRow = Record<string, string>;

const normalizeKey = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

const normalizeValue = (value: unknown) => {
  if (value === null || value === undefined) return '';
  if (typeof value === 'object' && value && 'text' in value)
    return String((value as { text: unknown }).text);
  return String(value).trim();
};

function parseCsv(input: string): ImportRow[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;

  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    const next = input[index + 1];

    if (char === '"' && quoted && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === ',' && !quoted) {
      row.push(cell.trim());
      cell = '';
    } else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && next === '\n') index += 1;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }

  if (cell || row.length) {
    row.push(cell.trim());
    if (row.some(Boolean)) rows.push(row);
  }

  if (rows.length === 0) return [];
  const headers = rows[0].map((header, index) => normalizeKey(header) || `column_${index + 1}`);
  return rows
    .slice(1)
    .map((values) =>
      Object.fromEntries(headers.map((header, index) => [header, values[index]?.trim() ?? '']))
    );
}

async function parseSpreadsheet(file: File): Promise<ImportRow[]> {
  const name = file.name.toLowerCase();
  if (name.endsWith('.csv')) {
    return parseCsv(await file.text());
  }

  if (!name.endsWith('.xlsx')) {
    throw new Error('Only CSV and XLSX files are supported.');
  }

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(await file.arrayBuffer());
  const worksheet = workbook.worksheets[0];
  if (!worksheet) return [];

  const headerValues = (worksheet.getRow(1).values as unknown[]).slice(1);
  const headers = headerValues.map(
    (header, index) => normalizeKey(normalizeValue(header)) || `column_${index + 1}`
  );
  const rows: ImportRow[] = [];

  worksheet.eachRow((worksheetRow, rowNumber) => {
    if (rowNumber === 1) return;
    const values = (worksheetRow.values as unknown[]).slice(1);
    const row = Object.fromEntries(
      headers.map((header, index) => [header, normalizeValue(values[index])])
    );
    if (Object.values(row).some(Boolean)) rows.push(row);
  });

  return rows;
}

function firstValue(row: ImportRow, keys: string[]) {
  return (
    keys
      .map((key) => row[normalizeKey(key)])
      .find((value) => value?.trim())
      ?.trim() ?? ''
  );
}

function parseInteger(value: string) {
  const normalized = value.replace(/[^0-9.-]/g, '');
  if (!normalized) return undefined;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? Math.round(parsed) : undefined;
}

function parseDate(value: string) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

const allowedStatuses = new Set(['new', 'in_review', 'approved', 'rejected', 'converted']);

export default async function ImportLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ imported?: string; skipped?: string; invalid?: string; error?: string }>;
}) {
  await requireRole(['admin', 'pm']);
  const params = await searchParams;

  async function importLeads(formData: FormData) {
    'use server';
    const session = await requireRole(['admin', 'pm']);
    const file = formData.get('file');
    const pastedCsv = String(formData.get('csv') ?? '').trim();

    try {
      const rows =
        file instanceof File && file.size > 0
          ? await parseSpreadsheet(file)
          : pastedCsv
            ? parseCsv(pastedCsv)
            : [];

      if (rows.length === 0) {
        redirect('/internal/leads/import?error=No%20rows%20found');
      }

      const db = getDb();
      const now = new Date();
      const emails = rows
        .map((row) => firstValue(row, ['email', 'email_address', 'contact_email']).toLowerCase())
        .filter(Boolean);
      const existing = emails.length
        ? await db
            .select({ email: leads.email })
            .from(leads)
            .where(inArray(leads.email, emails))
            .all()
        : [];
      const existingEmails = new Set(
        existing.map((lead) => lead.email?.toLowerCase()).filter(Boolean)
      );
      const seenEmails = new Set<string>();
      let imported = 0;
      let skipped = 0;
      let invalid = 0;

      for (const row of rows) {
        const name = firstValue(row, ['name', 'full_name', 'contact_name', 'decision_maker']);
        const email =
          firstValue(row, ['email', 'email_address', 'contact_email']).toLowerCase() || null;
        if (!name) {
          invalid += 1;
          continue;
        }

        if (email && (existingEmails.has(email) || seenEmails.has(email))) {
          skipped += 1;
          continue;
        }

        const rawStatus = firstValue(row, ['status']).toLowerCase();
        const status = allowedStatuses.has(rawStatus)
          ? (rawStatus as 'new' | 'in_review' | 'approved' | 'rejected' | 'converted')
          : 'new';
        const leadId = crypto.randomUUID();
        const createdAt = parseDate(firstValue(row, ['created_at', 'created', 'date'])) ?? now;
        const targetDate = parseDate(firstValue(row, ['target_date', 'deadline', 'due_date']));
        const message =
          firstValue(row, ['message', 'notes', 'description', 'requirements']) || null;

        await db.insert(leads).values({
          id: leadId,
          name,
          email,
          company: firstValue(row, ['company', 'company_name', 'organization']) || null,
          phone: firstValue(row, ['phone', 'phone_number', 'mobile']) || null,
          service: firstValue(row, ['service', 'project_type', 'interest']) || null,
          message,
          source: firstValue(row, ['source', 'campaign', 'channel']) || 'spreadsheet_import',
          status,
          estimatedBudget: parseInteger(
            firstValue(row, ['estimated_budget', 'budget', 'project_budget'])
          ),
          estimatedHours: parseInteger(firstValue(row, ['estimated_hours', 'hours'])),
          targetDate,
          createdAt,
          updatedAt: now,
        });

        await db.insert(events).values({
          id: crypto.randomUUID(),
          leadId,
          type: 'lead.created',
          actorUserId: session.user.id,
          payloadJson: { source: 'spreadsheet_import', rawRow: row },
          createdAt: now,
        });

        if (email) seenEmails.add(email);
        imported += 1;
      }

      redirect(`/internal/leads/import?imported=${imported}&skipped=${skipped}&invalid=${invalid}`);
    } catch (error) {
      if (error instanceof Error && error.message.includes('NEXT_REDIRECT')) throw error;
      redirect(
        `/internal/leads/import?error=${encodeURIComponent(error instanceof Error ? error.message : 'Import failed')}`
      );
    }
  }

  const summary =
    params.imported || params.skipped || params.invalid
      ? `Imported ${params.imported ?? '0'}, skipped ${params.skipped ?? '0'}, invalid ${params.invalid ?? '0'}.`
      : null;

  return (
    <main className={s.page}>
      <div className={s.pageHeader}>
        <div className={s.pageHeaderContent}>
          <h1 className={s.pageTitle}>Import Leads</h1>
          <p className={s.pageSubtitle}>
            Bring outreach and CRM spreadsheets into Megicode without losing the useful fields.
          </p>
        </div>
      </div>

      <div className={s.container} style={{ maxWidth: '900px', margin: '0 auto' }}>
        {summary && (
          <div className={s.alertSuccess} role="status">
            {summary}
          </div>
        )}
        {params.error && (
          <div className={s.alertError} role="alert">
            {params.error}
          </div>
        )}

        <form action={importLeads} className={s.card} style={{ padding: '2rem' }}>
          <div className={s.formGroup}>
            <label className={s.label} htmlFor="file">
              Spreadsheet file
            </label>
            <p className={s.textMuted} style={{ marginBottom: '0.5rem' }}>
              Upload CSV or XLSX. The first row must contain headers such as Name, Email, Company,
              Phone, Service, Budget, Source, and Notes.
            </p>
            <input
              id="file"
              name="file"
              type="file"
              accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              className={s.input}
            />
          </div>

          <div className={s.formGroup} style={{ marginTop: '1.5rem' }}>
            <label className={s.label} htmlFor="csv">
              Or paste CSV
            </label>
            <p className={s.textMuted} style={{ marginBottom: '0.5rem' }}>
              Quoted commas and multiline notes are supported. Existing email addresses are skipped
              to prevent duplicate CRM records.
            </p>
            <textarea
              id="csv"
              name="csv"
              className={s.textarea}
              rows={12}
              placeholder="Name,Email,Company,Phone,Service,Budget,Source,Notes\nJane Smith,jane@example.com,Acme Inc,+1 234 567 890,AI automation,500000,LinkedIn,Needs CRM integration"
            />
          </div>

          <div
            className={s.formActions}
            style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}
          >
            <Link href="/internal/leads" className={s.buttonSecondary}>
              Cancel
            </Link>
            <button type="submit" className={s.buttonPrimary}>
              Import leads
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
