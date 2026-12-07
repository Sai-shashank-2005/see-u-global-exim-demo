export type ProductImageKey =
  | 'agro'
  | 'industrial'
  | 'textiles'
  | 'packaging';

export interface ProductDivision {
  readonly slug: string;
  readonly index: string;
  readonly title: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly description: string;
  readonly imageKey: ProductImageKey;
  readonly imageAlt: string;
  readonly highlights: ReadonlyArray<string>;
  readonly specifications: ReadonlyArray<{
    readonly label: string;
    readonly value: string;
  }>;
  readonly packagingOptions: ReadonlyArray<string>;
  readonly incoterms: ReadonlyArray<string>;
  readonly verificationNote: string;
}

export const productDivisions: ReadonlyArray<ProductDivision> = [
  {
    slug: 'agro-commodities',
    index: '01',
    title: 'Agricultural & Spice Commodities',
    subtitle: 'Origin-sourced food ingredients, spices, grains & botanicals',
    summary:
      'Direct origin sourcing from vetted processing houses with batch moisture testing, clean grading, and export-compliant packaging.',
    description:
      'SEEU Global Exim coordinates the procurement and export of graded agricultural commodities, whole and ground spices, pulses, and specialty grains. Every consignment undergoes pre-shipment moisture, purity, and packaging checks aligned with destination import norms.',
    imageKey: 'agro',
    imageAlt:
      'Assorted export-grade whole spices and agricultural commodities arranged for international inspection',
    highlights: [
      'Direct mill & farm-gate processor sourcing',
      'Moisture, aflatoxin & foreign-matter batch screening',
      'Private-label retail pouches or 25kg/50kg export PP & jute sacks',
      'Phytosanitary & fumigation certification coordinated per destination',
    ],
    specifications: [
      { label: 'Load Configuration', value: '20ft / 40ft Dry & Reefer Containers' },
      { label: 'Grading Standard', value: 'Buyer-specified Export Grade A / FAQ' },
      { label: 'Documentation', value: 'Phytosanitary, COO, Lab COA, Packing List' },
      { label: 'Minimum Order', value: '1x 20ft FCL or Consolidated LCL Trial' },
    ],
    packagingOptions: [
      '25kg / 50kg Multi-wall Kraft & PP Woven Bags',
      'Vacuum-sealed 5kg / 10kg Master Cartons',
      'Moisture-barrier Bulk Tote Bags (FIBC)',
    ],
    incoterms: ['FOB', 'CIF', 'CFR'],
    verificationNote:
      'Division scope configurable to buyer-confirmed HS codes and origin specifications.',
  },
  {
    slug: 'industrial-engineering',
    index: '02',
    title: 'Industrial & Engineering Components',
    subtitle: 'Precision hardware, machined parts & industrial consumables',
    summary:
      'Manufactured-to-drawing fasteners, castings, fittings, and industrial hardware sourced from audited precision workshops.',
    description:
      'For industrial distributors and OEM procurement teams, SEEU Global Exim manages vendor qualification, dimensional tolerance inspection, anti-corrosion export crating, and sea/air replenishment schedules.',
    imageKey: 'industrial',
    imageAlt:
      'Precision steel industrial components and machined metal hardware prepared for export',
    highlights: [
      'Machined to ISO / DIN / ASTM buyer drawings',
      'Material test reports (MTR) & dimensional inspection checklists',
      'VCI anti-corrosion wrap & ISPM-15 heat-treated wooden pallets',
      'Scheduled replenishment for OEM & industrial stockists',
    ],
    specifications: [
      { label: 'Material Scope', value: 'Carbon Steel, SS304/316, Brass, Aluminum' },
      { label: 'Quality Control', value: 'AQL Sampling & Pre-Dispatch Dimensional Audit' },
      { label: 'Crating Standard', value: 'ISPM-15 Certified Export Wooden Crates' },
      { label: 'Freight Modes', value: 'Ocean FCL/LCL & Express Air Cargo' },
    ],
    packagingOptions: [
      'VCI Corrosion-Inhibitor Poly-lined Cartons',
      'ISPM-15 Heat-treated Timber Crates',
      'Steel-strapped Euro & Standard Pallets',
    ],
    incoterms: ['FOB', 'CIF', 'EXW', 'DDP (Select Lanes)'],
    verificationNote:
      'Manufactured and sourced strictly against confirmed buyer drawings and technical tolerances.',
  },
  {
    slug: 'textiles-apparel',
    index: '03',
    title: 'Textiles & Home Linens',
    subtitle: 'Woven cottons, hospitality linens & commercial fabrics',
    summary:
      'Quality-verified yarns, woven greige/dyed fabrics, and institutional hospitality textiles engineered for international retail and hospitality buyers.',
    description:
      'Connecting global wholesalers and hospitality procurement teams with established textile clusters, SEEU Global Exim oversees GSM consistency, colorfastness checks, lab-dip approvals, and moisture-protected container stuffing.',
    imageKey: 'textiles',
    imageAlt:
      'Layered woven cotton textiles and natural fabrics folded for quality audit',
    highlights: [
      'Lab-dip & strike-off verification prior to bulk dyeing',
      'GSM, shrinkage & tear-strength inspection reporting',
      'Custom folding, barcoding & retail carton compliance',
      'Bale & roll packing engineered for humid ocean transit',
    ],
    specifications: [
      { label: 'Fiber Focus', value: 'Combed Cotton, Linen Blends, Technical Weaves' },
      { label: 'Inspection Protocol', value: '4-Point Fabric Inspection & Carton Audit' },
      { label: 'Lead Coordination', value: 'Sample Dispatch -> Bulk Production -> Stuffing' },
      { label: 'Packaging', value: 'Waterproof Poly-wrapped Bales & Master Cartons' },
    ],
    packagingOptions: [
      'Double-layered Waterproof Export Bales',
      'Desiccant-protected Master Corrugated Cartons',
      'Roll-packed Tubes with Core Protection',
    ],
    incoterms: ['FOB', 'CIF', 'CFR'],
    verificationNote:
      'GSM, weave density, and compliance certifications matched to buyer purchase orders.',
  },
  {
    slug: 'sustainable-substrates',
    index: '04',
    title: 'Sustainable & Coco-Fiber Substrates',
    subtitle: 'Natural coco peat blocks, fiber mats & eco-packaging',
    summary:
      'Compressed horticultural coco substrates and biodegradable fiber materials engineered for commercial growers and sustainable packaging buyers.',
    description:
      'Designed for commercial greenhouses, landscaping distributors, and sustainable packaging converters, our eco-substrate division delivers low-EC and buffered blocks, grow bags, and natural fiber mats compressed for optimal container utilization.',
    imageKey: 'packaging',
    imageAlt:
      'Natural compressed organic fiber blocks and eco-friendly agricultural packaging material',
    highlights: [
      'Custom EC (<0.5 mS/cm) & pH conditioning options',
      'High-compression 5kg blocks & 650g retail briquettes',
      'Palletized or floor-loaded 40ft High-Cube optimization',
      'Moisture & expansion-ratio verification per production lot',
    ],
    specifications: [
      { label: 'Compression Format', value: '5kg Blocks, 650g Briquettes, Grow Slabs' },
      { label: 'Container Yield', value: '40ft High-Cube Palletized or Loose Load' },
      { label: 'EC Conditioning', value: 'Washed Low-EC / Unwashed / Buffered' },
      { label: 'Testing', value: 'pH, EC, Moisture & Sieve Analysis Report' },
    ],
    packagingOptions: [
      'Shrink-wrapped Palletized Stacks',
      'Printed Retail Sleeve Briquettes',
      'Bulk Floor-loaded Export Bundles',
    ],
    incoterms: ['FOB', 'CIF', 'CFR'],
    verificationNote:
      'Expansion yield and EC/pH parameters verified against buyer horticultural specs.',
  },
];
