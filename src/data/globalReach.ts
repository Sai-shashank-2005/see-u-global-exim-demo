/**
 * International Buyer Trade Readiness & Dispatch Scope.
 * Intentionally avoids fabricated maritime corridors, specific unverified ports,
 * or unconfirmed export country lists.
 */

export interface TradeScopePillar {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly summary: string;
  readonly buyerParameter: string;
}

export interface GlobalTradeReadiness {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly verificationNote: string;
  readonly pillars: ReadonlyArray<TradeScopePillar>;
}

export const globalTradeReadiness: GlobalTradeReadiness = {
  eyebrow: 'International Trade Readiness',
  title: 'Export enquiry coordination structured around buyer-specified destinations.',
  description:
    'International enquiries are evaluated across buyer-nominated destination ports and importing countries, with commercial quotations, packaging, and documentation confirmed on request.',
  verificationNote:
    'Destination feasibility, transit schedules, and importing-country compliance requirements are confirmed per enquiry rather than assumed through fixed regional claims.',
  pillars: [
    {
      id: 'buyer-specified-ports',
      code: '01',
      title: 'Buyer-Specified Destination Ports',
      summary:
        'Quotations and dispatch plans are structured around the destination port, airport, or city nominated in your trade enquiry.',
      buyerParameter: 'Confirmed via destination port & country in RFQ',
    },
    {
      id: 'quotation-on-request',
      code: '02',
      title: 'Commercial Quotation on Request',
      summary:
        'Pricing, delivery responsibilities, and indicative shipment schedules are issued per enquiry after confirming product scope and volume.',
      buyerParameter: 'Confirmed per formal commercial quotation',
    },
    {
      id: 'destination-documentation',
      code: '03',
      title: 'Destination Import Alignment',
      summary:
        'Export paperwork and product-specific compliance requirements are reviewed against the buyer’s importing market norms before order confirmation.',
      buyerParameter: 'Confirmed against destination regulations',
    },
    {
      id: 'flexible-dispatch-scope',
      code: '04',
      title: 'Order-Specific Dispatch Coordination',
      summary:
        'Shipment handling—whether fresh produce or shelf-stable dry commodities—is aligned with buyer timelines and agreed delivery terms.',
      buyerParameter: 'Confirmed per order & product category',
    },
  ],
};
