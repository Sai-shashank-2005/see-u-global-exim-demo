/**
 * Authoritative Spices & Agro Products Export Catalog for SEEU Global Exim.
 * Contains the 6 core export products across 2 categories (Spices and Agro Products).
 */

export type ProductCategorySlug = 'spices' | 'agro-products';

export type ProductSlug =
  | 'dried-red-chillies'
  | 'turmeric'
  | 'black-pepper'
  | 'cumin-coriander'
  | 'tamarind'
  | 'coconut-products';

export type ProductImageKey = ProductSlug;

export interface ProductEnquiryGuidance {
  readonly leadNote: string;
  readonly specifyInEnquiry: ReadonlyArray<string>;
  readonly commercialNote: string;
}

export interface Product {
  readonly slug: ProductSlug;
  readonly name: string;
  readonly categorySlug: ProductCategorySlug;
  readonly categoryLabel: string;
  readonly botanicalNote: string | null;
  readonly summary: string;
  readonly description: string;
  readonly enquiryGuidance: ProductEnquiryGuidance;
  readonly imageKey: ProductImageKey;
  readonly imageAssetPath: string | null;
  readonly imageAlt: string;
  readonly relatedSlugs: ReadonlyArray<ProductSlug>;
  readonly seoTitle: string;
  readonly seoDescription: string;
}

export interface ProductCategory {
  readonly slug: ProductCategorySlug;
  readonly index: string;
  readonly title: string;
  readonly summary: string;
  readonly productCount: number;
  readonly imageKey: ProductSlug;
  readonly imageAlt: string;
}

