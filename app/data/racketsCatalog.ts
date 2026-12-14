// 由本機 public/rackets 自動掃描生成；量化分數與參考價為初稿，請依實拍標示調整
export interface StringPairing {
  stringName: string;
  tensionLbs: string;
  style: string;
}

export interface CatalogRacket {
  id: string;
  brand: 'Yonex' | 'VICTOR' | 'Li-Ning' | 'Fleet' | 'Mizuno' | 'JNICE' | 'MMOA';
  series: string;
  name: string;
  generation: string;
  image: string;
  stiffnessScore: number;
  headHeavyScore: number;
  entryDifficulty: number;
  priceMin: number;
  priceMax: number;
  priceRange: string;
  stringPairings: StringPairing[];
}

export const RACKETS_CATALOG: CatalogRacket[] = [
  {
    "id": "fleet-aeroblade-800",
    "brand": "Fleet",
    "series": "Aeroblade",
    "name": "Fleet Aeroblade 800",
    "generation": "現行款",
    "image": "/rackets/fleet-aeroblade-800.jpg",
    "stiffnessScore": 6,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 2600,
    "priceMax": 3300,
    "priceRange": "NT$ 2,600–3,300",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "fleet-professional-3000",
    "brand": "Fleet",
    "series": "Professional",
    "name": "Fleet Professional 3000",
    "generation": "經典款",
    "image": "/rackets/fleet-professional-3000.jpg",
    "stiffnessScore": 5,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 2300,
    "priceMax": 2900,
    "priceRange": "NT$ 2,300–2,900",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "fleet-professional-3000-vi",
    "brand": "Fleet",
    "series": "Professional",
    "name": "Fleet Professional 3000 VI",
    "generation": "VI 六代",
    "image": "/rackets/fleet-professional-3000-vi.jpg",
    "stiffnessScore": 5,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 2500,
    "priceMax": 3100,
    "priceRange": "NT$ 2,500–3,100",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "fleet-professional-6000-iv",
    "brand": "Fleet",
    "series": "Professional",
    "name": "Fleet Professional 6000 IV",
    "generation": "IV 四代",
    "image": "/rackets/fleet-professional-6000-iv.jpg",
    "stiffnessScore": 6,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 2800,
    "priceMax": 3500,
    "priceRange": "NT$ 2,800–3,500",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "fleet-professional-rise",
    "brand": "Fleet",
    "series": "Professional",
    "name": "Fleet Professional Rise",
    "generation": "現行款",
    "image": "/rackets/fleet-professional-rise.jpg",
    "stiffnessScore": 5,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 2400,
    "priceMax": 3000,
    "priceRange": "NT$ 2,400–3,000",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "fleet-professional-ultra",
    "brand": "Fleet",
    "series": "Professional",
    "name": "Fleet Professional Ultra",
    "generation": "現行款",
    "image": "/rackets/fleet-professional-ultra.jpg",
    "stiffnessScore": 6,
    "headHeavyScore": 5,
    "entryDifficulty": 3,
    "priceMin": 2800,
    "priceMax": 3500,
    "priceRange": "NT$ 2,800–3,500",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "fleet-triattack-x90e",
    "brand": "Fleet",
    "series": "Triattack",
    "name": "Fleet Triattack X90E",
    "generation": "現行款",
    "image": "/rackets/fleet-triattack-x90e.jpg",
    "stiffnessScore": 7,
    "headHeavyScore": 7,
    "entryDifficulty": 3,
    "priceMin": 3200,
    "priceMax": 3900,
    "priceRange": "NT$ 3,200–3,900",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "fleet-woven-1000-7-evo",
    "brand": "Fleet",
    "series": "Woven 1000",
    "name": "Fleet Woven 1000 7 EVO",
    "generation": "7 EVO 改款",
    "image": "/rackets/fleet-woven-1000-7-evo.jpeg",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 3600,
    "priceMax": 4400,
    "priceRange": "NT$ 3,600–4,400",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "fleet-woven-1000-8",
    "brand": "Fleet",
    "series": "Woven 1000",
    "name": "Fleet Woven 1000 8",
    "generation": "八代",
    "image": "/rackets/fleet-woven-1000-8.jpg",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 3800,
    "priceMax": 4600,
    "priceRange": "NT$ 3,800–4,600",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "fleet-woven-1000-evo",
    "brand": "Fleet",
    "series": "Woven 1000",
    "name": "Fleet Woven 1000 EVO",
    "generation": "EVO 版",
    "image": "/rackets/fleet-woven-1000-evo.jpg",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 3500,
    "priceMax": 4300,
    "priceRange": "NT$ 3,500–4,300",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "fleet-woven-1000-vii",
    "brand": "Fleet",
    "series": "Woven 1000",
    "name": "Fleet Woven 1000 VII",
    "generation": "VII 七代",
    "image": "/rackets/fleet-woven-1000-vii.jpg",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 3500,
    "priceMax": 4300,
    "priceRange": "NT$ 3,500–4,300",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "jnice-air-katana",
    "brand": "JNICE",
    "series": "Air Katana",
    "name": "JNICE 白羽刃 Air Katana",
    "generation": "輕量系列",
    "image": "/rackets/jnice-air-katana.webp",
    "stiffnessScore": 5,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 2200,
    "priceMax": 3100,
    "priceRange": "NT$ 2,200–3,100",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "jnice-air-muramasa-pro",
    "brand": "JNICE",
    "series": "Air Muramasa",
    "name": "JNICE 黑羽刃 PRO Air Muramasa Pro",
    "generation": "二代黑化版",
    "image": "/rackets/jnice-air-muramasa-pro.jpeg",
    "stiffnessScore": 7,
    "headHeavyScore": 7,
    "entryDifficulty": 3,
    "priceMin": 3600,
    "priceMax": 3900,
    "priceRange": "NT$ 3,600–3,900",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "jnice-black-panther-2",
    "brand": "JNICE",
    "series": "Black Panther",
    "name": "JNICE Black Panther 2 黑豹二代",
    "generation": "二代",
    "image": "/rackets/jnice-black-panther-2.jpeg",
    "stiffnessScore": 7,
    "headHeavyScore": 7,
    "entryDifficulty": 3,
    "priceMin": 3000,
    "priceMax": 3800,
    "priceRange": "NT$ 3,000–3,800",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "jnice-glare-blade-game",
    "brand": "JNICE",
    "series": "Glare Blade",
    "name": "JNICE Glare Blade Game",
    "generation": "Game 進階版",
    "image": "/rackets/jnice-glare-blade-game.jpeg",
    "stiffnessScore": 5,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 2000,
    "priceMax": 2700,
    "priceRange": "NT$ 2,000–2,700",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "jnice-sniper-90",
    "brand": "JNICE",
    "series": "SNIPER",
    "name": "JNICE 神魔 SNIPER 90",
    "generation": "NANOPEBBLE+ 版",
    "image": "/rackets/jnice-sniper-90.jpg",
    "stiffnessScore": 7,
    "headHeavyScore": 7,
    "entryDifficulty": 3,
    "priceMin": 3400,
    "priceMax": 4200,
    "priceRange": "NT$ 3,400–4,200",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "jnice-ultra-aero-tour",
    "brand": "JNICE",
    "series": "Ultra Aero",
    "name": "JNICE Ultra Aero Tour",
    "generation": "Tour 版",
    "image": "/rackets/jnice-ultra-aero-tour.jpeg",
    "stiffnessScore": 6,
    "headHeavyScore": 5,
    "entryDifficulty": 3,
    "priceMin": 2800,
    "priceMax": 3500,
    "priceRange": "NT$ 2,800–3,500",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "jnice-white-blade",
    "brand": "JNICE",
    "series": "AIR KATANA 白羽刃",
    "name": "JNICE 白羽刃 AIR KATANA GAME",
    "generation": "GAME 版 (5U/6U)",
    "image": "/rackets/jnice-white-blade.png",
    "stiffnessScore": 5,
    "headHeavyScore": 4,
    "entryDifficulty": 2,
    "priceMin": 2060,
    "priceMax": 2600,
    "priceRange": "NT$ 2,060–2,600",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "jnice-wind-2000",
    "brand": "JNICE",
    "series": "Wind Speed",
    "name": "JNICE 追風 2000 (Wind Speed)",
    "generation": "入門經典款",
    "image": "/rackets/jnice-wind-2000.jpg",
    "stiffnessScore": 3,
    "headHeavyScore": 4,
    "entryDifficulty": 1,
    "priceMin": 1200,
    "priceMax": 1600,
    "priceRange": "NT$ 1,200–1,600",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "20–22",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "20–22",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "li-ning-axforce-80",
    "brand": "Li-Ning",
    "series": "Axforce",
    "name": "Li-Ning 雷霆 Axforce 80",
    "generation": "經典進攻",
    "image": "/rackets/li-ning-axforce-80.avif",
    "stiffnessScore": 7,
    "headHeavyScore": 8,
    "entryDifficulty": 3,
    "priceMin": 4200,
    "priceMax": 5000,
    "priceRange": "NT$ 4,200–5,000",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "li-ning-axforce-90-new",
    "brand": "Li-Ning",
    "series": "Axforce",
    "name": "Li-Ning 雷霆 Axforce 90 New",
    "generation": "New 改款",
    "image": "/rackets/li-ning-axforce-90-new.avif",
    "stiffnessScore": 8,
    "headHeavyScore": 8,
    "entryDifficulty": 4,
    "priceMin": 4800,
    "priceMax": 5600,
    "priceRange": "NT$ 4,800–5,600",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "li-ning-bladex-800",
    "brand": "Li-Ning",
    "series": "BladeX",
    "name": "Li-Ning 鋒影 BladeX 800",
    "generation": "現行款",
    "image": "/rackets/li-ning-bladex-800.avif",
    "stiffnessScore": 7,
    "headHeavyScore": 5,
    "entryDifficulty": 3,
    "priceMin": 4000,
    "priceMax": 4800,
    "priceRange": "NT$ 4,000–4,800",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "li-ning-bladex-800-power",
    "brand": "Li-Ning",
    "series": "BladeX",
    "name": "Li-Ning 鋒影 BladeX 800 Power",
    "generation": "Power 版",
    "image": "/rackets/li-ning-bladex-800-power.jpeg",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 4200,
    "priceMax": 5000,
    "priceRange": "NT$ 4,200–5,000",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "li-ning-bladex-800-speed",
    "brand": "Li-Ning",
    "series": "BladeX",
    "name": "Li-Ning 鋒影 BladeX 800 Speed",
    "generation": "Speed 版",
    "image": "/rackets/li-ning-bladex-800-speed.avif",
    "stiffnessScore": 6,
    "headHeavyScore": 4,
    "entryDifficulty": 3,
    "priceMin": 4200,
    "priceMax": 5000,
    "priceRange": "NT$ 4,200–5,000",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "li-ning-bladex-900",
    "brand": "Li-Ning",
    "series": "BladeX",
    "name": "Li-Ning 鋒影 BladeX 900",
    "generation": "旗艦速度",
    "image": "/rackets/li-ning-bladex-900.avif",
    "stiffnessScore": 7,
    "headHeavyScore": 5,
    "entryDifficulty": 3,
    "priceMin": 4600,
    "priceMax": 5400,
    "priceRange": "NT$ 4,600–5,400",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "li-ning-halbertec-7000-new",
    "brand": "Li-Ning",
    "series": "Halbertec",
    "name": "Li-Ning 戰戟 Halbertec 7000 New",
    "generation": "New 改款",
    "image": "/rackets/li-ning-halbertec-7000-new.avif",
    "stiffnessScore": 6,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 3800,
    "priceMax": 4500,
    "priceRange": "NT$ 3,800–4,500",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "li-ning-halbertec-9000",
    "brand": "Li-Ning",
    "series": "Halbertec",
    "name": "Li-Ning 戰戟 Halbertec 9000",
    "generation": "旗艦控球",
    "image": "/rackets/li-ning-halbertec-9000.avif",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 4600,
    "priceMax": 5400,
    "priceRange": "NT$ 4,600–5,400",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "li-ning-halbertec-9000-power",
    "brand": "Li-Ning",
    "series": "Halbertec",
    "name": "Li-Ning 戰戟 Halbertec 9000 Power",
    "generation": "Power 版",
    "image": "/rackets/li-ning-halbertec-9000-power.avif",
    "stiffnessScore": 8,
    "headHeavyScore": 7,
    "entryDifficulty": 4,
    "priceMin": 4800,
    "priceMax": 5600,
    "priceRange": "NT$ 4,800–5,600",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "mizuno-acroforce-100",
    "brand": "Mizuno",
    "series": "Acroforce",
    "name": "Mizuno Acroforce 100",
    "generation": "旗艦進攻",
    "image": "/rackets/mizuno-acroforce-100.avif",
    "stiffnessScore": 8,
    "headHeavyScore": 8,
    "entryDifficulty": 4,
    "priceMin": 4600,
    "priceMax": 5400,
    "priceRange": "NT$ 4,600–5,400",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "mizuno-acroforce-200",
    "brand": "Mizuno",
    "series": "Acroforce",
    "name": "Mizuno Acroforce 200",
    "generation": "進階款",
    "image": "/rackets/mizuno-acroforce-200.jpeg",
    "stiffnessScore": 7,
    "headHeavyScore": 7,
    "entryDifficulty": 3,
    "priceMin": 3600,
    "priceMax": 4400,
    "priceRange": "NT$ 3,600–4,400",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "mizuno-acroforce-300",
    "brand": "Mizuno",
    "series": "Acroforce",
    "name": "Mizuno Acroforce 300",
    "generation": "中進階",
    "image": "/rackets/mizuno-acroforce-300.avif",
    "stiffnessScore": 6,
    "headHeavyScore": 6,
    "entryDifficulty": 2,
    "priceMin": 2800,
    "priceMax": 3500,
    "priceRange": "NT$ 2,800–3,500",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "mizuno-acroforce-600",
    "brand": "Mizuno",
    "series": "Acroforce",
    "name": "Mizuno Acroforce 600",
    "generation": "好上手款",
    "image": "/rackets/mizuno-acroforce-600.avif",
    "stiffnessScore": 4,
    "headHeavyScore": 5,
    "entryDifficulty": 1,
    "priceMin": 1800,
    "priceMax": 2400,
    "priceRange": "NT$ 1,800–2,400",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "20–22",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "20–22",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "mizuno-acrospeed-0",
    "brand": "Mizuno",
    "series": "Acrospeed",
    "name": "Mizuno Acrospeed 0",
    "generation": "旗艦速度",
    "image": "/rackets/mizuno-acrospeed-0.avif",
    "stiffnessScore": 7,
    "headHeavyScore": 5,
    "entryDifficulty": 3,
    "priceMin": 4600,
    "priceMax": 5400,
    "priceRange": "NT$ 4,600–5,400",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "mizuno-acrospeed-1-drive",
    "brand": "Mizuno",
    "series": "Acrospeed",
    "name": "Mizuno Acrospeed 1 Drive",
    "generation": "Drive 版",
    "image": "/rackets/mizuno-acrospeed-1-drive.avif",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 4200,
    "priceMax": 5000,
    "priceRange": "NT$ 4,200–5,000",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "mizuno-acrospeed-3",
    "brand": "Mizuno",
    "series": "Acrospeed",
    "name": "Mizuno Acrospeed 3",
    "generation": "進階速度",
    "image": "/rackets/mizuno-acrospeed-3.avif",
    "stiffnessScore": 6,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 3200,
    "priceMax": 3900,
    "priceRange": "NT$ 3,200–3,900",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "mizuno-acrospeed-6",
    "brand": "Mizuno",
    "series": "Acrospeed",
    "name": "Mizuno Acrospeed 6",
    "generation": "入門速度",
    "image": "/rackets/mizuno-acrospeed-6.avif",
    "stiffnessScore": 4,
    "headHeavyScore": 4,
    "entryDifficulty": 1,
    "priceMin": 2000,
    "priceMax": 2600,
    "priceRange": "NT$ 2,000–2,600",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "20–22",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "20–22",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "mizuno-altius-01-feel",
    "brand": "Mizuno",
    "series": "Altius",
    "name": "Mizuno Altius 01 Feel",
    "generation": "旗艦控球",
    "image": "/rackets/mizuno-altius-01-feel.avif",
    "stiffnessScore": 6,
    "headHeavyScore": 5,
    "entryDifficulty": 3,
    "priceMin": 4500,
    "priceMax": 5300,
    "priceRange": "NT$ 4,500–5,300",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "mizuno-altius-02-control",
    "brand": "Mizuno",
    "series": "Altius",
    "name": "Mizuno Altius 02 Control",
    "generation": "控球系列",
    "image": "/rackets/mizuno-altius-02-control.avif",
    "stiffnessScore": 5,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 3400,
    "priceMax": 4200,
    "priceRange": "NT$ 3,400–4,200",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "mizuno-fortius-11-power",
    "brand": "Mizuno",
    "series": "Fortius",
    "name": "Mizuno Fortius 11 Power",
    "generation": "現行旗艦",
    "image": "/rackets/mizuno-fortius-11-power.png",
    "stiffnessScore": 8,
    "headHeavyScore": 8,
    "entryDifficulty": 4,
    "priceMin": 4800,
    "priceMax": 5600,
    "priceRange": "NT$ 4,800–5,600",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "mizuno-fortius-11-power-alt",
    "brand": "Mizuno",
    "series": "Fortius",
    "name": "Mizuno Fortius 11 Power（側拍圖）",
    "generation": "現行旗艦",
    "image": "/rackets/mizuno-fortius-11-power-alt.avif",
    "stiffnessScore": 8,
    "headHeavyScore": 8,
    "entryDifficulty": 4,
    "priceMin": 4800,
    "priceMax": 5600,
    "priceRange": "NT$ 4,800–5,600",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "mmoa-nano-power-100",
    "brand": "MMOA",
    "series": "Nano Power",
    "name": "MMOA Nano Power 100",
    "generation": "經典款",
    "image": "/rackets/mmoa-nano-power-100.webp",
    "stiffnessScore": 5,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 2000,
    "priceMax": 2500,
    "priceRange": "NT$ 2,000–2,500",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "technoblade-660",
    "brand": "Fleet",
    "series": "Technoblade",
    "name": "Technoblade 660",
    "generation": "待核對品牌",
    "image": "/rackets/technoblade-660.webp",
    "stiffnessScore": 5,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 2200,
    "priceMax": 2900,
    "priceRange": "NT$ 2,200–2,900",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "victor-ars-100x-ultra",
    "brand": "VICTOR",
    "series": "Auraspeed",
    "name": "VICTOR 神速 ARS-100X Ultra",
    "generation": "Ultra 版",
    "image": "/rackets/victor-ars-100x-ultra.webp",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 4600,
    "priceMax": 5400,
    "priceRange": "NT$ 4,600–5,400",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "victor-ars-3200",
    "brand": "VICTOR",
    "series": "Auraspeed",
    "name": "VICTOR 神速 ARS-3200",
    "generation": "入門速度",
    "image": "/rackets/victor-ars-3200.webp",
    "stiffnessScore": 4,
    "headHeavyScore": 4,
    "entryDifficulty": 1,
    "priceMin": 1400,
    "priceMax": 1900,
    "priceRange": "NT$ 1,400–1,900",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "20–22",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "20–22",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "victor-auraspeed-g-frame",
    "brand": "VICTOR",
    "series": "Auraspeed",
    "name": "VICTOR 神速 Auraspeed G-Frame",
    "generation": "G-Frame 版",
    "image": "/rackets/victor-auraspeed-g-frame.webp",
    "stiffnessScore": 6,
    "headHeavyScore": 5,
    "entryDifficulty": 3,
    "priceMin": 3800,
    "priceMax": 4600,
    "priceRange": "NT$ 3,800–4,600",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "victor-dx-10",
    "brand": "VICTOR",
    "series": "DriveX",
    "name": "VICTOR DriveX 10",
    "generation": "全面控球",
    "image": "/rackets/victor-dx-10.webp",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 4200,
    "priceMax": 4900,
    "priceRange": "NT$ 4,200–4,900",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "victor-dx-12",
    "brand": "VICTOR",
    "series": "DriveX",
    "name": "VICTOR DriveX 12",
    "generation": "現行全面",
    "image": "/rackets/victor-dx-12.webp",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 4400,
    "priceMax": 5200,
    "priceRange": "NT$ 4,400–5,200",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "victor-dx-12-zsw",
    "brand": "VICTOR",
    "series": "DriveX",
    "name": "VICTOR DriveX 12 ZSW 鄭思維限定版",
    "generation": "選手限定",
    "image": "/rackets/victor-dx-12-zsw.webp",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 4800,
    "priceMax": 5600,
    "priceRange": "NT$ 4,800–5,600",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "victor-js-t1",
    "brand": "VICTOR",
    "series": "Jetspeed",
    "name": "VICTOR 極速 JS-T1",
    "generation": "經典速度",
    "image": "/rackets/victor-js-t1.avif",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 3800,
    "priceMax": 4500,
    "priceRange": "NT$ 3,800–4,500",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "victor-tk-fc",
    "brand": "VICTOR",
    "series": "Thruster",
    "name": "VICTOR 突擊 TK-FC 隼",
    "generation": "經典進攻",
    "image": "/rackets/victor-tk-fc.jpg",
    "stiffnessScore": 7,
    "headHeavyScore": 8,
    "entryDifficulty": 3,
    "priceMin": 4000,
    "priceMax": 4800,
    "priceRange": "NT$ 4,000–4,800",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "victor-tk-pros",
    "brand": "VICTOR",
    "series": "Thruster",
    "name": "VICTOR 突擊 TK-PROS",
    "generation": "進攻系列",
    "image": "/rackets/victor-tk-pros.webp",
    "stiffnessScore": 7,
    "headHeavyScore": 7,
    "entryDifficulty": 3,
    "priceMin": 3800,
    "priceMax": 4600,
    "priceRange": "NT$ 3,800–4,600",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "victor-tk-tty-ultima",
    "brand": "VICTOR",
    "series": "Thruster",
    "name": "VICTOR 突擊 TK-TTY Ultima 戴資穎版",
    "generation": "選手版",
    "image": "/rackets/victor-tk-tty-ultima.jpeg",
    "stiffnessScore": 6,
    "headHeavyScore": 7,
    "entryDifficulty": 3,
    "priceMin": 4600,
    "priceMax": 5400,
    "priceRange": "NT$ 4,600–5,400",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "yonex-arcsaber-11-pro",
    "brand": "Yonex",
    "series": "Arcsaber",
    "name": "Yonex Arcsaber 11 Pro",
    "generation": "現行旗艦",
    "image": "/rackets/yonex-arcsaber-11-pro.jpeg",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 4800,
    "priceMax": 5600,
    "priceRange": "NT$ 4,800–5,600",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "yonex-arcsaber-7-pro",
    "brand": "Yonex",
    "series": "Arcsaber",
    "name": "Yonex Arcsaber 7 Pro",
    "generation": "現行款",
    "image": "/rackets/yonex-arcsaber-7-pro.jpeg",
    "stiffnessScore": 5,
    "headHeavyScore": 5,
    "entryDifficulty": 2,
    "priceMin": 4300,
    "priceMax": 5000,
    "priceRange": "NT$ 4,300–5,000",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "yonex-astrox-100-tour",
    "brand": "Yonex",
    "series": "Astrox",
    "name": "Yonex Astrox 100 Tour",
    "generation": "Tour 版",
    "image": "/rackets/yonex-astrox-100-tour.jpg",
    "stiffnessScore": 8,
    "headHeavyScore": 8,
    "entryDifficulty": 4,
    "priceMin": 3500,
    "priceMax": 4200,
    "priceRange": "NT$ 3,500–4,200",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "yonex-astrox-100zz",
    "brand": "Yonex",
    "series": "Astrox",
    "name": "Yonex Astrox 100ZZ",
    "generation": "旗艦重攻",
    "image": "/rackets/yonex-astrox-100zz.jpeg",
    "stiffnessScore": 9,
    "headHeavyScore": 8,
    "entryDifficulty": 5,
    "priceMin": 5200,
    "priceMax": 6000,
    "priceRange": "NT$ 5,200–6,000",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "yonex-astrox-77-pro",
    "brand": "Yonex",
    "series": "Astrox",
    "name": "Yonex Astrox 77 Pro",
    "generation": "現行款",
    "image": "/rackets/yonex-astrox-77-pro.jpg",
    "stiffnessScore": 6,
    "headHeavyScore": 7,
    "entryDifficulty": 2,
    "priceMin": 4500,
    "priceMax": 5200,
    "priceRange": "NT$ 4,500–5,200",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "23–25",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "23–25",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "yonex-astrox-88d-game",
    "brand": "Yonex",
    "series": "Astrox",
    "name": "Yonex Astrox 88D Game",
    "generation": "Game 版",
    "image": "/rackets/yonex-astrox-88d-game.jpg",
    "stiffnessScore": 5,
    "headHeavyScore": 7,
    "entryDifficulty": 2,
    "priceMin": 2300,
    "priceMax": 2900,
    "priceRange": "NT$ 2,300–2,900",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "23–25",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "23–25",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "yonex-astrox-88d-pro",
    "brand": "Yonex",
    "series": "Astrox",
    "name": "Yonex Astrox 88D Pro",
    "generation": "Pro 版",
    "image": "/rackets/yonex-astrox-88d-pro.jpeg",
    "stiffnessScore": 8,
    "headHeavyScore": 8,
    "entryDifficulty": 4,
    "priceMin": 4800,
    "priceMax": 5600,
    "priceRange": "NT$ 4,800–5,600",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "yonex-astrox-88d-pro-ii",
    "brand": "Yonex",
    "series": "ASTROX 天斧",
    "name": "Yonex Astrox 88D Pro II",
    "generation": "2021 二代 (AX88D-P 駱駝金)",
    "image": "/rackets/yonex-astrox-88d-pro-ii.webp",
    "stiffnessScore": 8,
    "headHeavyScore": 9,
    "entryDifficulty": 4,
    "priceMin": 4800,
    "priceMax": 5400,
    "priceRange": "NT$ 4,800–5,400",
    "stringPairings": [
      {
        "stringName": "EXBOLT 63",
        "tensionLbs": "4U 25–27 lbs / 3U 26–28 lbs",
        "style": "高彈進攻"
      }
    ]
  },
  {
    "id": "yonex-astrox-88s-pro",
    "brand": "Yonex",
    "series": "Astrox",
    "name": "Yonex Astrox 88S Pro",
    "generation": "Pro 版",
    "image": "/rackets/yonex-astrox-88s-pro.jpg",
    "stiffnessScore": 7,
    "headHeavyScore": 7,
    "entryDifficulty": 3,
    "priceMin": 4800,
    "priceMax": 5600,
    "priceRange": "NT$ 4,800–5,600",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "yonex-astrox-88s-tour",
    "brand": "Yonex",
    "series": "Astrox",
    "name": "Yonex Astrox 88S Tour",
    "generation": "Tour 版",
    "image": "/rackets/yonex-astrox-88s-tour.jpeg",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 3400,
    "priceMax": 4100,
    "priceRange": "NT$ 3,400–4,100",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "yonex-astrox-88s-tour-alt",
    "brand": "Yonex",
    "series": "Astrox",
    "name": "Yonex Astrox 88S Tour（備用圖）",
    "generation": "Tour 版",
    "image": "/rackets/yonex-astrox-88s-tour-alt.jpg",
    "stiffnessScore": 7,
    "headHeavyScore": 6,
    "entryDifficulty": 3,
    "priceMin": 3400,
    "priceMax": 4100,
    "priceRange": "NT$ 3,400–4,100",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "yonex-astrox-99-pro-1",
    "brand": "Yonex",
    "series": "Astrox",
    "name": "Yonex Astrox 99 Pro（配色一）",
    "generation": "Pro 版",
    "image": "/rackets/yonex-astrox-99-pro-1.jpg",
    "stiffnessScore": 8,
    "headHeavyScore": 9,
    "entryDifficulty": 4,
    "priceMin": 4800,
    "priceMax": 5600,
    "priceRange": "NT$ 4,800–5,600",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "yonex-astrox-99-pro-2",
    "brand": "Yonex",
    "series": "Astrox",
    "name": "Yonex Astrox 99 Pro（配色二）",
    "generation": "Pro 版",
    "image": "/rackets/yonex-astrox-99-pro-2.jpg",
    "stiffnessScore": 8,
    "headHeavyScore": 9,
    "entryDifficulty": 4,
    "priceMin": 4800,
    "priceMax": 5600,
    "priceRange": "NT$ 4,800–5,600",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "yonex-astrox-99-tour",
    "brand": "Yonex",
    "series": "Astrox",
    "name": "Yonex Astrox 99 Tour",
    "generation": "Tour 版",
    "image": "/rackets/yonex-astrox-99-tour.jpeg",
    "stiffnessScore": 7,
    "headHeavyScore": 8,
    "entryDifficulty": 3,
    "priceMin": 3400,
    "priceMax": 4100,
    "priceRange": "NT$ 3,400–4,100",
    "stringPairings": [
      {
        "stringName": "Yonex BG-80 (0.68mm)",
        "tensionLbs": "25–27",
        "style": "硬彈進攻抓球"
      },
      {
        "stringName": "Kizuna Z63X",
        "tensionLbs": "25–27",
        "style": "快彈出球速度"
      }
    ]
  },
  {
    "id": "yonex-nanoflare-1000z",
    "brand": "Yonex",
    "series": "Nanoflare",
    "name": "Yonex Nanoflare 1000Z",
    "generation": "旗艦極速",
    "image": "/rackets/yonex-nanoflare-1000z.png",
    "stiffnessScore": 9,
    "headHeavyScore": 5,
    "entryDifficulty": 5,
    "priceMin": 5200,
    "priceMax": 6000,
    "priceRange": "NT$ 5,200–6,000",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "yonex-nanoflare-700-pro",
    "brand": "Yonex",
    "series": "Nanoflare",
    "name": "Yonex Nanoflare 700 Pro",
    "generation": "Pro 版",
    "image": "/rackets/yonex-nanoflare-700-pro.jpg",
    "stiffnessScore": 5,
    "headHeavyScore": 4,
    "entryDifficulty": 2,
    "priceMin": 4500,
    "priceMax": 5200,
    "priceRange": "NT$ 4,500–5,200",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "yonex-nanoflare-700-tour",
    "brand": "Yonex",
    "series": "Nanoflare",
    "name": "Yonex Nanoflare 700 Tour",
    "generation": "Tour 版",
    "image": "/rackets/yonex-nanoflare-700-tour.jpg",
    "stiffnessScore": 5,
    "headHeavyScore": 4,
    "entryDifficulty": 2,
    "priceMin": 3300,
    "priceMax": 4000,
    "priceRange": "NT$ 3,300–4,000",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "yonex-nanoflare-800-pro",
    "brand": "Yonex",
    "series": "Nanoflare",
    "name": "Yonex Nanoflare 800 Pro",
    "generation": "Pro 版",
    "image": "/rackets/yonex-nanoflare-800-pro.jpg",
    "stiffnessScore": 8,
    "headHeavyScore": 4,
    "entryDifficulty": 4,
    "priceMin": 4800,
    "priceMax": 5600,
    "priceRange": "NT$ 4,800–5,600",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "yonex-nanoflare-800-tour",
    "brand": "Yonex",
    "series": "Nanoflare",
    "name": "Yonex Nanoflare 800 Tour",
    "generation": "Tour 版",
    "image": "/rackets/yonex-nanoflare-800-tour.jpeg",
    "stiffnessScore": 7,
    "headHeavyScore": 4,
    "entryDifficulty": 3,
    "priceMin": 3400,
    "priceMax": 4100,
    "priceRange": "NT$ 3,400–4,100",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "25–27",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "25–27",
        "style": "清脆擊球回饋"
      }
    ]
  },
  {
    "id": "yonex-nanoflare-nextage",
    "brand": "Yonex",
    "series": "Nanoflare",
    "name": "Yonex Nanoflare Nextage",
    "generation": "中進階速度",
    "image": "/rackets/yonex-nanoflare-nextage.jpg",
    "stiffnessScore": 5,
    "headHeavyScore": 4,
    "entryDifficulty": 2,
    "priceMin": 2800,
    "priceMax": 3500,
    "priceRange": "NT$ 2,800–3,500",
    "stringPairings": [
      {
        "stringName": "Yonex Exbolt 63 (0.63mm)",
        "tensionLbs": "23–25",
        "style": "高彈省力連貫"
      },
      {
        "stringName": "Gosen G-Tone 5",
        "tensionLbs": "23–25",
        "style": "清脆擊球回饋"
      }
    ]
  }
];
