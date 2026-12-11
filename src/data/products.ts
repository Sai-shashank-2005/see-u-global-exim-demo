/**
 * Authoritative Agricultural & Food Export Catalog for SEEU Global Exim.
 * Contains all 27 supplied trade items organized across 7 categories.
 * Descriptions and enquiry guidance avoid invented cultivars, grades,
 * origins, certifications, volumes, or packaging specifications.
 */

export type ProductCategorySlug =
  | 'fruits'
  | 'onions'
  | 'vegetables'
  | 'spices'
  | 'coconut'
  | 'rice-and-pulses'
  | 'other-products';

export type ProductSlug =
  | 'fresh-fruits'
  | 'dried-fruits'
  | 'fresh-onions'
  | 'fresh-vegetables'
  | 'dried-vegetables'
  | 'potatoes'
  | 'moringa-drumstick'
  | 'tomato'
  | 'black-pepper'
  | 'cumin'
  | 'turmeric'
  | 'cardamom'
  | 'dried-chilli'
  | 'red-chilli'
  | 'green-chilli'
  | 'cloves'
  | 'ginger'
  | 'garlic'
  | 'coconut'
  | 'basmati-rice'
  | 'ponni-rice'
  | 'sona-masoori-rice'
  | 'jeera-samba-rice'
  | 'ir64-rice'
  | 'brown-rice'
  | 'chickpeas'
  | 'eggs';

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
  readonly imageKey: ProductCategorySlug;
  readonly imageAlt: string;
}

