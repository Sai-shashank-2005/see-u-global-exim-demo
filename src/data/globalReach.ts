export interface TradeCorridor {
  readonly id: string;
  readonly region: string;
  readonly ports: ReadonlyArray<string>;
  readonly modes: string;
  readonly incoterms: string;
  readonly notes: string;
  readonly coords: {
    readonly x: number;
    readonly y: number;
  };
}

export const tradeCorridors: ReadonlyArray<TradeCorridor> = [
  {
    id: 'middle-east',
    region: 'Middle East & GCC',
    ports: ['Jebel Ali (UAE)', 'Jeddah & Dammam (KSA)', 'Hamad (Qatar)', 'Shuwaikh (Kuwait)'],
    modes: 'Short-sea Ocean FCL/LCL & Air Freight',
    incoterms: 'CIF / CFR / FOB',
    notes: 'Rapid sea transit corridors suited for food ingredients, industrial spares, and textiles.',
    coords: { x: 57, y: 45 },
  },
  {
    id: 'europe',
    region: 'Europe & United Kingdom',
    ports: ['Rotterdam (NL)', 'Hamburg (DE)', 'Antwerp (BE)', 'Felixstowe (UK)'],
    modes: 'Deep-sea Ocean FCL & Express Air Cargo',
    incoterms: 'FOB / CIF / CFR',
    notes: 'Structured documentation and palletization standards aligned with EU port clearance.',
    coords: { x: 48, y: 26 },
  },
  {
    id: 'apac',
    region: 'Southeast Asia & APAC',
    ports: ['Singapore (SG)', 'Port Klang (MY)', 'Laem Chabang (TH)', 'Tokyo / Osaka (JP)'],
    modes: 'Containerized Ocean Freight & Consolidated LCL',
    incoterms: 'FOB / CIF / CFR',
    notes: 'Frequent feeder & mainline container schedules across ASEAN and East Asian hubs.',
    coords: { x: 78, y: 52 },
  },
  {
    id: 'north-america',
    region: 'North America',
    ports: ['Newark / NY (US)', 'Savannah (US)', 'Los Angeles (US)', 'Vancouver (CA)'],
    modes: 'Trans-oceanic 40ft HC & Air Cargo',
    incoterms: 'FOB / CIF',
    notes: 'ISPM-15 timber compliance and container weight verification for North American gateways.',
    coords: { x: 22, y: 34 },
  },
  {
    id: 'africa',
    region: 'East & West Africa',
    ports: ['Mombasa (KE)', 'Dar es Salaam (TZ)', 'Durban (ZA)', 'Tema / Lagos (West Africa)'],
    modes: '20ft / 40ft Dry Container Corridors',
    incoterms: 'CIF / CFR / FOB',
    notes: 'Pre-export verification readiness (PVOC/SONCAP support where applicable) and ruggedized export packing.',
    coords: { x: 54, y: 63 },
  },
];

export const originHub = {
  label: 'Origin Export Hubs',
  coords: { x: 66, y: 49 },
};
