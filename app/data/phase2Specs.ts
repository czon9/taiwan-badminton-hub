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

export interface StringColorSwatch {
  name: string;
  hex: string;
}

export interface StringGearEntry {
  id: string;
  brand: 'Yonex' | 'VICTOR' | 'Li-Ning' | 'Kizuna' | 'Mizuno';
  name: string;
  gaugeMm: string;
  category: '高彈' | '耐打' | '控球' | '進攻';
  repulsionScore: number;
  durabilityScore: number;
  priceRange: string;
  colors: StringColorSwatch[];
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
    "id": "yy-xb63",
    "brand": "Yonex",
    "name": "EXBOLT 63",
    "gaugeMm": "0.63 mm",
    "category": "高彈",
    "repulsionScore": 10,
    "durabilityScore": 6,
    "priceRange": "NT$ 380–450（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "亮黃",
        "hex": "#FDE047"
      },
      {
        "name": "黑色",
        "hex": "#18181B"
      },
      {
        "name": "紅色",
        "hex": "#DC2626"
      }
    ]
  },
  {
    "id": "yy-bg80",
    "brand": "Yonex",
    "name": "BG80",
    "gaugeMm": "0.68 mm",
    "category": "控球",
    "repulsionScore": 8,
    "durabilityScore": 7,
    "priceRange": "NT$ 350–420（含穿）",
    "colors": [
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "螢光粉",
        "hex": "#EC4899"
      }
    ]
  },
  {
    "id": "vc-vbs66n",
    "brand": "VICTOR",
    "name": "VBS-66 Nano",
    "gaugeMm": "0.66 mm",
    "category": "高彈",
    "repulsionScore": 9,
    "durabilityScore": 7,
    "priceRange": "NT$ 350–420（含穿）",
    "colors": [
      {
        "name": "象牙白",
        "hex": "#F8FAFC"
      },
      {
        "name": "螢光黃",
        "hex": "#EAB308"
      },
      {
        "name": "藍色",
        "hex": "#2563EB"
      }
    ]
  },
  {
    "id": "ln-no1",
    "brand": "Li-Ning",
    "name": "No.1",
    "gaugeMm": "0.65 mm",
    "category": "高彈",
    "repulsionScore": 9,
    "durabilityScore": 7,
    "priceRange": "NT$ 340–400（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "粉紅",
        "hex": "#F472B6"
      },
      {
        "name": "水藍",
        "hex": "#38BDF8"
      }
    ]
  },
  {
    "id": "yy-bg65ti",
    "brand": "Yonex",
    "name": "Yonex BG65 Ti",
    "gaugeMm": "0.70 mm",
    "category": "耐打",
    "repulsionScore": 7,
    "durabilityScore": 9,
    "priceRange": "NT$ 320–380（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "粉紅",
        "hex": "#F472B6"
      }
    ]
  },
  {
    "id": "yy-bg80p",
    "brand": "Yonex",
    "name": "Yonex BG80 Power",
    "gaugeMm": "0.68 mm",
    "category": "進攻",
    "repulsionScore": 9,
    "durabilityScore": 7,
    "priceRange": "NT$ 360–430（含穿）",
    "colors": [
      {
        "name": "亮橘",
        "hex": "#F97316"
      },
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "螢光粉",
        "hex": "#EC4899"
      }
    ]
  },
  {
    "id": "yy-xb68",
    "brand": "Yonex",
    "name": "Yonex EXBOLT 68",
    "gaugeMm": "0.68 mm",
    "category": "耐打",
    "repulsionScore": 8,
    "durabilityScore": 10,
    "priceRange": "NT$ 380–450（含穿）",
    "colors": [
      {
        "name": "土耳其藍",
        "hex": "#14B8A6"
      },
      {
        "name": "紅色",
        "hex": "#DC2626"
      },
      {
        "name": "綠色",
        "hex": "#16A34A"
      },
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      }
    ]
  },
  {
    "id": "vc-vbs68",
    "brand": "VICTOR",
    "name": "VICTOR VBS-68",
    "gaugeMm": "0.68 mm",
    "category": "控球",
    "repulsionScore": 8,
    "durabilityScore": 8,
    "priceRange": "NT$ 340–400（含穿）",
    "colors": [
      {
        "name": "象牙白",
        "hex": "#F8FAFC"
      },
      {
        "name": "螢光黃",
        "hex": "#EAB308"
      },
      {
        "name": "櫻花粉",
        "hex": "#F9A8D4"
      },
      {
        "name": "淺藍",
        "hex": "#7DD3FC"
      },
      {
        "name": "翠綠",
        "hex": "#10B981"
      },
      {
        "name": "薰衣草紫",
        "hex": "#C4B5FD"
      }
    ]
  },
  {
    "id": "vc-vbs68p",
    "brand": "VICTOR",
    "name": "VICTOR VBS-68P",
    "gaugeMm": "0.68 mm",
    "category": "進攻",
    "repulsionScore": 9,
    "durabilityScore": 8,
    "priceRange": "NT$ 350–420（含穿）",
    "colors": [
      {
        "name": "象牙白",
        "hex": "#F8FAFC"
      },
      {
        "name": "雅黑",
        "hex": "#1E293B"
      },
      {
        "name": "螢光黃",
        "hex": "#EAB308"
      },
      {
        "name": "寶石藍",
        "hex": "#2563EB"
      },
      {
        "name": "熱力橙",
        "hex": "#F97316"
      },
      {
        "name": "活力粉",
        "hex": "#F43F5E"
      }
    ]
  },
  {
    "id": "kz-z66",
    "brand": "Kizuna",
    "name": "Kizuna Z66 Lusty",
    "gaugeMm": "0.66 mm",
    "category": "進攻",
    "repulsionScore": 9,
    "durabilityScore": 8,
    "priceRange": "NT$ 380–440（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "紅色",
        "hex": "#DC2626"
      },
      {
        "name": "藍色",
        "hex": "#2563EB"
      },
      {
        "name": "黑色",
        "hex": "#18181B"
      }
    ]
  },
  {
    "id": "kz-z63x",
    "brand": "Kizuna",
    "name": "Kizuna Z63X",
    "gaugeMm": "0.63 mm",
    "category": "高彈",
    "repulsionScore": 10,
    "durabilityScore": 6,
    "priceRange": "NT$ 380–440（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "紅色",
        "hex": "#DC2626"
      },
      {
        "name": "粉紅",
        "hex": "#F472B6"
      },
      {
        "name": "水藍",
        "hex": "#38BDF8"
      }
    ]
  },
  {
    "id": "kz-z61",
    "brand": "Kizuna",
    "name": "Kizuna Z61 Spiral",
    "gaugeMm": "0.61 mm",
    "category": "高彈",
    "repulsionScore": 10,
    "durabilityScore": 5,
    "priceRange": "NT$ 390–450（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "紅色",
        "hex": "#DC2626"
      },
      {
        "name": "藍色",
        "hex": "#2563EB"
      }
    ]
  },
  {
    "id": "kz-z65x",
    "brand": "Kizuna",
    "name": "Kizuna Z65X",
    "gaugeMm": "0.65 mm",
    "category": "高彈",
    "repulsionScore": 9,
    "durabilityScore": 7,
    "priceRange": "NT$ 340–400（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "橘色",
        "hex": "#F97316"
      },
      {
        "name": "藍色",
        "hex": "#2563EB"
      }
    ]
  },
  {
    "id": "kz-z65",
    "brand": "Kizuna",
    "name": "Kizuna Z65",
    "gaugeMm": "0.65 mm",
    "category": "控球",
    "repulsionScore": 8,
    "durabilityScore": 8,
    "priceRange": "NT$ 330–390（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "紅色",
        "hex": "#DC2626"
      },
      {
        "name": "黑色",
        "hex": "#18181B"
      }
    ]
  },
  {
    "id": "kz-z58",
    "brand": "Kizuna",
    "name": "Kizuna Z58",
    "gaugeMm": "0.58 mm",
    "category": "高彈",
    "repulsionScore": 10,
    "durabilityScore": 4,
    "priceRange": "NT$ 340–400（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "粉紅",
        "hex": "#F472B6"
      }
    ]
  },
  {
    "id": "kz-z69",
    "brand": "Kizuna",
    "name": "Kizuna Z69",
    "gaugeMm": "0.69 mm",
    "category": "耐打",
    "repulsionScore": 7,
    "durabilityScore": 9,
    "priceRange": "NT$ 320–380（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "藍色",
        "hex": "#2563EB"
      },
      {
        "name": "黑色",
        "hex": "#18181B"
      }
    ]
  },
  {
    "id": "kz-z69t",
    "brand": "Kizuna",
    "name": "Kizuna Z69T Titanium",
    "gaugeMm": "0.69 mm",
    "category": "耐打",
    "repulsionScore": 8,
    "durabilityScore": 10,
    "priceRange": "NT$ 350–410（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "紅色",
        "hex": "#DC2626"
      },
      {
        "name": "黑色",
        "hex": "#18181B"
      }
    ]
  },
  {
    "id": "ln-n63",
    "brand": "Li-Ning",
    "name": "Li-Ning N63",
    "gaugeMm": "0.63 mm",
    "category": "高彈",
    "repulsionScore": 9,
    "durabilityScore": 6,
    "priceRange": "NT$ 340–400（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "紅色",
        "hex": "#DC2626"
      }
    ]
  },
  {
    "id": "ln-n65",
    "brand": "Li-Ning",
    "name": "Li-Ning N65",
    "gaugeMm": "0.65 mm",
    "category": "高彈",
    "repulsionScore": 9,
    "durabilityScore": 7,
    "priceRange": "NT$ 340–400（含穿）",
    "colors": [
      {
        "name": "象牙白",
        "hex": "#F8FAFC"
      },
      {
        "name": "螢光黃",
        "hex": "#EAB308"
      },
      {
        "name": "雅黑",
        "hex": "#1E293B"
      },
      {
        "name": "珊瑚藍",
        "hex": "#38BDF8"
      },
      {
        "name": "活力粉",
        "hex": "#F43F5E"
      },
      {
        "name": "螢光綠",
        "hex": "#4ADE80"
      },
      {
        "name": "鑽石紫",
        "hex": "#A855F7"
      },
      {
        "name": "青果綠",
        "hex": "#84CC16"
      }
    ]
  },
  {
    "id": "ln-n61",
    "brand": "Li-Ning",
    "name": "Li-Ning N61",
    "gaugeMm": "0.61 mm",
    "category": "高彈",
    "repulsionScore": 10,
    "durabilityScore": 5,
    "priceRange": "NT$ 350–420（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "粉紅",
        "hex": "#F472B6"
      },
      {
        "name": "淺藍",
        "hex": "#7DD3FC"
      }
    ]
  },
  {
    "id": "ln-no5",
    "brand": "Li-Ning",
    "name": "Li-Ning 5號線 (No.5)",
    "gaugeMm": "0.69 mm",
    "category": "耐打",
    "repulsionScore": 8,
    "durabilityScore": 9,
    "priceRange": "NT$ 300–360（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "紅色",
        "hex": "#DC2626"
      },
      {
        "name": "藍色",
        "hex": "#2563EB"
      }
    ]
  },
  {
    "id": "ln-no7",
    "brand": "Li-Ning",
    "name": "Li-Ning 7號線 (No.7)",
    "gaugeMm": "0.70 mm",
    "category": "耐打",
    "repulsionScore": 7,
    "durabilityScore": 10,
    "priceRange": "NT$ 290–350（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "藍色",
        "hex": "#2563EB"
      },
      {
        "name": "黑色",
        "hex": "#18181B"
      }
    ]
  },
  {
    "id": "mz-msmooth-65r",
    "brand": "Mizuno",
    "name": "Mizuno M-SMOOTH 65R",
    "gaugeMm": "0.65 mm",
    "category": "高彈",
    "repulsionScore": 9,
    "durabilityScore": 7,
    "priceRange": "NT$ 320–380（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "藍色",
        "hex": "#2563EB"
      },
      {
        "name": "橘色",
        "hex": "#F97316"
      }
    ]
  },
  {
    "id": "mz-msmooth-65h",
    "brand": "Mizuno",
    "name": "Mizuno M-SMOOTH 65H",
    "gaugeMm": "0.65 mm",
    "category": "進攻",
    "repulsionScore": 9,
    "durabilityScore": 7,
    "priceRange": "NT$ 320–380（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "紅色",
        "hex": "#DC2626"
      },
      {
        "name": "黑色",
        "hex": "#18181B"
      }
    ]
  },
  {
    "id": "mz-msmooth-66h",
    "brand": "Mizuno",
    "name": "Mizuno M-SMOOTH 66H",
    "gaugeMm": "0.66 mm",
    "category": "進攻",
    "repulsionScore": 8,
    "durabilityScore": 8,
    "priceRange": "NT$ 320–380（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "藍色",
        "hex": "#2563EB"
      },
      {
        "name": "黑色",
        "hex": "#18181B"
      }
    ]
  },
  {
    "id": "mz-msmooth-67s",
    "brand": "Mizuno",
    "name": "Mizuno M-SMOOTH 67S",
    "gaugeMm": "0.67 mm",
    "category": "控球",
    "repulsionScore": 8,
    "durabilityScore": 8,
    "priceRange": "NT$ 320–380（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "淺藍",
        "hex": "#7DD3FC"
      }
    ]
  },
  {
    "id": "mz-msmooth-68s",
    "brand": "Mizuno",
    "name": "Mizuno M-SMOOTH 68S",
    "gaugeMm": "0.68 mm",
    "category": "耐打",
    "repulsionScore": 7,
    "durabilityScore": 9,
    "priceRange": "NT$ 320–380（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "藍色",
        "hex": "#2563EB"
      }
    ]
  },
  {
    "id": "mz-msmooth-64s",
    "brand": "Mizuno",
    "name": "Mizuno M-SMOOTH 64S",
    "gaugeMm": "0.64 mm",
    "category": "高彈",
    "repulsionScore": 9,
    "durabilityScore": 6,
    "priceRange": "NT$ 320–380（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "黃色",
        "hex": "#FACC15"
      },
      {
        "name": "粉紅",
        "hex": "#F472B6"
      }
    ]
  },
  {
    "id": "mz-mz66",
    "brand": "Mizuno",
    "name": "Mizuno MZ66 Power Max",
    "gaugeMm": "0.66 mm",
    "category": "高彈",
    "repulsionScore": 9,
    "durabilityScore": 8,
    "priceRange": "NT$ 320–380（含穿）",
    "colors": [
      {
        "name": "純白",
        "hex": "#FFFFFF"
      },
      {
        "name": "珍珠藍",
        "hex": "#38BDF8"
      },
      {
        "name": "螢光綠",
        "hex": "#4ADE80"
      },
      {
        "name": "橘色",
        "hex": "#F97316"
      },
      {
        "name": "黑色",
        "hex": "#18181B"
      }
    ]
  }
];

export const PHASE2_NAV_ITEMS = [
  { key: 'home', label: '首頁' },
  { key: 'finder', label: '智慧選拍' },
  { key: 'database', label: '裝備資料庫' },
  { key: 'compare', label: '球拍比較' },
  { key: 'guides', label: '知識與情報' },
] as const;

export type Phase2NavKey = (typeof PHASE2_NAV_ITEMS)[number]['key'];
