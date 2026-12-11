/**
 * Factual trade-enquiry commitments for SEEU Global Exim.
 * Intentionally avoids unverified regulatory, certification, facility, or volume claims.
 */

export interface TrustPillar {
  readonly id: string;
  readonly code: string;
  readonly label: string;
  readonly detail: string;
  readonly icon: 'ship' | 'shield-check' | 'file-check' | 'globe';
}

export const trustPillars: ReadonlyArray<TrustPillar> = [
  {
    id: 'product-scope',
    code: '07 CATEGORIES',
    label: 'Authoritative Product Scope',
    detail: '27 agricultural & food items across Fruits, Onions, Vegetables, Spices, Coconut, Rice & Pulses, and Eggs',
    icon: 'globe',
  },
  {
    id: 'enquiry-alignment',
    code: 'DIRECT ENQUIRY',
    label: 'Direct Enquiry Alignment',
    detail: 'Product form, grade expectations, volume, and packing confirmed directly per buyer request',
    icon: 'shield-check',
  },
  {
    id: 'documentation-readiness',
    code: 'DOCUMENTATION',
    label: 'Transparent Documentation Readiness',
    detail: 'Commercial and destination-specific export paperwork aligned prior to order confirmation',
    icon: 'file-check',
  },
  {
    id: 'dispatch-readiness',
    code: 'DISPATCH SCOPE',
    label: 'Buyer-Nominated Port Coordination',
    detail: 'Quotation, scheduling, and dispatch parameters structured around buyer-specified destinations',
    icon: 'ship',
  },
];
