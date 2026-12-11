/**
 * Proposed standard international enquiry-to-dispatch workflow.
 * Framed transparently as a structured coordination sequence rather than a claim
 * of owned facilities, warehouses, or third-party laboratory infrastructure.
 */

export interface ProcessStage {
  readonly step: string;
  readonly title: string;
  readonly summary: string;
  readonly output: string;
}

export const processWorkflowMeta = {
  eyebrow: 'Proposed Enquiry Workflow',
  title: 'Six structured stages from buyer enquiry to dispatch readiness.',
  description:
    'Proposed standard trade coordination workflow. Specific inspection, packaging, and documentation requirements are confirmed with the buyer per product and destination.',
} as const;

export const processStages: ReadonlyArray<ProcessStage> = [
  {
    step: '01',
    title: 'Enquiry Receipt',
    summary:
      'Receive buyer requirements covering target product or category, estimated quantity, destination port or country, and commercial notes.',
    output: 'Enquiry Logged',
  },
  {
    step: '02',
    title: 'Specification & Volume Confirmation',
    summary:
      'Confirm product form, variety or grade expectations, packaging preferences, and requested order volume directly with the buyer.',
    output: 'Specs Aligned',
  },
  {
    step: '03',
    title: 'Commercial Quotation',
    summary:
      'Prepare and share a transparent commercial quotation based on confirmed product scope, agreed trade terms, and indicative lead times.',
    output: 'Quotation Issued',
  },
  {
    step: '04',
    title: 'Order & Packaging Coordination',
    summary:
      'Confirm the purchase order and coordinate packaging format, unit weights, and preparation schedules in line with buyer instructions.',
    output: 'Order Confirmed',
  },
  {
    step: '05',
    title: 'Export Documentation',
    summary:
      'Prepare commercial shipping paperwork and align any destination-specific regulatory or import documentation required for clearance.',
    output: 'Docs Aligned',
  },
  {
    step: '06',
    title: 'Dispatch Readiness',
    summary:
      'Coordinate final pre-dispatch readiness, share shipping document copies, and align handover timelines for the buyer-nominated destination port.',
    output: 'Dispatch Ready',
  },
];
