/**
 * Standard 6-stage enquiry-to-dispatch workflow in simple, clear English.
 */

export interface ProcessStage {
  readonly step: string;
  readonly title: string;
  readonly summary: string;
  readonly output: string;
  readonly buyerInput: string;
  readonly tradeDeskAction: string;
}

export const processWorkflowMeta = {
  eyebrow: 'How It Works',
  title: 'Six clear steps from your enquiry to shipment.',
  description:
    'We keep export orders simple. Every grade, pack size, and document is confirmed with you before shipping.',
} as const;

export const processStages: ReadonlyArray<ProcessStage> = [
  {
    step: '01',
    title: 'Enquiry Receipt',
    summary:
      'Send us your required product, quantity, and destination port or city.',
    output: 'Enquiry Logged',
    buyerInput: 'Product name, quantity needed, destination port, and shipping terms.',
    tradeDeskAction: 'Our team reviews your request and assigns an enquiry reference.',
  },
  {
    step: '02',
    title: 'Specification & Volume Confirmation',
    summary:
      'We confirm product variety, grade, pack size, and total order volume directly with you.',
    output: 'Specs Aligned',
    buyerInput: 'Preferred variety, size or grade, and bag or carton weight.',
    tradeDeskAction: 'Checks seasonal stock and sends a clear product spec summary.',
  },
  {
    step: '03',
    title: 'Commercial Quotation',
    summary:
      'Receive a clear price quote based on your product, shipping terms, and delivery schedule.',
    output: 'Quotation Issued',
    buyerInput: 'Choice of shipping terms (FOB, CIF, CFR, or EXW).',
    tradeDeskAction: 'Sends an itemized quote with price validity and lead time.',
  },
  {
    step: '04',
    title: 'Order & Packaging Coordination',
    summary:
      'Confirm your order and finalize bag or carton weights and export labeling.',
    output: 'Order Confirmed',
    buyerInput: 'Purchase order confirmation, label marks, and target dispatch date.',
    tradeDeskAction: 'Prepares export packing and coordinates your shipment timeline.',
  },
  {
    step: '05',
    title: 'Export Documentation',
    summary:
      'We prepare shipping papers and check all import documents needed for your country.',
    output: 'Docs Aligned',
    buyerInput: 'Destination customs rules and consignee document details.',
    tradeDeskAction: 'Prepares invoice, packing list, and required export certificates.',
  },
  {
    step: '06',
    title: 'Dispatch Readiness',
    summary:
      'Final shipment checks are completed, document copies are shared, and cargo is handed over for transit.',
    output: 'Dispatch Ready',
    buyerInput: 'Final consignee confirmation for receiving at destination port.',
    tradeDeskAction: 'Shares shipping document copies and confirms handover schedule.',
  },
];
