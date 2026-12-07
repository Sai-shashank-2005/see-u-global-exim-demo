export interface ProcessStage {
  readonly step: string;
  readonly title: string;
  readonly summary: string;
  readonly output: string;
}

export const processStages: ReadonlyArray<ProcessStage> = [
  {
    step: '01',
    title: 'Buyer Enquiry',
    summary: 'Receive target product specs, quantity, destination port, and preferred Incoterms®.',
    output: 'RFQ Logged',
  },
  {
    step: '02',
    title: 'Feasibility & Compliance',
    summary: 'Validate HS classification, destination import standards, and packaging requirements.',
    output: 'Spec Matrix',
  },
  {
    step: '03',
    title: 'Sourcing & Sampling',
    summary: 'Match with audited origin producers and dispatch courier evaluation samples if required.',
    output: 'Sample Sign-Off',
  },
  {
    step: '04',
    title: 'Formal Quotation',
    summary: 'Issue transparent FOB/CIF/CFR Proforma Invoice with production lead time and payment terms.',
    output: 'Proforma Invoice',
  },
  {
    step: '05',
    title: 'Quality Verification',
    summary: 'Conduct pre-shipment inspection, lab checks, and export packaging audit prior to dispatch.',
    output: 'Inspection Report',
  },
  {
    step: '06',
    title: 'Customs Documentation',
    summary: 'Compile Commercial Invoice, Packing List, Certificate of Origin, and regulatory certificates.',
    output: 'Cleared Docs',
  },
  {
    step: '07',
    title: 'Container Dispatch',
    summary: 'Oversee container stuffing, seal logging, port gate-in, and ocean/air carrier departure.',
    output: 'Bill of Lading',
  },
  {
    step: '08',
    title: 'Delivery Coordination',
    summary: 'Transmit final negotiable documents and monitor vessel arrival through port clearance.',
    output: 'Cargo Handover',
  },
];