export const products: ReadonlyArray<Product> = [
  // 01. Fruits (2)
  {
    slug: 'fresh-fruits',
    name: 'Fresh Fruits',
    categorySlug: 'fruits',
    categoryLabel: 'Fruits',
    botanicalNote: null,
    summary:
      'Fresh fruit trade enquiries structured around seasonal availability, requested varieties, and buyer destination requirements.',
    description:
      'SEEU Global Exim handles international B2B trade enquiries for fresh fruits. Because fresh produce requirements vary by harvest calendar, cultivar preference, ripeness stage, and importing-country handling rules, exact specifications and supply windows are confirmed directly upon enquiry.',
    enquiryGuidance: {
      leadNote: 'Share your target fruit varieties and arrival window to receive a tailored quotation.',
      specifyInEnquiry: [
        'Specific fruit varieties or cultivars required',
        'Requested size grading, ripeness stage, and shelf-life expectations',
        'Estimated order quantity and target delivery frequency',
        'Preferred carton packing and destination port or city',
      ],
      commercialNote:
        'Seasonal availability, cold-chain handling, and destination import documentation are confirmed during quotation.',
    },
    imageKey: 'fresh-fruits',
    imageAssetPath: null,
    imageAlt: 'Assorted fresh tropical and orchard fruits arranged for agricultural trade display',
    relatedSlugs: ['dried-fruits', 'fresh-vegetables', 'tomato', 'coconut'],
    seoTitle: 'Fresh Fruits Export Enquiry | Fruits | SEEU Global Exim',
    seoDescription:
      'Submit B2B export enquiries for Fresh Fruits with SEEU Global Exim. Variety, grading, packing, and destination terms confirmed upon enquiry.',
  },
  {
    slug: 'dried-fruits',
    name: 'Dried Fruits',
    categorySlug: 'fruits',
    categoryLabel: 'Fruits',
    botanicalNote: null,
    summary:
      'Dehydrated and dried fruit trade enquiries tailored for wholesale food buyers, distributors, and ingredient processors.',
    description:
      'SEEU Global Exim coordinates B2B trade enquiries for dried fruits across commercial and bulk wholesale formats. Product selection, moisture preference, cut or whole form, and protective packaging are aligned directly with buyer specifications prior to quotation.',
    enquiryGuidance: {
      leadNote: 'Specify the dried fruit items, form, and packing format needed for your market.',
      specifyInEnquiry: [
        'Target dried fruit items and preferred form (whole, sliced, or diced)',
        'Moisture or processing preferences (unsweetened, natural, or buyer-specified)',
        'Estimated volume and desired unit pack weights',
        'Destination country and applicable food-import documentation needs',
      ],
      commercialNote:
        'Final product specifications, packaging options, and commercial terms are confirmed per buyer enquiry.',
    },
    imageKey: 'dried-fruits',
    imageAssetPath: null,
    imageAlt: 'Assorted natural dried fruits prepared for wholesale food trade',
    relatedSlugs: ['fresh-fruits', 'dried-vegetables', 'cardamom', 'cloves'],
    seoTitle: 'Dried Fruits Export Enquiry | Fruits | SEEU Global Exim',
    seoDescription:
      'B2B export enquiries for Dried Fruits at SEEU Global Exim. Confirm item form, packaging weights, and destination terms directly upon request.',
  },

  // 02. Onions (1)
  {
    slug: 'fresh-onions',
    name: 'Fresh Onions',
    categorySlug: 'onions',
    categoryLabel: 'Onions',
    botanicalNote: 'Botanical Classification: Allium cepa (bulb vegetable).',
    summary:
      'Fresh onion export enquiries aligned by bulb size preference, curing condition, ventilated packing, and destination port.',
    description:
      'SEEU Global Exim handles international buyer enquiries for fresh onions. Size range, color preference, skin curing, ventilated sack packaging, and shipment timelines are matched to each buyer’s wholesale or retail market norms upon enquiry.',
    enquiryGuidance: {
      leadNote: 'Include preferred bulb size, color type, and packing weight for accurate quoting.',
      specifyInEnquiry: [
        'Preferred onion type and bulb diameter range',
        'Requested bag type and unit weight (commercial or bulk mesh packing)',
        'Estimated order volume and target shipment schedule',
        'Destination country, port of discharge, and import paperwork requirements',
      ],
      commercialNote:
        'Crop availability, grading tolerances, and dispatch schedules are confirmed upon enquiry.',
    },
    imageKey: 'fresh-onions',
    imageAssetPath: null,
    imageAlt: 'Whole cured fresh onions sorted for agricultural export trade',
    relatedSlugs: ['potatoes', 'garlic', 'tomato', 'fresh-vegetables'],
    seoTitle: 'Fresh Onions Export Enquiry | Onions | SEEU Global Exim',
    seoDescription:
      'Submit international B2B enquiries for Fresh Onions with SEEU Global Exim. Size range, ventilated packing, and destination terms confirmed on request.',
  },

  // 03. Vegetables (5)
  {
    slug: 'fresh-vegetables',
    name: 'Fresh Vegetables',
    categorySlug: 'vegetables',
    categoryLabel: 'Vegetables',
    botanicalNote: null,
    summary:
      'Fresh vegetable export enquiries coordinated around seasonal harvest availability, sorting preferences, and destination delivery needs.',
    description:
      'SEEU Global Exim supports international trade enquiries for fresh vegetables across wholesale and food-service channels. Specific vegetable assortments, size grading, ventilated or insulated packaging, and transit timelines are confirmed per buyer request.',
    enquiryGuidance: {
      leadNote: 'List your required vegetable items and target delivery schedule when requesting a quote.',
      specifyInEnquiry: [
        'Specific fresh vegetable items and quantity breakdown',
        'Quality, size, and sorting expectations',
        'Preferred carton or crate packing and temperature-handling needs',
        'Destination city, port or airport, and import documentation scope',
      ],
      commercialNote:
        'Harvest readiness, assortment availability, and dispatch timelines are confirmed upon enquiry.',
    },
    imageKey: 'fresh-vegetables',
    imageAssetPath: null,
    imageAlt: 'Selection of farm-fresh vegetables prepared for wholesale distribution',
    relatedSlugs: ['potatoes', 'tomato', 'moringa-drumstick', 'fresh-onions'],
    seoTitle: 'Fresh Vegetables Export Enquiry | Vegetables | SEEU Global Exim',
    seoDescription:
      'B2B international trade enquiries for Fresh Vegetables with SEEU Global Exim. Custom assortments, packing, and destination terms confirmed upon enquiry.',
  },
  {
    slug: 'dried-vegetables',
    name: 'Dried Vegetables',
    categorySlug: 'vegetables',
    categoryLabel: 'Vegetables',
    botanicalNote: null,
    summary:
      'Dehydrated and dried vegetable enquiries structured for food manufacturers, spice blenders, and wholesale buyers.',
    description:
      'SEEU Global Exim handles B2B enquiries for dried vegetables suited to extended shelf-life distribution and food processing. Cut format—such as flakes, slices, granules, or powder—along with moisture-barrier packaging is confirmed directly against buyer requirements.',
    enquiryGuidance: {
      leadNote: 'Specify the dried vegetable varieties and processing cut needed for your application.',
      specifyInEnquiry: [
        'Required vegetable items and physical form (flakes, slices, granules, or powder)',
        'Target order quantity and recurring supply needs',
        'Preferred bulk or moisture-protected packaging format',
        'Destination port and food-import documentation requirements',
      ],
      commercialNote:
        'Processing cut availability, packaging weights, and lead times are confirmed per quotation.',
    },
    imageKey: 'dried-vegetables',
    imageAssetPath: null,
    imageAlt: 'Dehydrated vegetable flakes and dried produce prepared for ingredient trade',
    relatedSlugs: ['fresh-vegetables', 'dried-fruits', 'garlic', 'ginger'],
    seoTitle: 'Dried Vegetables Export Enquiry | Vegetables | SEEU Global Exim',
    seoDescription:
      'International B2B enquiries for Dried Vegetables at SEEU Global Exim. Form, packaging, and commercial quotation confirmed upon request.',
  },
  {
    slug: 'potatoes',
    name: 'Potatoes',
    categorySlug: 'vegetables',
    categoryLabel: 'Vegetables',
    botanicalNote: 'Botanical Classification: Solanum tuberosum (tuber crop).',
    summary:
      'Fresh potato trade enquiries aligned by tuber size, skin type, packing weight, and destination market norms.',
    description:
      'SEEU Global Exim receives international wholesale enquiries for potatoes intended for fresh retail, food service, or processing use. Cultivar characteristics, size grading, soil-free brushing or washing, and ventilated bag packaging are confirmed with each buyer.',
    enquiryGuidance: {
      leadNote: 'Confirm intended end-use (table or processing) and preferred tuber sizing in your enquiry.',
      specifyInEnquiry: [
        'Intended usage (fresh market or processing) and tuber size preference',
        'Preferred bag material and unit pack weight',
        'Estimated shipment quantity and target dispatch window',
        'Destination port and importing-country clearance requirements',
      ],
      commercialNote:
        'Seasonal crop availability, sizing tolerances, and commercial terms are confirmed upon enquiry.',
    },
    imageKey: 'potatoes',
    imageAssetPath: null,
    imageAlt: 'Harvested whole potatoes sorted for agricultural wholesale export',
    relatedSlugs: ['fresh-onions', 'tomato', 'fresh-vegetables', 'garlic'],
    seoTitle: 'Potatoes Export Enquiry | Vegetables | SEEU Global Exim',
    seoDescription:
      'Submit B2B wholesale enquiries for Potatoes with SEEU Global Exim. Tuber size, packing format, and destination terms confirmed on request.',
  },
  {
    slug: 'moringa-drumstick',
    name: 'Moringa (Drumstick)',
    categorySlug: 'vegetables',
    categoryLabel: 'Vegetables',
    botanicalNote:
      'Botanical Classification: Moringa oleifera — supplied as fresh pods (drumsticks) or dried/powdered forms per buyer enquiry.',
    summary:
      'Trade enquiries for Moringa (Drumstick) coordinated around fresh pod length, tenderness, or dried form requirements.',
    description:
      'SEEU Global Exim facilitates international buyer enquiries for Moringa (Drumstick), a widely traded culinary and nutritional botanical crop. Whether your enquiry concerns fresh tender pods or dried moringa formats, grading, carton packing, and dispatch timing are confirmed per request.',
    enquiryGuidance: {
      leadNote: 'Clarify whether you require fresh moringa pods (drumsticks) or dried/processed forms.',
      specifyInEnquiry: [
        'Requested product form (fresh pods or dried leaves/powder)',
        'Pod length, maturity, or cut-size preferences',
        'Required packaging format and target order quantity',
        'Destination port or airport and import documentation requirements',
      ],
      commercialNote:
        'Availability by form, carton weights, and transit coordination are confirmed upon enquiry.',
    },
    imageKey: 'moringa-drumstick',
    imageAssetPath: null,
    imageAlt: 'Fresh green moringa drumstick pods arranged for agricultural export',
    relatedSlugs: ['fresh-vegetables', 'green-chilli', 'dried-vegetables', 'tomato'],
    seoTitle: 'Moringa (Drumstick) Export Enquiry | Vegetables | SEEU Global Exim',
    seoDescription:
      'B2B export enquiries for Moringa (Drumstick) at SEEU Global Exim. Fresh pod or dried form requirements confirmed directly upon enquiry.',
  },
  {
    slug: 'tomato',
    name: 'Tomato',
    categorySlug: 'vegetables',
    categoryLabel: 'Vegetables',
    botanicalNote: 'Botanical Classification: Solanum lycopersicum (culinary fruit-vegetable).',
    summary:
      'Fresh tomato export enquiries tailored by firmness, color stage, carton packing, and destination transit window.',
    description:
      'SEEU Global Exim coordinates B2B enquiries for tomatoes across wholesale fresh-produce and food-service channels. Firmness, color maturity stage at dispatch, protective carton configuration, and destination handling timelines are aligned directly with buyer requirements.',
    enquiryGuidance: {
      leadNote: 'Share target ripeness stage and arrival window so handling options can be aligned.',
      specifyInEnquiry: [
        'Preferred variety type, size range, and color maturity stage',
        'Protective carton weight and ventilation preferences',
        'Estimated volume and target delivery schedule',
        'Destination port or airport and cold-chain handling instructions',
      ],
      commercialNote:
        'Supply availability, maturity specs, and transit routing are confirmed per quotation.',
    },
    imageKey: 'tomato',
    imageAssetPath: null,
    imageAlt: 'Fresh ripe red tomatoes sorted for commercial produce trade',
    relatedSlugs: ['fresh-vegetables', 'fresh-onions', 'potatoes', 'green-chilli'],
    seoTitle: 'Tomato Export Enquiry | Vegetables | SEEU Global Exim',
    seoDescription:
      'Submit B2B export enquiries for Tomatoes with SEEU Global Exim. Ripeness stage, protective packing, and destination terms confirmed on request.',
  },

  // 04. Spices (10)
  {
    slug: 'black-pepper',
    name: 'Black Pepper',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote: 'Botanical Classification: Piper nigrum (whole peppercorns or ground spice).',
    summary:
      'Black pepper trade enquiries structured for whole or ground forms, bulk packing, and buyer-confirmed grade specifications.',
    description:
      'SEEU Global Exim handles B2B trade enquiries for black pepper across food ingredient, spice-packing, and wholesale distribution buyers. Form (whole peppercorns, cracked, or ground), cleanliness expectations, and export bag weights are confirmed directly per enquiry.',
    enquiryGuidance: {
      leadNote: 'Indicate whole or ground form along with your target bulk or retail packing format.',
      specifyInEnquiry: [
        'Required form (whole berries, cracked, or ground powder)',
        'Buyer grade, density, or cleanliness preferences',
        'Estimated quantity and preferred bag or carton weight',
        'Destination country and applicable import documentation',
      ],
      commercialNote:
        'Specific grade parameters, origin options, and packaging formats are confirmed upon enquiry.',
    },
    imageKey: 'black-pepper',
    imageAssetPath: null,
    imageAlt: 'Whole dried black peppercorns arranged for international spice trade',
    relatedSlugs: ['cardamom', 'cloves', 'cumin', 'turmeric'],
    seoTitle: 'Black Pepper Export Enquiry | Spices | SEEU Global Exim',
    seoDescription:
      'International B2B enquiries for Black Pepper with SEEU Global Exim. Whole or ground specifications and packing confirmed upon enquiry.',
  },
  {
    slug: 'cumin',
    name: 'Cumin',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote: 'Botanical Classification: Cuminum cyminum (aromatic dried seed spice).',
    summary:
      'Cumin seed and powder enquiries tailored for spice importers, seasoning processors, and wholesale food distributors.',
    description:
      'SEEU Global Exim supports international enquiries for cumin in whole-seed or ground form. Purity expectations, sorting requirements, bulk sack configuration, and destination import documentation are aligned directly with buyer specifications before quoting.',
    enquiryGuidance: {
      leadNote: 'Specify whole seed or ground cumin and your preferred cleaning and packing format.',
      specifyInEnquiry: [
        'Requested form (whole cumin seeds or ground cumin powder)',
        'Purity, sorting, and aroma expectations',
        'Estimated order quantity and unit bag weight',
        'Destination port and country-specific import norms',
      ],
      commercialNote:
        'Purity parameters, packaging configuration, and commercial terms are confirmed per quotation.',
    },
    imageKey: 'cumin',
    imageAssetPath: null,
    imageAlt: 'Dried whole cumin seeds presented for wholesale spice sourcing',
    relatedSlugs: ['black-pepper', 'turmeric', 'cardamom', 'dried-chilli'],
    seoTitle: 'Cumin Export Enquiry | Spices | SEEU Global Exim',
    seoDescription:
      'Submit B2B export enquiries for Cumin with SEEU Global Exim. Seed or ground form, purity expectations, and packing confirmed on request.',
  },
  {
    slug: 'turmeric',
    name: 'Turmeric',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote: 'Botanical Classification: Curcuma longa (rhizome spice — fingers, bulbs, or powder).',
    summary:
      'Turmeric trade enquiries covering whole fingers, bulbs, or ground powder aligned to buyer quality and color preferences.',
    description:
      'SEEU Global Exim coordinates B2B trade enquiries for turmeric in whole cured rhizome (fingers or bulbs) or milled powder formats. Preferred form, color intensity expectations, moisture protection, and packaging weights are confirmed with the buyer upon enquiry.',
    enquiryGuidance: {
      leadNote: 'Clarify whether you are sourcing whole turmeric fingers, bulbs, or ground powder.',
      specifyInEnquiry: [
        'Requested form (whole polished/unpolished fingers, bulbs, or powder)',
        'Buyer expectations on color, aroma, or processing',
        'Estimated volume and preferred bulk bag or carton weights',
        'Destination port and food/botanical import documentation needs',
      ],
      commercialNote:
        'Form availability, quality parameters, and commercial quotation are confirmed upon enquiry.',
    },
    imageKey: 'turmeric',
    imageAssetPath: null,
    imageAlt: 'Whole dried turmeric rhizomes and ground turmeric spice',
    relatedSlugs: ['ginger', 'cumin', 'black-pepper', 'red-chilli'],
    seoTitle: 'Turmeric Export Enquiry | Spices | SEEU Global Exim',
    seoDescription:
      'B2B export enquiries for Turmeric (whole fingers, bulbs, or powder) at SEEU Global Exim. Specifications and packing confirmed upon enquiry.',
  },
  {
    slug: 'cardamom',
    name: 'Cardamom',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote: 'Botanical Classification: Elettaria cardamomum (aromatic seed pods).',
    summary:
      'Cardamom export enquiries structured around pod size, color grade, seed form, and moisture-protected packing.',
    description:
      'SEEU Global Exim handles international B2B enquiries for cardamom across culinary, beverage, and confectionery buyers. Pod sizing preferences, whole-pod versus decorticated seed form, and protective carton or vacuum packing are confirmed per buyer request.',
    enquiryGuidance: {
      leadNote: 'Share your preferred pod size or seed form and protective packaging requirements.',
      specifyInEnquiry: [
        'Form required (whole green pods, bold pods, or decorticated seeds)',
        'Preferred pod size and color expectations',
        'Order quantity and moisture-barrier packaging preferences',
        'Destination country and import clearance requirements',
      ],
      commercialNote:
        'Pod sizing availability, packing weights, and pricing are confirmed directly upon enquiry.',
    },
    imageKey: 'cardamom',
    imageAssetPath: null,
    imageAlt: 'Aromatic whole green cardamom pods sorted for spice export',
    relatedSlugs: ['cloves', 'black-pepper', 'cumin', 'turmeric'],
    seoTitle: 'Cardamom Export Enquiry | Spices | SEEU Global Exim',
    seoDescription:
      'Submit B2B export enquiries for Cardamom with SEEU Global Exim. Pod grade, protective packing, and commercial terms confirmed on request.',
  },
  {
    slug: 'dried-chilli',
    name: 'Dried Chilli',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote: 'Botanical Classification: Capsicum annuum / Capsicum frutescens (dehydrated whole or crushed).',
    summary:
      'Dried chilli trade enquiries aligned by whole or stemmed form, pungency preference, color profile, and bale/carton packing.',
    description:
      'SEEU Global Exim supports B2B enquiries for dried chillies across spice packers, sauce manufacturers, and wholesale food buyers. Stemmed or stemless preparation, heat/pungency expectations, whole or crushed format, and export packing are confirmed per enquiry.',
    enquiryGuidance: {
      leadNote: 'Indicate preferred pungency level, whole or crushed format, and stem preference.',
      specifyInEnquiry: [
        'Form required (whole with stem, stemless, crushed flakes, or seeds)',
        'Desired heat/pungency and color expectations',
        'Estimated quantity and compressed bag or carton packing preference',
        'Destination port and importing-market compliance requirements',
      ],
      commercialNote:
        'Cultivar options, packing formats, and commercial quotation are confirmed upon enquiry.',
    },
    imageKey: 'dried-chilli',
    imageAssetPath: null,
    imageAlt: 'Sun-dried whole chillies prepared for wholesale spice trade',
    relatedSlugs: ['red-chilli', 'green-chilli', 'cumin', 'turmeric'],
    seoTitle: 'Dried Chilli Export Enquiry | Spices | SEEU Global Exim',
    seoDescription:
      'B2B international trade enquiries for Dried Chilli with SEEU Global Exim. Heat profile, form, and packing confirmed upon request.',
  },
  {
    slug: 'red-chilli',
    name: 'Red Chilli',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote: 'Botanical Classification: Capsicum annuum (red chilli — whole or powder form).',
    summary:
      'Red chilli export enquiries structured for whole red chillies or red chilli powder matched to buyer heat and color needs.',
    description:
      'SEEU Global Exim coordinates B2B enquiries for red chilli across wholesale spice distributors and food processors. Buyers can enquire for whole red chillies or milled red chilli powder, with heat level, color characteristics, and bag weights confirmed on request.',
    enquiryGuidance: {
      leadNote: 'Specify whole red chilli or chilli powder along with target heat and color preferences.',
      specifyInEnquiry: [
        'Product form (whole red chilli or ground red chilli powder)',
        'Heat intensity and color expectations',
        'Target order volume and unit pack size',
        'Destination port and food-import documentation scope',
      ],
      commercialNote:
        'Specifications, origin options, and packaging formats are confirmed per buyer enquiry.',
    },
    imageKey: 'red-chilli',
    imageAssetPath: null,
    imageAlt: 'Vibrant red chillies sorted for international spice and condiment trade',
    relatedSlugs: ['dried-chilli', 'green-chilli', 'turmeric', 'cumin'],
    seoTitle: 'Red Chilli Export Enquiry | Spices | SEEU Global Exim',
    seoDescription:
      'Submit B2B export enquiries for Red Chilli with SEEU Global Exim. Whole or powder specifications and terms confirmed upon enquiry.',
  },
  {
    slug: 'green-chilli',
    name: 'Green Chilli',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote: 'Botanical Classification: Capsicum annuum (fresh green chilli pepper).',
    summary:
      'Fresh green chilli export enquiries coordinated around pod size, pungency, ventilated cartons, and arrival timelines.',
    description:
      'SEEU Global Exim handles international trade enquiries for fresh green chillies. Pod length, heat profile, ventilated fresh-produce carton packaging, and transit timing are coordinated directly with each buyer according to destination requirements.',
    enquiryGuidance: {
      leadNote: 'Include preferred pod length, heat level, and target arrival schedule in your enquiry.',
      specifyInEnquiry: [
        'Preferred pod size, variety profile, and pungency expectations',
        'Ventilated carton weight and fresh-handling preferences',
        'Estimated quantity and shipment frequency',
        'Destination port or airport and import documentation requirements',
      ],
      commercialNote:
        'Fresh harvest schedules, handling options, and pricing are confirmed upon enquiry.',
    },
    imageKey: 'green-chilli',
    imageAssetPath: null,
    imageAlt: 'Fresh green chillies arranged for agricultural produce export',
    relatedSlugs: ['red-chilli', 'dried-chilli', 'moringa-drumstick', 'tomato'],
    seoTitle: 'Green Chilli Export Enquiry | Spices | SEEU Global Exim',
    seoDescription:
      'B2B fresh produce export enquiries for Green Chilli at SEEU Global Exim. Pod preferences, packing, and transit timing confirmed on request.',
  },
  {
    slug: 'cloves',
    name: 'Cloves',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote: 'Botanical Classification: Syzygium aromaticum (dried aromatic flower buds).',
    summary:
      'Whole and ground clove trade enquiries aligned to bud appearance, aroma expectations, and protective export packing.',
    description:
      'SEEU Global Exim facilitates B2B enquiries for cloves used in spice blending, food manufacturing, and wholesale trade. Bud wholeness, moisture-protected bulk bags or cartons, and destination import paperwork are confirmed per buyer request.',
    enquiryGuidance: {
      leadNote: 'Specify whole buds or ground form and your required unit packing format.',
      specifyInEnquiry: [
        'Form requested (whole dried clove buds or ground cloves)',
        'Cleaning, bud appearance, and moisture preferences',
        'Estimated order quantity and bag or carton weight',
        'Destination country and import documentation requirements',
      ],
      commercialNote:
        'Grade availability, packing format, and commercial terms are confirmed upon enquiry.',
    },
    imageKey: 'cloves',
    imageAssetPath: null,
    imageAlt: 'Whole dried aromatic clove buds prepared for spice export',
    relatedSlugs: ['cardamom', 'black-pepper', 'cumin', 'dried-fruits'],
    seoTitle: 'Cloves Export Enquiry | Spices | SEEU Global Exim',
    seoDescription:
      'Submit B2B export enquiries for Cloves with SEEU Global Exim. Whole or ground specifications and packing confirmed upon request.',
  },
  {
    slug: 'ginger',
    name: 'Ginger',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote: 'Botanical Classification: Zingiber officinale (fresh rhizome or dried/powdered form).',
    summary:
      'Ginger export enquiries covering fresh rhizomes or dried/powdered formats matched to buyer sorting and packing needs.',
    description:
      'SEEU Global Exim handles international enquiries for ginger across fresh produce buyers and dry spice processors. Whether sourcing fresh washed/cured rhizomes or dried ginger slices and powder, exact sizing, packing, and dispatch terms are confirmed upon enquiry.',
    enquiryGuidance: {
      leadNote: 'Clarify whether you require fresh ginger rhizomes or dried/powdered ginger.',
      specifyInEnquiry: [
        'Requested form (fresh rhizomes, dried whole/sliced, or ginger powder)',
        'Rhizome size, cleaning, or drying expectations',
        'Preferred crate, mesh bag, or bulk sack packing weight',
        'Destination port or airport and applicable import requirements',
      ],
      commercialNote:
        'Form availability, handling protocols, and quotation terms are confirmed per enquiry.',
    },
    imageKey: 'ginger',
    imageAssetPath: null,
    imageAlt: 'Fresh whole ginger rhizomes arranged for agricultural trade',
    relatedSlugs: ['garlic', 'turmeric', 'dried-vegetables', 'fresh-vegetables'],
    seoTitle: 'Ginger Export Enquiry | Spices | SEEU Global Exim',
    seoDescription:
      'B2B export enquiries for Fresh and Dried Ginger at SEEU Global Exim. Form, sizing, and destination terms confirmed upon enquiry.',
  },
  {
    slug: 'garlic',
    name: 'Garlic',
    categorySlug: 'spices',
    categoryLabel: 'Spices',
    botanicalNote: 'Botanical Classification: Allium sativum (fresh bulbs or dehydrated flakes/powder).',
    summary:
      'Garlic export enquiries structured for whole cured bulbs or dehydrated garlic flakes, granules, and powder.',
    description:
      'SEEU Global Exim coordinates B2B enquiries for garlic across fresh wholesale markets and food ingredient processors. Bulb diameter, mesh bag or carton packing, or dehydrated garlic cut formats are aligned directly with buyer specifications on request.',
    enquiryGuidance: {
      leadNote: 'State whether you need fresh whole garlic bulbs or dehydrated garlic formats.',
      specifyInEnquiry: [
        'Requested form (whole fresh bulbs, peeled cloves, or dehydrated flakes/powder)',
        'Bulb diameter or dehydrated particle-size preferences',
        'Estimated volume and preferred packing unit weights',
        'Destination country, port, and regulatory clearance notes',
      ],
      commercialNote:
        'Crop availability, sizing, and packaging specifications are confirmed upon enquiry.',
    },
    imageKey: 'garlic',
    imageAssetPath: null,
    imageAlt: 'Whole cured garlic bulbs sorted for wholesale food export',
    relatedSlugs: ['ginger', 'fresh-onions', 'dried-vegetables', 'turmeric'],
    seoTitle: 'Garlic Export Enquiry | Spices | SEEU Global Exim',
    seoDescription:
      'Submit B2B export enquiries for Garlic with SEEU Global Exim. Fresh bulbs or dehydrated formats confirmed upon enquiry.',
  },

  // 05. Coconut (1)
  {
    slug: 'coconut',
    name: 'Coconut',
    categorySlug: 'coconut',
    categoryLabel: 'Coconut',
    botanicalNote: 'Botanical Classification: Cocos nucifera.',
    summary:
      'Coconut trade enquiries structured by maturity stage, husking style, nut weight or count, and export packing.',
    description:
      'SEEU Global Exim handles international buyer enquiries for coconut. Whether buyers require mature semi-husked coconuts, tender coconuts, or other coconut food forms, specifications covering nut count, weight range, and ventilated packing are confirmed per enquiry.',
    enquiryGuidance: {
      leadNote: 'Clarify the coconut form, husking preference, and unit count per bag or carton.',
      specifyInEnquiry: [
        'Requested coconut type (semi-husked mature, dehusked, tender, or food derivative)',
        'Target nut weight range or pieces-per-pack preference',
        'Estimated order quantity and delivery schedule',
        'Destination port and importing-country inspection requirements',
      ],
      commercialNote:
        'Supply availability, sizing parameters, and commercial quotation are confirmed upon enquiry.',
    },
    imageKey: 'coconut',
    imageAssetPath: null,
    imageAlt: 'Whole mature coconuts prepared for international agricultural trade',
    relatedSlugs: ['fresh-fruits', 'fresh-onions', 'cardamom', 'eggs'],
    seoTitle: 'Coconut Export Enquiry | Coconut | SEEU Global Exim',
    seoDescription:
      'International B2B trade enquiries for Coconut with SEEU Global Exim. Type, sizing, packing, and destination terms confirmed on request.',
  },

  // 06. Rice and Pulses (7)
  {
    slug: 'basmati-rice',
    name: 'Basmati Rice',
    categorySlug: 'rice-and-pulses',
    categoryLabel: 'Rice and Pulses',
    botanicalNote: 'Botanical Classification: Oryza sativa (aromatic long-grain cereal rice).',
    summary:
      'Basmati rice export enquiries tailored by milling style, grain length expectations, aging preference, and bag weights.',
    description:
      'SEEU Global Exim receives international B2B enquiries for Basmati rice across wholesale distributors, retail packers, and hospitality suppliers. Milling process (raw, steam, sella/parboiled, or golden sella), grain profile, and bag sizes are confirmed directly per enquiry.',
    enquiryGuidance: {
      leadNote: 'Indicate preferred milling style (raw, steam, or sella) and bag size in your enquiry.',
      specifyInEnquiry: [
        'Preferred Basmati processing type (raw, steam, white sella, or golden sella)',
        'Broken-percentage tolerance and aging expectations',
        'Requested bag material and weight per pack (retail or bulk)',
        'Destination port and importing-country grain documentation requirements',
      ],
      commercialNote:
        'Cultivar options, milling specifications, and commercial terms are confirmed upon enquiry.',
    },
    imageKey: 'basmati-rice',
    imageAssetPath: null,
    imageAlt: 'Long-grain aromatic basmati rice prepared for wholesale grain trade',
    relatedSlugs: ['ponni-rice', 'sona-masoori-rice', 'jeera-samba-rice', 'brown-rice'],
    seoTitle: 'Basmati Rice Export Enquiry | Rice and Pulses | SEEU Global Exim',
    seoDescription:
      'Submit B2B export enquiries for Basmati Rice with SEEU Global Exim. Milling style, grain specs, and packing confirmed upon request.',
  },
  {
    slug: 'ponni-rice',
    name: 'Ponni Rice',
    categorySlug: 'rice-and-pulses',
    categoryLabel: 'Rice and Pulses',
    botanicalNote: 'Botanical Classification: Oryza sativa (medium-grain South Indian cereal rice cultivar).',
    summary:
      'Ponni rice export enquiries aligned by raw or parboiled preparation, sorting standard, and wholesale bag sizing.',
    description:
      'SEEU Global Exim coordinates B2B enquiries for Ponni rice for ethnic grocery importers, wholesale food distributors, and institutional buyers. Raw or boiled (parboiled) processing, sortex cleaning preference, and bag weights are confirmed upon enquiry.',
    enquiryGuidance: {
      leadNote: 'Specify raw or boiled (parboiled) Ponni rice and your required pack sizes.',
      specifyInEnquiry: [
        'Processing preference (raw Ponni or boiled/parboiled Ponni)',
        'Cleaning and broken-grain tolerance expectations',
        'Estimated quantity and preferred consumer or bulk bag weights',
        'Destination country and port-clearance documentation requirements',
      ],
      commercialNote:
        'Milling availability, pack options, and quotation terms are confirmed upon enquiry.',
    },
    imageKey: 'ponni-rice',
    imageAssetPath: null,
    imageAlt: 'Cleaned medium-grain ponni rice arranged for food export enquiry',
    relatedSlugs: ['sona-masoori-rice', 'jeera-samba-rice', 'ir64-rice', 'basmati-rice'],
    seoTitle: 'Ponni Rice Export Enquiry | Rice and Pulses | SEEU Global Exim',
    seoDescription:
      'B2B trade enquiries for Ponni Rice at SEEU Global Exim. Raw or parboiled processing and packing confirmed directly upon enquiry.',
  },
  {
    slug: 'sona-masoori-rice',
    name: 'Sona Masoori Rice',
    categorySlug: 'rice-and-pulses',
    categoryLabel: 'Rice and Pulses',
    botanicalNote: 'Botanical Classification: Oryza sativa (lightweight medium-grain cereal rice cultivar).',
    summary:
      'Sona Masoori rice enquiries structured around raw or steam milling, aging preferences, and wholesale packing formats.',
    description:
      'SEEU Global Exim supports international enquiries for Sona Masoori rice for retail distributors and food-service wholesalers. Preferred milling type (raw, steam, or parboiled), crop aging, and consumer or bulk bag formats are confirmed per buyer request.',
    enquiryGuidance: {
      leadNote: 'Clarify raw or steam processing and desired bag weights for Sona Masoori rice.',
      specifyInEnquiry: [
        'Milling format (raw, steam, or parboiled Sona Masoori)',
        'Crop age and sortex cleaning expectations',
        'Estimated volume and requested pack sizes',
        'Destination port and import documentation requirements',
      ],
      commercialNote:
        'Batch availability, milling details, and commercial terms are confirmed upon enquiry.',
    },
    imageKey: 'sona-masoori-rice',
    imageAssetPath: null,
    imageAlt: 'Medium-grain white sona masoori rice prepared for wholesale export',
    relatedSlugs: ['ponni-rice', 'jeera-samba-rice', 'basmati-rice', 'ir64-rice'],
    seoTitle: 'Sona Masoori Rice Export Enquiry | Rice and Pulses | SEEU Global Exim',
    seoDescription:
      'Submit B2B export enquiries for Sona Masoori Rice with SEEU Global Exim. Milling style, packing, and destination terms confirmed on request.',
  },
  {
    slug: 'jeera-samba-rice',
    name: 'Jeera Samba Rice',
    categorySlug: 'rice-and-pulses',
    categoryLabel: 'Rice and Pulses',
    botanicalNote: 'Botanical Classification: Oryza sativa (aromatic short-grain cereal rice cultivar).',
    summary:
      'Jeera Samba (Seeraga Samba) rice enquiries tailored for specialty food importers, restaurants, and regional grocery buyers.',
    description:
      'SEEU Global Exim handles B2B enquiries for Jeera Samba rice, an aromatic short-grain cultivar prized in traditional culinary preparations. Preferred pack weights, cleaning standards, and order volumes are aligned directly with buyers upon enquiry.',
    enquiryGuidance: {
      leadNote: 'Share your required pack weight and order volume for specialty Jeera Samba rice.',
      specifyInEnquiry: [
        'Quantity required and target consumer or bulk bag weights',
        'Cleaning, aging, and aroma expectations',
        'Private or standard trade packaging preferences',
        'Destination country and importing-market clearance notes',
      ],
      commercialNote:
        'Supply availability, pack sizes, and quotation details are confirmed upon enquiry.',
    },
    imageKey: 'jeera-samba-rice',
    imageAssetPath: null,
    imageAlt: 'Short-grain aromatic jeera samba rice grains for specialty food export',
    relatedSlugs: ['ponni-rice', 'sona-masoori-rice', 'basmati-rice', 'brown-rice'],
    seoTitle: 'Jeera Samba Rice Export Enquiry | Rice and Pulses | SEEU Global Exim',
    seoDescription:
      'B2B trade enquiries for Jeera Samba Rice at SEEU Global Exim. Specialty grain packing and destination terms confirmed upon enquiry.',
  },
  {
    slug: 'ir64-rice',
    name: 'IR64 Rice',
    categorySlug: 'rice-and-pulses',
    categoryLabel: 'Rice and Pulses',
    botanicalNote: 'Botanical Classification: Oryza sativa (non-basmati long-grain cereal rice cultivar).',
    summary:
      'IR64 non-basmati rice enquiries aligned by raw or parboiled processing, broken-percentage tolerance, and bulk bag weights.',
    description:
      'SEEU Global Exim coordinates wholesale B2B enquiries for IR64 rice across institutional food buyers and bulk grain importers. Raw or parboiled processing, buyer-specified broken-grain percentage, and bulk woven bag packing are confirmed directly per enquiry.',
    enquiryGuidance: {
      leadNote: 'Include raw or parboiled preference and acceptable broken-grain percentage in your RFQ.',
      specifyInEnquiry: [
        'Processing type (raw IR64 or parboiled IR64)',
        'Target broken-grain tolerance and sorting preference',
        'Estimated bulk volume and bag weight requirements',
        'Destination port and import documentation requirements',
      ],
      commercialNote:
        'Milling specifications, volume pricing, and shipment timelines are confirmed upon enquiry.',
    },
    imageKey: 'ir64-rice',
    imageAssetPath: null,
    imageAlt: 'Long-grain non-basmati IR64 rice prepared for bulk wholesale trade',
    relatedSlugs: ['ponni-rice', 'sona-masoori-rice', 'basmati-rice', 'chickpeas'],
    seoTitle: 'IR64 Rice Export Enquiry | Rice and Pulses | SEEU Global Exim',
    seoDescription:
      'Submit B2B wholesale enquiries for IR64 Rice with SEEU Global Exim. Raw or parboiled specs and bulk packing confirmed on request.',
  },
  {
    slug: 'brown-rice',
    name: 'Brown Rice',
    categorySlug: 'rice-and-pulses',
    categoryLabel: 'Rice and Pulses',
    botanicalNote: 'Botanical Classification: Oryza sativa (unpolished whole-grain cereal rice with bran layer intact).',
    summary:
      'Whole-grain brown rice enquiries structured around grain type, moisture-protected packing, and shelf-life handling.',
    description:
      'SEEU Global Exim supports international enquiries for whole-grain brown rice across health-food distributors and retail packers. Preferred grain length or cultivar base, moisture-barrier packing, and shipment timelines are confirmed upon enquiry.',
    enquiryGuidance: {
      leadNote: 'Specify your preferred grain profile (long or medium grain) and protective bag format.',
      specifyInEnquiry: [
        'Preferred grain style (long-grain, basmati brown, or medium-grain brown)',
        'Packaging preference (vacuum-sealed or multi-layer moisture-barrier bags)',
        'Estimated quantity and target shelf-life expectations',
        'Destination port and food-import clearance requirements',
      ],
      commercialNote:
        'Cultivar availability, protective packing, and dispatch lead times are confirmed upon enquiry.',
    },
    imageKey: 'brown-rice',
    imageAssetPath: null,
    imageAlt: 'Unpolished whole-grain brown rice grains prepared for international trade',
    relatedSlugs: ['basmati-rice', 'sona-masoori-rice', 'ponni-rice', 'chickpeas'],
    seoTitle: 'Brown Rice Export Enquiry | Rice and Pulses | SEEU Global Exim',
    seoDescription:
      'B2B export enquiries for whole-grain Brown Rice with SEEU Global Exim. Grain profile, packing, and destination terms confirmed upon request.',
  },
  {
    slug: 'chickpeas',
    name: 'Chickpeas',
    categorySlug: 'rice-and-pulses',
    categoryLabel: 'Rice and Pulses',
    botanicalNote:
      'Botanical Classification: Legume / Pulse (Cicer arietinum, family Fabaceae) — grouped under Rice and Pulses for trade navigation; botanically a dry pulse, not a cereal rice grain.',
    summary:
      'Chickpeas (a dry legume/pulse, not rice) enquiries structured by type (Kabuli or Desi), caliber sizing, and bulk packing.',
    description:
      'Chickpeas are an edible legume/pulse (Cicer arietinum), distinct from cereal rice grains and grouped within our Rice and Pulses category for wholesale buyer convenience. SEEU Global Exim handles B2B enquiries for whole dried or split chickpeas, confirming type, seed caliber, and bulk bag packing directly per order.',
    enquiryGuidance: {
      leadNote: 'Specify Kabuli or Desi chickpeas along with preferred caliber or split form.',
      specifyInEnquiry: [
        'Pulse type (Kabuli white chickpeas, Desi chickpeas, or split chana dal)',
        'Seed size/caliber preference and cleaning expectations',
        'Estimated order quantity and bulk or retail bag weights',
        'Destination country, port, and pulse-import documentation needs',
      ],
      commercialNote:
        'Chickpeas are classified and documented strictly as a legume/pulse. Specs and pricing are confirmed upon enquiry.',
    },
    imageKey: 'chickpeas',
    imageAssetPath: null,
    imageAlt: 'Whole dried chickpeas legume pulse seeds sorted for wholesale trade',
    relatedSlugs: ['basmati-rice', 'ir64-rice', 'brown-rice', 'cumin'],
    seoTitle: 'Chickpeas (Legume / Pulse) Export Enquiry | Rice and Pulses | SEEU Global Exim',
    seoDescription:
      'Submit B2B export enquiries for Chickpeas (legume/pulse, Cicer arietinum) with SEEU Global Exim. Type, caliber, and packing confirmed on request.',
  },

  // 07. Other Products (1)
  {
    slug: 'eggs',
    name: 'Eggs',
    categorySlug: 'other-products',
    categoryLabel: 'Other Products',
    botanicalNote:
      'Product Classification: Poultry table eggs (non-botanical animal-origin food commodity subject to destination veterinary & cold-chain import rules).',
    summary:
      'Table egg export enquiries coordinated around shell color, weight grade, protective tray/carton packing, and cold-chain handling.',
    description:
      'SEEU Global Exim accepts international trade enquiries for table eggs. Because poultry egg exports are governed by strict shelf-life, temperature control, and destination veterinary import clearances, weight grading, tray/carton configuration, and feasibility are evaluated per enquiry.',
    enquiryGuidance: {
      leadNote: 'Share target egg weight grade, shell color preference, and destination import requirements.',
      specifyInEnquiry: [
        'Shell color preference (white or brown) and egg weight grade',
        'Tray and master-carton configuration preferences',
        'Estimated shipment quantity and required cold-chain temperature window',
        'Destination country veterinary and import permit requirements',
      ],
      commercialNote:
        'Supply feasibility, cold-chain routing, and destination regulatory clearance are confirmed upon enquiry.',
    },
    imageKey: 'eggs',
    imageAssetPath: null,
    imageAlt: 'Clean graded table eggs arranged in protective trays for wholesale food trade',
    relatedSlugs: ['fresh-fruits', 'fresh-vegetables', 'coconut', 'fresh-onions'],
    seoTitle: 'Eggs Export Enquiry | Other Products | SEEU Global Exim',
    seoDescription:
      'B2B trade enquiries for Eggs with SEEU Global Exim. Weight grading, tray packing, cold-chain handling, and destination clearance confirmed on request.',
  },
];

