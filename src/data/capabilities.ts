/**
 * Trade coordination pillars in clear, scannable plain English.
 */

export type CapabilityScopeStatus =
  | 'Direct Coordination'
  | 'Confirmed Per Order'
  | 'Export Support';

export interface CapabilityItem {
  readonly code: string;
  readonly title: string;
  readonly scopeStatus: CapabilityScopeStatus;
  readonly summary: string;
  readonly deliverables: ReadonlyArray<string>;
  readonly confirmationNote: string;
}

export const capabilitiesOverview = {
  eyebrow: 'How We Support Buyers',
  title: 'Simple coordination built around your exact order needs.',
  description:
    'We review every product, pack size, and destination requirement with you before any order is confirmed.',
} as const;

export const capabilities: ReadonlyArray<CapabilityItem> = [
  {
    code: '01',
    title: 'Focused Spices & Agro Export Desk',
    scopeStatus: 'Direct Coordination',
    summary:
      'Send single or mixed-product enquiries across dried red chillies, turmeric, black pepper, cumin & coriander, tamarind, and coconut products.',
    deliverables: [
      'Single or mixed enquiries',
      'Direct team reply',
      'Clear stock updates',
    ],
    confirmationNote:
      'Current seasonal stock and supply windows are confirmed on enquiry.',
  },
  {
    code: '02',
    title: 'Clear Product & Variety Alignment',
    scopeStatus: 'Confirmed Per Order',
    summary:
      'We confirm product form, variety, and sorting standards with you before finalizing any order.',
    deliverables: [
      'Variety & form check',
      'Grade alignment',
      'Written spec summary',
    ],
    confirmationNote:
      'Exact variety, grade, and inspection checks are confirmed for every order.',
  },
  {
    code: '03',
    title: 'Packaging & Order Volume Configuration',
    scopeStatus: 'Confirmed Per Order',
    summary:
      'Choose bulk or retail pack weights and order quantities suited to your market and storage needs.',
    deliverables: [
      'Flexible pack weights',
      'Order volume options',
      'Custom label details',
    ],
    confirmationNote:
      'Final bag or carton weights and minimum order quantities are confirmed in your quote.',
  },
  {
    code: '04',
    title: 'Transparent Quotes & Trade Terms',
    scopeStatus: 'Export Support',
    summary:
      'Receive clear pricing covering product cost, shipping terms (FOB, CIF, CFR, EXW), and dispatch timing.',
    deliverables: [
      'Itemized price quote',
      'Clear shipping terms',
      'Expected dispatch date',
    ],
    confirmationNote:
      'Final pricing, payment terms, and validity are shared in your formal quote.',
  },
  {
    code: '05',
    title: 'Export Paperwork & Port Readiness',
    scopeStatus: 'Export Support',
    summary:
      'We prepare commercial shipping documents and align destination import paperwork before dispatch.',
    deliverables: [
      'Invoice & packing list',
      'Country rule check',
      'Port handover plan',
    ],
    confirmationNote:
      'Required phytosanitary or customs certificates depend on product and destination country.',
  },
];
