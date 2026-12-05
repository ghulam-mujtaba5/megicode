import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';
import { z } from 'zod';

// ─── Simple in-memory rate limiter ───────────────────────────
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 5; // max requests per IP per window

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

// Clean up stale entries periodically (every 5 minutes)
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitMap) {
    if (now > entry.resetAt) rateLimitMap.delete(ip);
  }
}, 5 * 60 * 1000);

// ─── Helpers ─────────────────────────────────────────────────

/** Strip newline characters to prevent email header injection */
function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]/g, ' ').trim();
}

/** Escape HTML special characters for safe email rendering */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildReferenceId(): string {
  return `INQ-${Date.now().toString(36).toUpperCase()}`;
}

const contactSchema = z
  .object({
    name: z.string().trim().min(1, 'Name is required').max(200),
    email: z.string().trim().email('Valid email is required').max(320),
    subject: z.string().trim().max(200).optional().or(z.literal('')),
    message: z.string().trim().min(1, 'Message is required').max(10000),
    phone: z.string().trim().max(50).optional().or(z.literal('')),
    company: z.string().trim().max(200).optional().or(z.literal('')),
    service: z.string().trim().max(200).optional().or(z.literal('')),
  })
  .strict();

function zodIssuesToFieldErrors(error: z.ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const path = issue.path.join('.') || 'root';
    if (!fieldErrors[path]) fieldErrors[path] = issue.message;
  }
  return fieldErrors;
}