export const productCategories: ReadonlyArray<ProductCategory> = [
  {
    slug: 'fruits',
    index: '01',
    title: 'Fruits',
    summary: 'Fresh Fruits and Dried Fruits aligned to buyer variety, form, and packaging requirements.',
    productCount: products.filter((p) => p.categorySlug === 'fruits').length,
    imageKey: 'fruits',
    imageAlt: 'Fresh and dried fruits category for agricultural export enquiries',
  },
  {
    slug: 'onions',
    index: '02',
    title: 'Onions',
    summary: 'Fresh Onions coordinated by bulb sizing, curing preference, and ventilated export packing.',
    productCount: products.filter((p) => p.categorySlug === 'onions').length,
    imageKey: 'onions',
    imageAlt: 'Fresh cured onions category for international produce enquiries',
  },
  {
    slug: 'vegetables',
    index: '03',
    title: 'Vegetables',
    summary: 'Fresh Vegetables, Dried Vegetables, Potatoes, Moringa (Drumstick), and Tomato.',
    productCount: products.filter((p) => p.categorySlug === 'vegetables').length,
    imageKey: 'vegetables',
    imageAlt: 'Fresh and dried vegetables export category',
  },
  {
    slug: 'spices',
    index: '04',
    title: 'Spices',
    summary:
      'Black Pepper, Cumin, Turmeric, Cardamom, Dried Chilli, Red Chilli, Green Chilli, Cloves, Ginger, and Garlic.',
    productCount: products.filter((p) => p.categorySlug === 'spices').length,
    imageKey: 'spices',
    imageAlt: 'Whole and aromatic agricultural spices export category',
  },
  {
    slug: 'coconut',
    index: '05',
    title: 'Coconut',
    summary: 'Coconut trade enquiries structured by form, husking preference, and unit count.',
    productCount: products.filter((p) => p.categorySlug === 'coconut').length,
    imageKey: 'coconut',
    imageAlt: 'Whole coconuts agricultural export category',
  },
  {
    slug: 'rice-and-pulses',
    index: '06',
    title: 'Rice and Pulses',
    summary:
      'Basmati, Ponni, Sona Masoori, Jeera Samba, IR64, and Brown Rice alongside Chickpeas (legume/pulse).',
    productCount: products.filter((p) => p.categorySlug === 'rice-and-pulses').length,
    imageKey: 'rice-and-pulses',
    imageAlt: 'Cereal rice varieties and chickpea pulses export category',
  },
  {
    slug: 'other-products',
    index: '07',
    title: 'Other Products',
    summary: 'Table Eggs coordinated against cold-chain handling and destination import norms.',
    productCount: products.filter((p) => p.categorySlug === 'other-products').length,
    imageKey: 'other-products',
    imageAlt: 'Eggs food export category',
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
