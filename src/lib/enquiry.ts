import { z } from 'zod';
import {
  productCategories,
  products,
  type ProductCategorySlug,
  type ProductSlug,
} from '../data/products.ts';

export interface EnquiryProductGroup {
  readonly categorySlug: ProductCategorySlug;
  readonly categoryTitle: string;
  readonly items: ReadonlyArray<{
    readonly slug: ProductSlug;
    readonly name: string;
  }>;
}

/**
 * Grouped catalog options covering all 2 categories and 5 supplied products
 * for use in enquiry selects and URL query preselection (?product= / ?division=).
 */
export const enquiryProductGroups: ReadonlyArray<EnquiryProductGroup> = productCategories.map(
  (category) => ({
    categorySlug: category.slug,
    categoryTitle: category.title,
    items: products
      .filter((product) => product.categorySlug === category.slug)
      .map((product) => ({
        slug: product.slug,
        name: product.name,
      })),
  }),
);

export const CUSTOM_MULTI_PRODUCT_OPTION = 'Confused? Select this option.';

export const enquiryIncotermOptions = [
  'To Be Discussed',
  'FOB',
  'CIF',
  'CFR',
  'EXW',
] as const;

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
    .min(2, 'Please select a product or category.')
    .max(120),
  productInterest: z
    .string()
    .trim()
    .max(160)
    .optional()
    .transform((v) => v ?? ''),
  estimatedQuantity: z
    .string()
    .trim()
    .min(1, 'Please indicate an estimated order quantity or volume.')
    .max(120),
  destinationPort: z
    .string()
    .trim()
    .min(2, 'Please specify the destination port or city.')
    .max(140),
  incoterm: z.enum(enquiryIncotermOptions),
  message: z
    .string()
    .trim()
    .min(10, 'Please include product form, grade, or packaging notes (at least 10 characters).')
    .max(3000),
  website: z.string().max(0, 'Automated submission rejected.').optional().default(''),
});

export type EnquiryPayload = z.input<typeof enquirySchema>;
export type ParsedEnquiryPayload = z.output<typeof enquirySchema>;

export type EnquirySubmitResult =
  | {
      status: 'delivered';
      referenceId: string;
      message: string;
    }
  | {
      status: 'handoff_required';
      formattedBrief: string;
      mailtoHref: string | null;
      whatsappHref: string | null;
      message: string;
    }
  | {
      status: 'error';
      message: string;
      formattedBrief?: string;
      mailtoHref?: string | null;
      whatsappHref?: string | null;
    };

/**
 * Resolves a ?product= or ?division= URL query parameter against known product slugs,
 * product names, category slugs, or category titles.
 */
export function resolveEnquiryProductValue(rawQuery: string | null): string | null {
  const normalized = rawQuery?.trim();
  if (!normalized) return null;

  const lower = normalized.toLowerCase();
  const matchedProduct = products.find(
    (p) => p.slug.toLowerCase() === lower || p.name.toLowerCase() === lower,
  );
  if (matchedProduct) return matchedProduct.name;

  const matchedCategory = productCategories.find(
    (c) => c.slug.toLowerCase() === lower || c.title.toLowerCase() === lower,
  );
  if (matchedCategory) return matchedCategory.title;

  if (lower === CUSTOM_MULTI_PRODUCT_OPTION.toLowerCase()) {
    return CUSTOM_MULTI_PRODUCT_OPTION;
  }

  return normalized;
}

export function formatEnquiryBrief(data: EnquiryPayload): string {
  const selectedProduct = data.productDivision.trim();
  const extraInterest = data.productInterest?.trim() ?? '';

  const lines = [
    'SEEU GLOBAL EXIM — INTERNATIONAL TRADE ENQUIRY (RFQ)',
    '--------------------------------------------------',
    `Buyer Name:        ${data.fullName}`,
    `Company:           ${data.companyName}`,
    `Business Email:    ${data.email}`,
    `Country:           ${data.country}`,
    `Phone / WhatsApp:  ${data.phone || 'Not provided'}`,
    `Product / Scope:   ${selectedProduct}`,
  ];

  if (extraInterest && extraInterest !== selectedProduct) {
    lines.push(`Product Interest:  ${extraInterest}`);
  }

  lines.push(
    `Estimated Volume:  ${data.estimatedQuantity}`,
    `Destination Port:  ${data.destinationPort}`,
    `Preferred Term:    ${data.incoterm}`,
    '',
    'Specifications & Notes:',
    data.message,
  );

  return lines.join('\n');
}

function buildHandoffLinks(
  data: ParsedEnquiryPayload,
  brief: string,
  recipientEmail: string | null,
  whatsappNumber: string | null,
): { mailtoHref: string | null; whatsappHref: string | null } {
  const cleanRecipient = recipientEmail?.trim() ?? '';
  const subject = encodeURIComponent(
    `Export Enquiry: ${data.productDivision} — ${data.companyName} (${data.country})`,
  );
  const body = encodeURIComponent(brief);
  const mailtoHref = cleanRecipient
    ? `mailto:${cleanRecipient}?subject=${subject}&body=${body}`
    : null;
  const cleanWa = whatsappNumber?.replace(/[^\d]/g, '') ?? '';
  const whatsappHref = cleanWa ? `https://wa.me/${cleanWa}?text=${body}` : null;
  return { mailtoHref, whatsappHref };
}

const DEFAULT_ENQUIRY_TIMEOUT_MS = 12000;

export async function submitEnquiry(
  payload: EnquiryPayload,
  options: {
    endpoint: string | null;
    recipientEmail: string | null;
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
  const { mailtoHref, whatsappHref } = buildHandoffLinks(
    data,
    brief,
    options.recipientEmail,
    options.whatsappNumber,
  );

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

      const json = (await response.json().catch(() => null)) as {
        referenceId?: string;
        message?: string;
        error?: string;
      } | null;

      if (!response.ok) {
        const serverMessage = json?.error?.trim() || json?.message?.trim();
        return {
          status: 'error',
          message:
            serverMessage ||
            `Enquiry endpoint responded with status ${response.status}. Please retry or copy your structured RFQ brief below.`,
          formattedBrief: brief,
          mailtoHref,
          whatsappHref,
        };
      }

      return {
        status: 'delivered',
        referenceId: json?.referenceId ?? `RFQ-${Date.now().toString(36).toUpperCase()}`,
        message:
          json?.message?.trim() ||
          'Your export enquiry has been transmitted to the SEEU Global Exim trade desk.',
      };
    } catch {
      if (timedOut) {
        return {
          status: 'error',
          message:
            'Request timed out while contacting the enquiry endpoint. Please retry or copy your structured RFQ brief below.',
          formattedBrief: brief,
          mailtoHref,
          whatsappHref,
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
          'Network error while reaching the configured enquiry endpoint. Please verify connectivity or copy your structured RFQ brief below.',
        formattedBrief: brief,
        mailtoHref,
        whatsappHref,
      };
    } finally {
      globalThis.clearTimeout(timeoutId);
      options.signal?.removeEventListener('abort', onCallerAbort);
    }
  }

  return {
    status: 'handoff_required',
    formattedBrief: brief,
    mailtoHref,
    whatsappHref,
    message: mailtoHref
      ? 'Your trade enquiry passed validation. Automated backend transport is awaiting configuration — send your formatted brief via your email client or copy it below.'
      : 'Your trade enquiry passed validation. Direct email and backend transport are awaiting final business-owner configuration — please copy the structured enquiry brief below.',
  };
}