export async function POST(request: Request) {
  try {
    // Rate limiting by IP
    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded?.split(',')[0]?.trim() || 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          fieldErrors: zodIssuesToFieldErrors(parsed.error),
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message, phone, company, service } = parsed.data;

    // Compose the email content (sanitize values used in headers)
    const safeName = sanitizeHeaderValue(name);
    const safeSubject = subject ? sanitizeHeaderValue(subject) : '';
    const refId = buildReferenceId();
    const submittedAt = new Date().toISOString();

    const emailSubject = safeSubject
      ? `[30m SLA] ${safeSubject} — ${safeName} (${refId})`
      : `[30m SLA] New Inquiry from ${safeName} (${refId})`;

    const emailText = [
      `Reference: ${refId}`,
      `Response Target: Within 30 minutes`,
      `Submitted: ${submittedAt}`,
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      company ? `Company: ${company}` : null,
      service ? `Service: ${service}` : null,
      '',
      'Message:',
      message,
    ]
      .filter((line) => line !== null)
      .join('\n');

    const safeMessageHtml = escapeHtml(message).replace(/\n/g, '<br />');
    const internalHtml = `
      <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:620px;margin:0 auto;padding:24px;color:#18181b;background:#ffffff;border:1px solid #e4e4e7;border-radius:10px;">
        <div style="display:inline-block;background:#dcfce7;color:#166534;font-weight:600;font-size:12px;padding:4px 10px;border-radius:999px;margin-bottom:12px;">
          30-Min Response Target &bull; ${escapeHtml(refId)}
        </div>
        <h2 style="margin:0 0 16px;font-size:20px;">New Inquiry from ${escapeHtml(name)}</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:16px;font-size:14px;">
          <tr><td style="padding:6px 0;color:#71717a;width:110px;">Email</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          ${phone ? `<tr><td style="padding:6px 0;color:#71717a;">Phone</td><td style="padding:6px 0;"><a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a></td></tr>` : ''}
          ${company ? `<tr><td style="padding:6px 0;color:#71717a;">Company</td><td style="padding:6px 0;">${escapeHtml(company)}</td></tr>` : ''}
          ${service ? `<tr><td style="padding:6px 0;color:#71717a;">Service</td><td style="padding:6px 0;">${escapeHtml(service)}</td></tr>` : ''}
          <tr><td style="padding:6px 0;color:#71717a;">Submitted</td><td style="padding:6px 0;">${escapeHtml(submittedAt)}</td></tr>
        </table>
        <div style="background:#f4f4f5;border-radius:8px;padding:16px;font-size:14px;line-height:1.6;">
          ${safeMessageHtml}
        </div>
      </div>
    `;

    const toEmail = process.env.CONTACT_TO_EMAIL || process.env.TO_EMAIL || process.env.ZOHO_USER;
    if (!toEmail) {
      console.error('Contact API: Missing recipient email environment variable.');
      return NextResponse.json(
        { error: 'Server configuration error. Please try again later.' },
        { status: 500 }
      );
    }

    const fromEmail = process.env.CONTACT_FROM_EMAIL || undefined;

    const confirmationSubject = `We received your inquiry (${refId}) — Megicode`;
    const confirmationText = [
      `Hi ${name},`,
      '',
      `Thank you for contacting Megicode. This is an immediate confirmation that your inquiry (${refId}) has arrived.`,
      '',
      'Our team is reviewing your message and will respond within 30 minutes.',
      '',
      service ? `Service: ${service}` : null,
      company ? `Company: ${company}` : null,
      '',
      'Your message:',
      message,
      '',
      'If you have any additional details to share, simply reply to this email.',
      '',
      'Best regards,',
      'The Megicode Team',
    ]
      .filter((line) => line !== null)
      .join('\n');

    const confirmationHtml = `
      <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#f4f4f5;padding:32px 16px;">
        <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;padding:32px;box-shadow:0 2px 8px rgba(0,0,0,0.06);">
          <div style="display:inline-block;background:#eef2ff;color:#3730a3;font-weight:600;font-size:12px;padding:4px 10px;border-radius:999px;margin-bottom:14px;">
            Inquiry Confirmed &bull; ${escapeHtml(refId)}
          </div>
          <h1 style="margin:0 0 16px;font-size:22px;color:#18181b;">We&apos;ve received your inquiry</h1>
          <p style="margin:0 0 14px;color:#3f3f46;line-height:1.6;">Hi ${escapeHtml(name)},</p>
          <p style="margin:0 0 14px;color:#3f3f46;line-height:1.6;">
            Thank you for reaching out to <strong>Megicode</strong>. Your inquiry has arrived and is now in our queue.
          </p>
          <p style="margin:0 0 20px;color:#18181b;line-height:1.6;font-weight:600;">
            Response target: We will reply to you within 30 minutes.
          </p>
          <div style="background:#f4f4f5;border-radius:8px;padding:16px;margin-bottom:20px;font-size:14px;color:#3f3f46;line-height:1.6;">
            <div style="font-weight:600;color:#18181b;margin-bottom:8px;">Summary of your inquiry</div>
            ${service ? `<div><strong>Service:</strong> ${escapeHtml(service)}</div>` : ''}
            ${company ? `<div><strong>Company:</strong> ${escapeHtml(company)}</div>` : ''}
            <div style="margin-top:8px;">${safeMessageHtml}</div>
          </div>
          <p style="margin:0 0 16px;color:#3f3f46;line-height:1.6;font-size:14px;">
            Need to add files, links, or extra context? Just reply directly to this email.
          </p>
          <p style="margin:0;color:#3f3f46;line-height:1.6;font-size:14px;">
            Best regards,<br />
            <strong>The Megicode Team</strong>
          </p>
        </div>
      </div>
    `;

    const [internalResult, confirmationResult] = await Promise.allSettled([
      sendEmail({
        from: fromEmail,
        to: toEmail,
        subject: emailSubject,
        text: emailText,
        html: internalHtml,
        replyTo: email,
      }),
      sendEmail({
        from: fromEmail,
        to: email,
        subject: confirmationSubject,
        text: confirmationText,
        html: confirmationHtml,
        replyTo: toEmail,
      }),
    ]);

    if (internalResult.status === 'rejected') {
      throw internalResult.reason;
    }

    if (confirmationResult.status === 'rejected') {
      console.warn('Contact API: Customer confirmation email failed:', confirmationResult.reason);
    }

    return NextResponse.json(
      {
        message: 'Message sent successfully!',
        referenceId: refId,
        responseTargetMinutes: 30,
        confirmationSent: confirmationResult.status === 'fulfilled',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact email API Error:', error);
    return NextResponse.json({ error: 'An internal server error occurred.' }, { status: 500 });
  }
}
