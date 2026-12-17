/**
 * Customer-provided Company Values and Supporting Highlights
 * for SEEU Global Exim ("The Pillars of Our Promise").
 */

export interface CompanyValue {
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly tag: string;
  readonly commitment: string;
}

export interface SupportingHighlight {
  readonly label: string;
  readonly detail: string;
  readonly icon: 'shield-check' | 'sprout' | 'truck' | 'globe';
}

export const valuesSectionMeta = {
  eyebrow: 'Our Values',
  title: 'The Pillars of Our Promise',
  description:
    'Our commitments define the quality of our products and the relationships we build.',
} as const;

export const supportingHighlights: ReadonlyArray<SupportingHighlight> = [
  {
    label: 'Quality Assured',
    detail: 'Checked carefully before dispatch',
    icon: 'shield-check',
  },
  {
    label: 'Farm Direct',
    detail: 'Sourced directly from Indian origins',
    icon: 'sprout',
  },
  {
    label: 'Fast Logistics',
    detail: 'On-time packing and port handover',
    icon: 'truck',
  },
  {
    label: 'Global Delivery',
    detail: 'Shipped to your destination port',
    icon: 'globe',
  },
];

export const companyValues: ReadonlyArray<CompanyValue> = [
  {
    code: '01',
    title: 'Quality Excellence',
    description:
      'Uncompromising quality standards with rigorous testing and certification processes.',
    tag: 'Quality Checked',
    commitment: 'Pre-dispatch grade verification',
  },
  {
    code: '02',
    title: 'Transparency',
    description:
      'Clear specifications, transparent pricing and documentation shared before you pay.',
    tag: 'Open Pricing',
    commitment: 'Written specs before payment',
  },
  {
    code: '03',
    title: 'Global Reach',
    description:
      'Serving international markets through reliable export coordination and supply relationships.',
    tag: 'Worldwide Supply',
    commitment: 'Port-aligned export planning',
  },
  {
    code: '04',
    title: 'Customer First',
    description:
      'Building lasting relationships through transparency, communication and exceptional service.',
    tag: 'Direct Support',
    commitment: 'Direct desk communication',
  },
];
