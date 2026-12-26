import { enquirySchema, formatEnquiryBrief, type ParsedEnquiryPayload } from '../src/lib/enquiry.ts';

interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS: AssetsBinding;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  ENQUIRY_TO_EMAIL?: string;
  PUBLIC_CONTACT_EMAIL?: string;
}

const DEFAULT_FROM_EMAIL = 'contact@qryptex.in';
const DEFAULT_TO_EMAIL = 'seeuglobalexim@gmail.com';
const MAX_BODY_BYTES = 32 * 1024;
const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const RESEND_TIMEOUT_MS = 10_000;

function jsonResponse(body: Record<string, unknown>, status: number, extraHeaders?: HeadersInit): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  return new Response(JSON.stringify(body), { status, headers });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function formatFromAddress(rawFrom: string): string {
  const cleaned = sanitizeHeaderValue(rawFrom);
  if (cleaned.includes('<') && cleaned.includes('>')) {
    return cleaned;
  }
  return `SEEU Global Exim <${cleaned}>`;
}

function generateReferenceId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const suffix = crypto.randomUUID().slice(0, 4).toUpperCase();
  return `RFQ-${timestamp}-${suffix}`;
}

function buildEmailHtml(data: ParsedEnquiryPayload, referenceId: string): string {
  const rows: ReadonlyArray<[string, string]> = [
    ['Reference ID', referenceId],
    ['Buyer Name', data.fullName],
    ['Company', data.companyName],
    ['Business Email', data.email],
    ['Phone / WhatsApp', data.phone || 'Not provided'],
    ['Product / Scope', data.productDivision],
    ...(data.productInterest && data.productInterest !== data.productDivision
      ? ([['Product Interest', data.productInterest]] as ReadonlyArray<[string, string]>)
      : []),
    ['Country', data.country],
    ['Estimated Quantity', data.estimatedQuantity],
    ['Destination Port / City', data.destinationPort],
    ['Shipping Terms (Incoterm)', data.incoterm],
  ];

  const tableRowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #d9e2ec;font-size:13px;font-weight:600;color:#102a43;width:38%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #d9e2ec;font-size:14px;color:#243b53;vertical-align:top;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join('');

  const messageHtml = escapeHtml(data.message).replaceAll('\n', '<br />');

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#f4f6f8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#102a43;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background-color:#ffffff;border:1px solid #d9e2ec;border-radius:8px;overflow:hidden;">
      <tr>
        <td style="background-color:#0b1f3a;padding:22px 24px;border-bottom:3px solid #c5a059;">
          <p style="margin:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#e0c07a;">SEEU Global Exim &middot; Trade Desk</p>
          <h1 style="margin:6px 0 0;font-size:22px;font-weight:600;color:#f8f5ef;">New International Export Enquiry</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 24px 8px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border:1px solid #d9e2ec;">
            ${tableRowsHtml}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px 24px;">
          <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#486581;">Specifications &amp; Requirements</p>
          <div style="padding:14px 16px;background-color:#f8fafc;border:1px solid #d9e2ec;border-radius:6px;font-size:14px;line-height:1.6;color:#243b53;">
            ${messageHtml}
          </div>
          <p style="margin:18px 0 0;font-size:12px;color:#627d98;">
            Reply directly to this email to respond to ${escapeHtml(data.fullName)} (${escapeHtml(data.email)}).
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function handleEnquiry(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse(
      { error: 'Method not allowed. Use POST to submit an export enquiry.' },
      405,
      { Allow: 'POST' },
    );
  }

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: 'Enquiry payload is too large.' }, 413);
    }
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return jsonResponse({ error: 'Unable to read request body.' }, 400);
  }

  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'Enquiry payload is too large.' }, 413);
  }

  let rawBody: unknown;
  try {
    rawBody = JSON.parse(rawText);
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload.' }, 400);
  }

  const parsed = enquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse(
      { error: parsed.error.issues[0]?.message ?? 'Please review your enquiry details.' },
      400,
    );
  }

  const apiKey = env.RESEND_API_KEY?.trim() ?? '';
  if (!apiKey) {
    return jsonResponse(
      {
        error:
          'Automated email delivery is not configured yet. Please retry later or use the email, WhatsApp, or copy brief options below.',
      },
      503,
    );
  }

  const fromEmail = env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const toEmail =
    env.ENQUIRY_TO_EMAIL?.trim() || env.PUBLIC_CONTACT_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const data = parsed.data;
  const referenceId = generateReferenceId();

  const subject = sanitizeHeaderValue(
    `[${referenceId}] Export Enquiry: ${data.productDivision} — ${data.companyName} (${data.country})`,
  );
  const textBody = `${formatEnquiryBrief(data)}\n\nReference ID: ${referenceId}`;
  const htmlBody = buildEmailHtml(data, referenceId);

  let resendResponse: Response;
  try {
    resendResponse = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: formatFromAddress(fromEmail),
        to: [sanitizeHeaderValue(toEmail)],
        reply_to: sanitizeHeaderValue(data.email),
        subject,
        text: textBody,
        html: htmlBody,
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
  } catch (error) {
    console.error('Resend network error:', error);
    return jsonResponse(
      {
        error:
          'Could not reach the email delivery service. Please retry or use the copy, email, or WhatsApp options below.',
      },
      502,
    );
  }

  if (!resendResponse.ok) {
    const errorDetail = await resendResponse.text().catch(() => '');
    console.error(`Resend API error (${resendResponse.status}):`, errorDetail);
    return jsonResponse(
      {
        error:
          'Email delivery failed while contacting our mail provider. Please retry or use the copy, email, or WhatsApp options below.',
      },
      502,
    );
  }

  return jsonResponse(
    {
      ok: true,
      referenceId,
      message: 'Your export enquiry has been sent to the SEEU Global Exim trade desk.',
    },
    200,
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/enquiry' || url.pathname === '/api/enquiry/') {
      return handleEnquiry(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
