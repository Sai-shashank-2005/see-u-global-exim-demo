export interface TrustPillar {
  readonly id: string;
  readonly code: string;
  readonly label: string;
  readonly detail: string;
  readonly icon: 'ship' | 'shield-check' | 'file-check' | 'globe';
}

export const trustPillars: ReadonlyArray<TrustPillar> = [
  {
    id: 'container-logistics',
    code: 'FCL / LCL',
    label: 'Containerized Ocean & Air Freight',
    detail: '20ft, 40ft & High-Cube coordination',
    icon: 'ship',
  },
  {
    id: 'quality-inspection',
    code: 'QC PROTOCOL',
    label: 'Pre-Shipment Quality Verification',
    detail: 'Batch-level inspection prior to dispatch',
    icon: 'shield-check',
  },
  {
    id: 'export-docs',
    code: 'COMPLIANCE',
    label: 'Full Export Documentation',
    detail: 'CI, PL, COO, Bill of Lading & Phytosanitary',
    icon: 'file-check',
  },
  {
    id: 'incoterms',
    code: 'INCOTERMS 2020',
    label: 'Flexible Global Trade Terms',
    detail: 'FOB, CIF, CFR & EXW trade structures',
    icon: 'globe',
  },
];
