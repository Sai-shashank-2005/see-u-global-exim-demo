/**
 * International buyer destination readiness in plain, clear English.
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
  eyebrow: 'Global Export Reach',
  title: 'Delivering to the destination port you choose.',
  description:
    'We quote and plan every shipment around your chosen port, country import rules, and delivery schedule.',
  verificationNote:
    'Transit routes, delivery feasibility, and country import rules are checked for every enquiry.',
  pillars: [
    {
      id: 'buyer-specified-ports',
      code: '01',
      title: 'Buyer-Specified Destination Ports',
      summary:
        'Quotes and dispatch plans are built around the seaport, airport, or city you name.',
      buyerParameter: 'Confirmed from your enquiry',
    },
    {
      id: 'quotation-on-request',
      code: '02',
      title: 'Clear Quotes on Request',
      summary:
        'Pricing, shipping terms, and schedules are shared after confirming your product and volume.',
      buyerParameter: 'Confirmed in formal quote',
    },
    {
      id: 'destination-documentation',
      code: '03',
      title: 'Country Import Paperwork',
      summary:
        'Export documents are checked against your country’s customs and food import rules before shipping.',
      buyerParameter: 'Matched to destination rules',
    },
    {
      id: 'flexible-dispatch-scope',
      code: '04',
      title: 'Product-Safe Handling',
      summary:
        'Fresh produce and dry goods are packed and scheduled to suit shelf-life and transit needs.',
      buyerParameter: 'Planned per product type',
    },
  ],
};