export const products: ReadonlyArray<Product> = [
  {
    slug: 'dried-red-chillies',
    name: 'Dried Red Chillies',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote:
      'Botanical Classification: Capsicum annuum — Teja & Guntur varieties, whole & powder, high ASTA color value.',
    summary: 'Teja & Guntur varieties, whole & powder, high ASTA color value',
    description:
      'SEEU Global Exim handles international B2B trade enquiries for Dried Red Chillies across Teja and Guntur varieties, supplied in both whole and milled powder formats with high ASTA color value. Stemmed or stemless preparation, pungency expectations, moisture limits, and export bag or carton packing are confirmed directly upon enquiry.',
    enquiryGuidance: {
      leadNote:
        'Specify your preferred variety (Teja or Guntur), whole or powder form, and ASTA color target.',
      specifyInEnquiry: [
        'Required variety (Teja, Guntur, or buyer-specified) and whole vs. powder format',
        'Stem preference (with stem or stemless), heat/pungency, and ASTA color value expectations',
        'Estimated order quantity and preferred compressed bale, PP bag, or carton weight',
        'Destination country, port of discharge, and phytosanitary/import documentation needs',
      ],
      commercialNote:
        'Harvest availability, ASTA color specifications, packing weights, and commercial terms are confirmed upon enquiry.',
    },
    imageKey: 'dried-red-chillies',
    imageAssetPath: null,
    imageAlt:
      'Vibrant whole Indian dried red chillies and ground red chilli powder arranged for spice export',
    relatedSlugs: ['turmeric', 'black-pepper', 'cumin-coriander', 'tamarind'],
    seoTitle: 'Dried Red Chillies Export | Teja & Guntur | SEEU Global Exim',
    seoDescription:
      'B2B export enquiries for Dried Red Chillies (Teja & Guntur varieties, whole & powder, high ASTA color value) with SEEU Global Exim.',
  },
  {
    slug: 'turmeric',
    name: 'Turmeric',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote:
      'Botanical Classification: Curcuma longa — Erode origin, 3–5% curcumin, whole fingers & powder.',
    summary: 'Erode origin, 3–5% curcumin, whole fingers & powder',
    description:
      'SEEU Global Exim coordinates B2B export enquiries for Erode-origin Turmeric featuring 3–5% curcumin content, supplied in whole cured fingers or finely milled powder formats. Polishing preference, moisture protection, bulk bag weights, and destination import paperwork are aligned directly with buyer requirements.',
    enquiryGuidance: {
      leadNote:
        'Clarify whether you are sourcing Erode whole turmeric fingers or milled turmeric powder.',
      specifyInEnquiry: [
        'Requested format (whole polished/unpolished fingers or ground turmeric powder)',
        'Target curcumin range (3–5%) and color or mesh-size preferences',
        'Estimated volume and preferred bulk bag or carton packing weights',
        'Destination port and food/botanical import documentation requirements',
      ],
      commercialNote:
        'Origin batch details, curcumin specifications, and commercial quotation are confirmed upon enquiry.',
    },
    imageKey: 'turmeric',
    imageAssetPath: null,
    imageAlt:
      'Whole cured Erode dried turmeric fingers beside rich golden turmeric powder',
    relatedSlugs: ['dried-red-chillies', 'black-pepper', 'cumin-coriander', 'tamarind'],
    seoTitle: 'Turmeric Export | Erode Origin 3–5% Curcumin | SEEU Global Exim',
    seoDescription:
      'B2B export enquiries for Erode-origin Turmeric (3–5% curcumin, whole fingers & powder) with SEEU Global Exim.',
  },
  {
    slug: 'black-pepper',
    name: 'Black Pepper',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote:
      'Botanical Classification: Piper nigrum — Malabar grade, 550GL+, whole & ground.',
    summary: 'Malabar grade, 550GL+, whole & ground',
    description:
      'SEEU Global Exim handles international B2B enquiries for Malabar-grade Black Pepper (550GL+) supplied in whole peppercorns and ground formats. Bulk density, machine cleaning standards, moisture-barrier export bags, and destination clearance requirements are confirmed directly per buyer request.',
    enquiryGuidance: {
      leadNote:
        'Indicate whole or ground Malabar black pepper along with your bulk density and packing needs.',
      specifyInEnquiry: [
        'Required form (whole peppercorns, cracked, or ground black pepper)',
        'Density specification (550GL+ or buyer-requested grade) and cleanliness preferences',
        'Estimated quantity and preferred multi-layer bag or carton weight',
        'Destination country and applicable spice import documentation',
      ],
      commercialNote:
        'Density parameters, cleaning standards, and packaging formats are confirmed upon enquiry.',
    },
    imageKey: 'black-pepper',
    imageAssetPath: null,
    imageAlt:
      'Whole Malabar grade black peppercorns alongside freshly ground black pepper',
    relatedSlugs: ['turmeric', 'dried-red-chillies', 'cumin-coriander', 'tamarind'],
    seoTitle: 'Black Pepper Export | Malabar Grade 550GL+ | SEEU Global Exim',
    seoDescription:
      'International B2B export enquiries for Malabar grade Black Pepper (550GL+, whole & ground) with SEEU Global Exim.',
  },
  {
    slug: 'cumin-coriander',
    name: 'Cumin & Coriander',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote:
      'Botanical Classification: Cuminum cyminum & Coriandrum sativum — Gujarat & Rajasthan origin, machine cleaned, dual format.',
    summary: 'Gujarat & Rajasthan origin, machine cleaned, dual format',
    description:
      'SEEU Global Exim supports B2B export enquiries for Gujarat and Rajasthan origin Cumin & Coriander, machine-cleaned and supplied in dual format (whole seeds and ground powder). Single-spice or paired shipments, purity targets, sack configurations, and destination compliance are confirmed per buyer specification.',
    enquiryGuidance: {
      leadNote:
        'Specify cumin, coriander, or both along with whole-seed or powder format and purity grade.',
      specifyInEnquiry: [
        'Commodity scope (Cumin, Coriander, or combined shipment) and dual-format preference (whole seeds or powder)',
        'Machine-cleaned purity percentage and sorting expectations',
        'Estimated order quantity and unit bag weights',
        'Destination port and country-specific import compliance requirements',
      ],
      commercialNote:
        'Purity tolerances, origin lot availability, and packaging terms are confirmed per quotation.',
    },
    imageKey: 'cumin-coriander',
    imageAssetPath: null,
    imageAlt:
      'Machine-cleaned whole cumin seeds and coriander seeds in dual export presentation',
    relatedSlugs: ['turmeric', 'black-pepper', 'dried-red-chillies', 'tamarind'],
    seoTitle: 'Cumin & Coriander Export | Gujarat & Rajasthan Origin | SEEU Global Exim',
    seoDescription:
      'B2B export enquiries for Gujarat & Rajasthan origin Cumin & Coriander (machine cleaned, dual format) with SEEU Global Exim.',
  },
  {
    slug: 'tamarind',
    name: 'Tamarind',
    categorySlug: 'agro-products',
    categoryLabel: 'Agro Products',
    botanicalNote:
      'Botanical Classification: Tamarindus indica — seedless & with seed blocks, raw & processed.',
    summary: 'Seedless & with seed blocks, raw & processed',
    description:
      'SEEU Global Exim facilitates international B2B enquiries for Indian Tamarind across seedless and with-seed compressed blocks, supplied in raw and processed grades. Block weight, pulp color, moisture profile, protective poly-lined carton packing, and destination import paperwork are aligned directly with buyers.',
    enquiryGuidance: {
      leadNote:
        'Clarify whether you require seedless or with-seed tamarind blocks and raw or processed grade.',
      specifyInEnquiry: [
        'Product format (seedless blocks, with-seed blocks, raw, or processed tamarind)',
        'Preferred block unit weight (e.g. 500g, 1kg, 5kg, 10kg, or bulk) and pulp grade',
        'Estimated order quantity and master carton packing preferences',
        'Destination port and food-import documentation requirements',
      ],
      commercialNote:
        'Seasonal crop availability, block weights, and shipment schedules are confirmed upon enquiry.',
    },
    imageKey: 'tamarind',
    imageAssetPath: null,
    imageAlt:
      'Pressed seedless Indian tamarind blocks beside natural whole tamarind pods',
    relatedSlugs: ['coconut-products', 'dried-red-chillies', 'turmeric', 'cumin-coriander'],
    seoTitle: 'Tamarind Export | Seedless & With Seed Blocks | SEEU Global Exim',
    seoDescription:
      'Submit B2B export enquiries for Indian Tamarind (seedless & with seed blocks, raw & processed) with SEEU Global Exim.',
  },
  {
    slug: 'coconut-products',
    name: 'Coconut Products',
    categorySlug: 'agro-products',
    categoryLabel: 'Agro Products',
    botanicalNote:
      'Botanical Classification: Cocos nucifera — desiccated coconut, coconut powder, raw coconut.',
    summary: 'Desiccated coconut, coconut powder, raw coconut',
    description:
      'SEEU Global Exim coordinates B2B export enquiries across Coconut Products including desiccated coconut, coconut powder, and raw mature coconuts. Grade cut (fine or medium), fat content, moisture limits, multi-layer craft or ventilated sack packing, and destination transit schedules are confirmed directly upon enquiry.',
    enquiryGuidance: {
      leadNote:
        'Indicate whether you are sourcing desiccated coconut, coconut powder, or raw coconuts.',
      specifyInEnquiry: [
        'Product line (desiccated coconut, coconut powder, or raw semi-husked/mature coconut)',
        'Grade cut (fine/medium), fat preference, or nut weight/count per bag',
        'Estimated shipment quantity and preferred kraft bag or ventilated sack weight',
        'Destination port and importing-country inspection requirements',
      ],
      commercialNote:
        'Supply availability, grading specifications, and commercial quotation are confirmed upon enquiry.',
    },
    imageKey: 'coconut-products',
    imageAssetPath: null,
    imageAlt:
      'Split raw coconuts alongside bowls of desiccated coconut and coconut powder',
    relatedSlugs: ['tamarind', 'turmeric', 'black-pepper', 'dried-red-chillies'],
    seoTitle: 'Coconut Products Export | Desiccated, Powder & Raw | SEEU Global Exim',
    seoDescription:
      'B2B export enquiries for Coconut Products (desiccated coconut, coconut powder, raw coconut) with SEEU Global Exim.',
  },
];

