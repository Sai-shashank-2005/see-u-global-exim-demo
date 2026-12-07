export interface CapabilityItem {
  readonly code: string;
  readonly title: string;
  readonly summary: string;
  readonly deliverables: ReadonlyArray<string>;
}

export const capabilities: ReadonlyArray<CapabilityItem> = [
  {
    code: '01',
    title: 'Direct Origin Sourcing & Vendor Auditing',
    summary:
      'We bypass fragmented middlemen by qualifying primary manufacturers, processors, and mills against production capacity and export compliance.',
    deliverables: ['Factory capacity review', 'Pre-contract sample dispatch', 'Specification lock-in'],
  },
  {
    code: '02',
    title: 'Disciplined Pre-Shipment Inspection',
    summary:
      'Every lot is checked before container sealing — verifying weight tolerances, moisture levels, visual grading, and export-grade packaging integrity.',
    deliverables: ['Batch photo & video logs', 'Third-party inspection readiness', 'Seal verification'],
  },
  {
    code: '03',
    title: 'End-to-End Export Documentation',
    summary:
      'Accurate customs paperwork prevents costly port demurrage. Our trade desk prepares clean, bank-compliant shipping documents aligned to L/C or TT terms.',
    deliverables: ['Commercial Invoice & Packing List', 'Certificate of Origin', 'Bill of Lading & AWB'],
  },
  {
    code: '04',
    title: 'Container Optimization & Multimodal Freight',
    summary:
      'From 20ft FCL and 40ft High-Cube ocean containers to urgent air cargo and consolidated LCL, we coordinate port drayage, customs clearance, and carrier booking.',
    deliverables: ['FCL / LCL consolidation', 'Vessel & ETD tracking', 'Marine cargo insurance guidance'],
  },
  {
    code: '05',
    title: 'Responsive International Trade Desk',
    summary:
      'International buyers receive structured quotations within clear timeframes, transparent milestone updates, and a single point of accountability from PO to discharge port.',
    deliverables: ['Clear Proforma Invoices', 'Milestone status reporting', 'Post-arrival coordination'],
  },
];
