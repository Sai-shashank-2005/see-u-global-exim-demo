/**
 * Trade-desk coordination capabilities and buyer-confirmed operational parameters.
 * Clearly distinguishes proposed enquiry-handling workflows from details confirmed per order.
 */

export type CapabilityScopeStatus =
  | 'Buyer Enquiry Coordination'
  | 'Proposed Operational Area'
  | 'Confirmed Upon Enquiry';

export interface CapabilityItem {
  readonly code: string;
  readonly title: string;
  readonly scopeStatus: CapabilityScopeStatus;
  readonly summary: string;
  readonly deliverables: ReadonlyArray<string>;
  readonly confirmationNote: string;
}

export const capabilitiesOverview = {
  eyebrow: 'Trade Coordination',
  title: 'Structured enquiry coordination built around buyer-confirmed specifications.',
  description:
    'Every agricultural and food trade enquiry is handled transparently — separating standard trade-desk coordination from product, packaging, and destination parameters confirmed per order.',
} as const;

export const capabilities: ReadonlyArray<CapabilityItem> = [
  {
    code: '01',
    title: 'Focused 7-Category Agri-Food Enquiry Desk',
    scopeStatus: 'Buyer Enquiry Coordination',
    summary:
      'Receive and structure international B2B enquiries across our defined catalog of Fruits, Onions, Vegetables, Spices, Coconut, Rice and Pulses, and Eggs.',
    deliverables: [
      'Category & item-level intake',
      'Multi-product enquiry consolidation',
      'Direct trade-desk response',
    ],
    confirmationNote:
      'Current crop availability, variety selection, and supply windows are confirmed upon enquiry.',
  },
  {
    code: '02',
    title: 'Buyer-Aligned Product & Origin Specifications',
    scopeStatus: 'Confirmed Upon Enquiry',
    summary:
      'Align product form, sorting expectations, size grading, and botanical or cultivar preferences directly with the buyer before commercial terms are finalized.',
    deliverables: [
      'Form & variety clarification',
      'Target grade alignment',
      'Pre-order specification summary',
    ],
    confirmationNote:
      'Exact origin region, cultivar grade, and inspection criteria are confirmed against each buyer enquiry.',
  },
  {
    code: '03',
    title: 'Packaging & Order Volume Configuration',
    scopeStatus: 'Confirmed Upon Enquiry',
    summary:
      'Coordinate commercial, bulk, or retail-ready packaging options and shipment quantities tailored to buyer handling and shelf-life needs.',
    deliverables: [
      'Pack weight & format options',
      'Order volume alignment',
      'Labeling preference intake',
    ],
    confirmationNote:
      'Final packaging materials, unit weights, and minimum order quantities are confirmed per quotation.',
  },
  {
    code: '04',
    title: 'Commercial Quotation & Trade Term Clarity',
    scopeStatus: 'Proposed Operational Area',
    summary:
      'Prepare structured quotations reflecting confirmed item scope, requested delivery responsibilities, and mutually agreed payment and timeline expectations.',
    deliverables: [
      'Itemized commercial quotation',
      'Agreed delivery term scope',
      'Indicative dispatch timeline',
    ],
    confirmationNote:
      'Pricing validity, payment structure, and commercial terms are issued exclusively in formal quotation.',
  },
  {
    code: '05',
    title: 'Destination Documentation & Dispatch Readiness',
    scopeStatus: 'Proposed Operational Area',
    summary:
      'Coordinate standard commercial export paperwork and review destination-country documentation requirements with the buyer ahead of dispatch.',
    deliverables: [
      'Commercial invoice & packing list',
      'Destination requirement review',
      'Dispatch schedule coordination',
    ],
    confirmationNote:
      'Destination regulatory or phytosanitary certificates depend on product category and importing country norms.',
  },
];
