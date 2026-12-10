import { z } from 'zod';

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).').max(120),
  companyName: z
    .string()
    .trim()
    .min(2, 'Please enter your company or organization name.')
    .max(160),
  email: z.string().trim().email('Please provide a valid business email address.').max(180),
  country: z.string().trim().min(2, 'Please specify your destination country.').max(100),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .transform((v) => v ?? ''),
  productDivision: z
    .string()
    .trim()
    .min(2, 'Please select a product or trade division.')
    .max(120),
  estimatedQuantity: z
    .string()
    .trim()
    .min(1, 'Please indicate an estimated volume or container load.')
    .max(120),
  destinationPort: z
    .string()
    .trim()
    .min(2, 'Please specify the destination port or city.')
    .max(140),
  incoterm: z.enum(['FOB', 'CIF', 'CFR', 'EXW', 'To Be Discussed']),
  message: z
    .string()
    .trim()
    .min(10, 'Please include brief product specifications or packaging requirements (at least 10 characters).')
    .max(3000),
  website: z.string().max(0, 'Automated submission rejected.').optional().default(''),
});

export type EnquiryPayload = z.infer<typeof enquirySchema>;

export type EnquirySubmitResult =
  | {
      status: 'delivered';
      referenceId: string;
      message: string;
    }
  | {
      status: 'handoff_required';
      formattedBrief: string;
      mailtoHref: string;
      whatsappHref: string | null;
      message: string;
    }
  | {
      status: 'error';
      message: string;
    };

export function formatEnquiryBrief(data: EnquiryPayload): string {
  return [
    'SEEU GLOBAL EXIM — INTERNATIONAL TRADE ENQUIRY (RFQ)',
    '--------------------------------------------------',
    `Buyer Name:        ${data.fullName}`,
    `Company:           ${data.companyName}`,
    `Business Email:    ${data.email}`,
    `Country:           ${data.country}`,
    `Phone / WhatsApp:  ${data.phone || 'Not provided'}`,
    `Product Division:  ${data.productDivision}`,
    `Estimated Volume:  ${data.estimatedQuantity}`,
    `Destination Port:  ${data.destinationPort}`,
    `Preferred Term:    ${data.incoterm}`,
    '',
    'Specifications & Notes:',
    data.message,
  ].join('\n');
}

const DEFAULT_ENQUIRY_TIMEOUT_MS = 12000;

export async function submitEnquiry(
  payload: EnquiryPayload,
  options: {
    endpoint: string | null;
    recipientEmail: string;
    whatsappNumber: string | null;
    signal?: AbortSignal | undefined;
    timeoutMs?: number | undefined;
  },
): Promise<EnquirySubmitResult> {
  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return {
      status: 'error',
      message: parsed.error.issues[0]?.message ?? 'Please review the highlighted form fields.',
    };
  }

  const data = parsed.data;
  const brief = formatEnquiryBrief(data);

  if (options.endpoint) {
    if (options.signal?.aborted) {
      return {
        status: 'error',
        message: 'Enquiry submission was cancelled.',
      };
    }

    const controller = new AbortController();
    const timeoutMs = options.timeoutMs ?? DEFAULT_ENQUIRY_TIMEOUT_MS;
    let timedOut = false;

    const timeoutId = globalThis.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    const onCallerAbort = () => controller.abort();
    options.signal?.addEventListener('abort', onCallerAbort, { once: true });

    try {
      const response = await fetch(options.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...data,
          submittedAt: new Date().toISOString(),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        return {
          status: 'error',
          message: `Enquiry endpoint responded with status ${response.status}. Please retry or use the direct email handoff below.`,
        };
      }

      const json = (await response.json().catch(() => null)) as { referenceId?: string } | null;
      return {
        status: 'delivered',
        referenceId: json?.referenceId ?? `SEEU-${Date.now().toString(36).toUpperCase()}`,
        message: 'Your export enquiry has been transmitted to the SEEU Global Exim trade desk.',
      };
    } catch {
      if (timedOut) {
        return {
          status: 'error',
          message:
            'Request timed out while contacting the enquiry endpoint. Please retry or use direct email handoff.',
        };
      }
      if (options.signal?.aborted) {
        return {
          status: 'error',
          message: 'Enquiry submission was cancelled.',
        };
      }
      return {
        status: 'error',
        message:
          'Network error while reaching the configured enquiry endpoint. Please verify connectivity or use direct email handoff.',
      };
    } finally {
      globalThis.clearTimeout(timeoutId);
      options.signal?.removeEventListener('abort', onCallerAbort);
    }
  }

  const subject = encodeURIComponent(
    `Export RFQ: ${data.productDivision} — ${data.companyName} (${data.country})`,
  );
  const body = encodeURIComponent(brief);
  const mailtoHref = `mailto:${options.recipientEmail}?subject=${subject}&body=${body}`;
  const cleanWa = options.whatsappNumber?.replace(/[^\d]/g, '') ?? '';
  const whatsappHref = cleanWa ? `https://wa.me/${cleanWa}?text=${body}` : null;

  return {
    status: 'handoff_required',
    formattedBrief: brief,
    mailtoHref,
    whatsappHref,
    message:
      'Your RFQ specifications passed validation. Direct automated SMTP transport is awaiting production backend configuration (PUBLIC_ENQUIRY_ENDPOINT) — dispatch your formatted RFQ immediately via your email client or copy the structured brief below.',
  };
}