export const productCategories: ReadonlyArray<ProductCategory> = [
  {
    slug: 'spices',
    index: '01',
    title: 'Spices',
    summary:
      'Dried Red Chillies, Turmeric, Black Pepper, and Cumin & Coriander in whole and ground formats.',
    productCount: products.filter((p) => p.categorySlug === 'spices').length,
    imageKey: 'dried-red-chillies',
    imageAlt: 'Whole and ground Indian export spices',
  },
  {
    slug: 'agro-products',
    index: '02',
    title: 'Agro Products',
    summary:
      'Tamarind blocks (seedless & with seed) and Coconut Products (desiccated, powder, and raw).',
    productCount: products.filter((p) => p.categorySlug === 'agro-products').length,
    imageKey: 'coconut-products',
    imageAlt: 'Indian tamarind and coconut agro export products',
  },
];

const productBySlugMap = new Map<string, Product>(products.map((p) => [p.slug, p]));
const categoryBySlugMap = new Map<string, ProductCategory>(
  productCategories.map((c) => [c.slug, c]),
);

export function getProductBySlug(slug: string): Product | undefined {
  return productBySlugMap.get(slug);
}

export function getProductsByCategory(categorySlug: string): ReadonlyArray<Product> {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getRelatedProducts(slug: string, limit = 4): ReadonlyArray<Product> {
  const current = getProductBySlug(slug);
  if (!current) return [];

  const resolved: Product[] = [];
  for (const relSlug of current.relatedSlugs) {
    if (relSlug === current.slug) continue;
    const item = getProductBySlug(relSlug);
    if (item) resolved.push(item);
    if (resolved.length >= limit) break;
  }
  return resolved;
}

export function getCategoryBySlug(categorySlug: string): ProductCategory | undefined {
  return categoryBySlugMap.get(categorySlug);
}
