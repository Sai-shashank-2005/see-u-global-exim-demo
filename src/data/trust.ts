import { siteConfig } from '@/config/site';

/**
 * Factual trade highlights and the 4 business credentials from the customer-uploaded
 * license and compliance screenshot (`Govt. Registered`, `ICEGATE Authorised`,
 * `FSSAI`, and `APEDA`). Optional registration numbers are displayed when set in env.
 */

export interface TrustPillar {
  readonly id: string;
  readonly code: string;
  readonly label: string;
  readonly detail: string;
  readonly icon: 'ship' | 'shield-check' | 'file-check' | 'globe';
}

export interface ExportCredential {
  readonly id: string;
  readonly group: 'Registration' | 'Certification';
  readonly title: string;
  readonly subtitle: string;
  readonly note: string;
  readonly licenseNumber: string | null;
  readonly tone: 'mint' | 'gold' | 'teal';
  readonly icon: 'shield-check' | 'file-text' | 'award' | 'badge-check';
}

export const trustPillars: ReadonlyArray<TrustPillar> = [
  {
    id: 'product-scope',
    code: '06 PRODUCTS',
    label: 'Spices & Agro Products',
    detail: 'Dried red chillies, turmeric, black pepper, cumin & coriander, tamarind, and coconut products.',
    icon: 'globe',
  },
  {
    id: 'enquiry-alignment',
    code: 'DIRECT QUOTES',
    label: 'Clear Specs Before Order',
    detail: 'Product grade, packing, and volume agreed directly with you.',
    icon: 'shield-check',
  },
  {
    id: 'documentation-readiness',
    code: 'EXPORT DOCS',
    label: 'Ready Export Paperwork',
    detail: 'Invoices, packing lists, and customs papers prepared before shipping.',
    icon: 'file-check',
  },
  {
    id: 'dispatch-readiness',
    code: 'GLOBAL PORTS',
    label: 'Shipped to Your Port',
    detail: 'Quotations and schedules planned for your destination port.',
    icon: 'ship',
  },
];

const regs = siteConfig.registrations;

export const exportCredentials: ReadonlyArray<ExportCredential> = [
  {
    id: 'govt-registered',
    group: 'Registration',
    title: 'Govt. Registered',
    subtitle: 'DGFT Importer-Exporter Code',
    note: 'Registered under India’s Directorate General of Foreign Trade for international exports.',
    licenseNumber: regs.iecCode ? `IEC: ${regs.iecCode}` : null,
    tone: 'mint',
    icon: 'shield-check',
  },
  {
    id: 'icegate-authorised',
    group: 'Registration',
    title: 'ICEGATE Authorised',
    subtitle: 'Indian Customs e-filing',
    note: 'Electronic customs clearance and export filing through Indian port systems.',
    licenseNumber: null,
    tone: 'mint',
    icon: 'file-text',
  },
  {
    id: 'fssai-certified',
    group: 'Certification',
    title: 'FSSAI',
    subtitle: 'Food Safety Certified',
    note: 'Food safety and handling compliance for agricultural and food exports.',
    licenseNumber: regs.fssaiLicense ? `FSSAI: ${regs.fssaiLicense}` : null,
    tone: 'gold',
    icon: 'shield-check',
  },
  {
    id: 'apeda-registered',
    group: 'Certification',
    title: 'APEDA',
    subtitle: 'Registered Exporter',
    note: 'Agricultural & Processed Food Products Export Development Authority registration.',
    licenseNumber: regs.apedaRcmc ? `RCMC: ${regs.apedaRcmc}` : null,
    tone: 'teal',
    icon: 'badge-check',
  },
];
