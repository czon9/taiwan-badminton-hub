export interface WeightTierSpec {
  tier: '3U' | '4U';
  avgWeight: string;
  grip: string;
  recommendedTension: string;
  balanceLabel: string;
  bareFramePriceMin: number;
  bareFramePriceMax: number;
}

export interface Phase2Meta {
  generationLabel: string;
  itemCode?: string;
  releaseYear: number;
  tiers: WeightTierSpec[];
}

export interface StringGearEntry {
  id: string;
  brand: 'Yonex' | 'VICTOR' | 'Li-Ning';
  name: string;
  gaugeMm: string;
  category: '高彈' | '耐打' | '控球';
  repulsionScore: number;
  durabilityScore: number;
  priceRange: string;
}

export const PHASE2_RACKET_OVERRIDES: Record<string, Phase2Meta> = {
  'yonex-astrox-88d-pro-ii': {
    generationLabel: '2021 二代',
    itemCode: 'AX88D-P',
    releaseYear: 2021,
    tiers: [
      {
        tier: '4U',
        avgWeight: '約 83g',
        grip: 'G5',
        recommendedTension: '20–28 lbs',
        balanceLabel: '頭重（後場連貫）',
        bareFramePriceMin: 4800,
        bareFramePriceMax: 5300,
      },
      {
        tier: '3U',
        avgWeight: '約 88g',
        grip: 'G5',
        recommendedTension: '21–29 lbs',
        balanceLabel: '極頭重（重壓單發）',
        bareFramePriceMin: 4900,
        bareFramePriceMax: 5400,
      },
    ],
  },
  'yy-ax88dp': {
    generationLabel: '2024 三代',
    itemCode: '3AX88D-P',
    releaseYear: 2024,
    tiers: [
      {
        tier: '4U',
        avgWeight: '約 83g',
        grip: 'G5 / G6',
        recommendedTension: '20–28 lbs',
        balanceLabel: '頭重（2G-Namd 蓄力）',
        bareFramePriceMin: 5000,
        bareFramePriceMax: 5400,
      },
      {
        tier: '3U',
        avgWeight: '約 88g',
        grip: 'G4 / G5 / G6',
        recommendedTension: '21–29 lbs',
        balanceLabel: '極頭重（後場終結）',
        bareFramePriceMin: 5100,
        bareFramePriceMax: 5500,
      },
    ],
  },
};

export const STRING_GEAR_DB: StringGearEntry[] = [
  {
    id: 'yy-xb63',
    brand: 'Yonex',
    name: 'EXBOLT 63',
    gaugeMm: '0.63 mm',
    category: '高彈',
    repulsionScore: 10,
    durabilityScore: 6,
    priceRange: 'NT$ 380–450（含穿）',
  },
  {
    id: 'yy-bg80',
    brand: 'Yonex',
    name: 'BG80',
    gaugeMm: '0.68 mm',
    category: '控球',
    repulsionScore: 8,
    durabilityScore: 7,
    priceRange: 'NT$ 350–420（含穿）',
  },
  {
    id: 'yy-bg65ti',
    brand: 'Yonex',
    name: 'BG65 Ti',
    gaugeMm: '0.70 mm',
    category: '耐打',
    repulsionScore: 7,
    durabilityScore: 9,
    priceRange: 'NT$ 320–380（含穿）',
  },
  {
    id: 'vc-vbs66n',
    brand: 'VICTOR',
    name: 'VBS-66 Nano',
    gaugeMm: '0.66 mm',
    category: '高彈',
    repulsionScore: 9,
    durabilityScore: 7,
    priceRange: 'NT$ 350–420（含穿）',
  },
  {
    id: 'ln-no1',
    brand: 'Li-Ning',
    name: 'No.1',
    gaugeMm: '0.65 mm',
    category: '高彈',
    repulsionScore: 9,
    durabilityScore: 7,
    priceRange: 'NT$ 340–400（含穿）',
  },
];

export const PHASE2_NAV_ITEMS = [
  { key: 'home', label: '首頁' },
  { key: 'finder', label: '智慧選拍' },
  { key: 'database', label: '裝備資料庫' },
  { key: 'compare', label: '球拍比較' },
  { key: 'guides', label: '知識與情報' },
] as const;

export type Phase2NavKey = (typeof PHASE2_NAV_ITEMS)[number]['key'];
