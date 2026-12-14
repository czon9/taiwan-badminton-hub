'use client';

import Phase2Workbench from './components/Phase2Workbench';
import { RACKETS_CATALOG, type CatalogRacket } from './data/racketsCatalog';
import { useState } from 'react';

// --- paimian-swatch-helper-start ---
const PAIMIAN_HEX_TO_NAME: Record<string, string> = {
  "#FFFFFF": "純白",
  "#FFFDF7": "奶白",
  "#F8FAFC": "象牙白",
  "#F1F5F9": "珍珠白",
  "#FDE047": "亮黃",
  "#FEF08A": "檸檬黃",
  "#F59E0B": "金黃",
  "#FACC15": "黃色",
  "#EAB308": "螢光黃",
  "#D9F99D": "萊姆黃",
  "#FB923C": "亮橘",
  "#EA580C": "橘紅",
  "#F97316": "活力橘",
  "#DC2626": "火焰紅",
  "#B91C1C": "寶石紅",
  "#991B1B": "深紅",
  "#EF4444": "亮紅",
  "#EC4899": "螢光粉",
  "#F9A8D4": "櫻花粉",
  "#F43F5E": "活力粉",
  "#FB7185": "玫瑰粉",
  "#DB2777": "桃紅",
  "#F472B6": "粉紅",
  "#2563EB": "寶石藍",
  "#38BDF8": "天空藍",
  "#BAE6FD": "冰藍",
  "#7DD3FC": "淺藍",
  "#14B8A6": "土耳其藍",
  "#06B6D4": "湖水藍",
  "#0EA5E9": "亮藍",
  "#1D4ED8": "深藍",
  "#1E3A8A": "藏青",
  "#10B981": "翠綠",
  "#6EE7B7": "薄荷綠",
  "#4ADE80": "螢光綠",
  "#84CC16": "青果綠",
  "#A3E635": "萊姆綠",
  "#22C55E": "亮綠",
  "#166534": "墨綠",
  "#16A34A": "綠色",
  "#A855F7": "鑽石紫",
  "#C4B5FD": "薰衣草紫",
  "#6B21A8": "深紫",
  "#9333EA": "紫色",
  "#18181B": "石墨黑",
  "#1E293B": "雅黑",
  "#000000": "純黑",
  "#475569": "深灰",
  "#64748B": "鐵灰",
  "#94A3B8": "銀灰",
  "#D97706": "香檳金"
};

const PAIMIAN_NAME_TO_HEX: Record<string, string> = {
  "純白": "#FFFFFF",
  "白色": "#FFFFFF",
  "奶白": "#FFFDF7",
  "象牙白": "#F8FAFC",
  "珍珠白": "#F1F5F9",
  "亮白": "#FFFFFF",
  "亮黃": "#FDE047",
  "檸檬黃": "#FEF08A",
  "淡黃": "#FEF08A",
  "金黃": "#F59E0B",
  "黃色": "#FACC15",
  "螢光黃": "#EAB308",
  "萊姆黃": "#D9F99D",
  "亮橘": "#FB923C",
  "橘紅": "#EA580C",
  "熱力橙": "#EA580C",
  "活力橘": "#F97316",
  "橘色": "#F97316",
  "橙色": "#F97316",
  "火焰紅": "#DC2626",
  "寶石紅": "#B91C1C",
  "深紅": "#991B1B",
  "亮紅": "#EF4444",
  "紅色": "#DC2626",
  "螢光粉": "#EC4899",
  "櫻花粉": "#F9A8D4",
  "活力粉": "#F43F5E",
  "玫瑰粉": "#FB7185",
  "桃紅": "#DB2777",
  "粉紅": "#F472B6",
  "粉色": "#F472B6",
  "寶石藍": "#2563EB",
  "天空藍": "#38BDF8",
  "水藍": "#38BDF8",
  "珍珠藍": "#38BDF8",
  "珊瑚藍": "#38BDF8",
  "冰藍": "#BAE6FD",
  "淺藍": "#7DD3FC",
  "土耳其藍": "#14B8A6",
  "湖水藍": "#06B6D4",
  "青藍": "#06B6D4",
  "亮藍": "#0EA5E9",
  "深藍": "#1D4ED8",
  "藏青": "#1E3A8A",
  "寶藍": "#1D4ED8",
  "藍色": "#2563EB",
  "翠綠": "#10B981",
  "薄荷綠": "#6EE7B7",
  "螢光綠": "#4ADE80",
  "青果綠": "#84CC16",
  "萊姆綠": "#A3E635",
  "亮綠": "#22C55E",
  "墨綠": "#166534",
  "綠色": "#16A34A",
  "鑽石紫": "#A855F7",
  "薰衣草紫": "#C4B5FD",
  "深紫": "#6B21A8",
  "亮紫": "#A855F7",
  "紫色": "#9333EA",
  "石墨黑": "#18181B",
  "雅黑": "#1E293B",
  "純黑": "#000000",
  "黑色": "#18181B",
  "深灰": "#475569",
  "鐵灰": "#64748B",
  "金屬灰": "#64748B",
  "銀灰": "#94A3B8",
  "灰色": "#64748B",
  "香檳金": "#D97706",
  "琥珀金": "#D97706",
  "金色": "#D97706"
};

function normalizePaimianHex(raw: string): string | null {
  const trimmed = raw.trim().toUpperCase();
  if (/^#[0-9A-F]{6}$/.test(trimmed)) return trimmed;
  if (/^#[0-9A-F]{3}$/.test(trimmed)) {
    return (
      '#' +
      trimmed[1] +
      trimmed[1] +
      trimmed[2] +
      trimmed[2] +
      trimmed[3] +
      trimmed[3]
    );
  }
  if (/^RGB\(/i.test(trimmed)) return raw.trim();
  return null;
}

function guessPaimianHex(label: string): string {
  if (PAIMIAN_NAME_TO_HEX[label]) return PAIMIAN_NAME_TO_HEX[label];
  for (const [k, v] of Object.entries(PAIMIAN_NAME_TO_HEX)) {
    if (label.includes(k) || k.includes(label)) return v;
  }
  if (label.includes('白')) return '#FFFFFF';
  if (label.includes('黃')) return '#FACC15';
  if (label.includes('橙') || label.includes('橘')) return '#F97316';
  if (label.includes('粉') || label.includes('桃')) return '#F472B6';
  if (label.includes('紅')) return '#DC2626';
  if (label.includes('土耳其')) return '#14B8A6';
  if (label.includes('青')) return '#06B6D4';
  if (label.includes('藍')) return '#2563EB';
  if (label.includes('綠')) return '#16A34A';
  if (label.includes('紫')) return '#9333EA';
  if (label.includes('黑')) return '#18181B';
  if (label.includes('灰') || label.includes('銀')) return '#94A3B8';
  if (label.includes('金')) return '#D97706';
  return '#CBD5E1';
}

function resolvePaimianSwatch(raw: unknown): { label: string; hex: string } {
  if (typeof raw === 'string') {
    const s = raw.trim();
    const directHex = normalizePaimianHex(s);
    if (directHex) {
      return {
        label: PAIMIAN_HEX_TO_NAME[directHex] ?? directHex,
        hex: directHex,
      };
    }
    const sepMatch = s.match(/^([^:|#]+)\s*[:|]\s*(#[0-9A-Fa-f]{3,6})$/);
    if (sepMatch) {
      const norm = normalizePaimianHex(sepMatch[2]) ?? '#CBD5E1';
      return { label: sepMatch[1].trim(), hex: norm };
    }
    return {
      label: s || '純白',
      hex: guessPaimianHex(s || '純白'),
    };
  }
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    const strVals = Object.values(obj).filter(
      (v): v is string => typeof v === 'string' && v.trim().length > 0
    );
    let foundHex: string | null = null;
    for (const v of strVals) {
      const h = normalizePaimianHex(v);
      if (h) {
        foundHex = h;
        break;
      }
    }
    const foundLabel =
      strVals.find((v) => !normalizePaimianHex(v))?.trim() ?? null;
    const finalLabel =
      foundLabel ?? (foundHex ? PAIMIAN_HEX_TO_NAME[foundHex] ?? foundHex : '純白');
    const finalHex = foundHex ?? guessPaimianHex(finalLabel);
    return { label: finalLabel, hex: finalHex };
  }
  return { label: '純白', hex: '#FFFFFF' };
}
// --- paimian-swatch-helper-end ---

interface WeightSpec {
  weight: '3U' | '4U' | '5U';
  balancePoint: string;
  maxTension: string;
  swingNote: string;
}

interface StringPairing {
  stringName: string;
  tension: string;
  tag: string;
  note: string;
}

interface RacketItem {
  id: string;
  image?: string;
  brand: 'Yonex' | 'VICTOR' | 'Li-Ning' | 'Fleet' | 'Mizuno' | 'JNICE' | 'MMOA' | 'Kizuna';
  series: string;
  name: string;
  generation: string;
  level: 'ENTRY' | 'MID' | 'PRO';
  levelTag: string;
  style: 'Attack' | 'Speed' | 'Balanced' | 'Control';
  styleTag: string;
  stiffnessScore: number; // 1-10
  headHeavyScore: number; // 1-10
  entryDifficulty: number; // 1-5
  priceMin: number;
  priceMax: number;
  priceRange: string;
  frameType: string;
  accentColor: string;
  availableWeights: WeightSpec[];
  stringPairings: StringPairing[];
  suitableFor: string;
  notRecommendedFor: string;
  alternatives: string[];
  summary: string;
  updatedAt: string;
}

interface StringItem {
  id: string;
  brand: 'Yonex' | 'VICTOR' | 'Kizuna' | 'Kawasaki' | 'Gosen' | 'Li-Ning' | 'Mizuno';
  name: string;
  gauge: string;
  category: '高彈極速' | '硬彈進攻' | '控球持球' | '耐打長青';
  repulsion: number;
  durability: number;
  sound: number;
  colors: string[];
  desc: string;
}

const BASE_RACKETS_DB: RacketItem[] = [
  {
    id: 'yy-ax77p',
    brand: 'Yonex',
    series: 'ASTROX 天斧',
    name: 'Astrox 77 Pro',
    generation: '2022 二代 Pro',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Balanced',
    styleTag: '攻守均衡連貫',
    stiffnessScore: 6,
    headHeavyScore: 7,
    entryDifficulty: 3,
    priceMin: 4700,
    priceMax: 5100,
    priceRange: 'NT$ 4,700 - 5,100',
    frameType: '破風盒型複合框 (Aero-Box)',
    accentColor: '#E11D48',
    availableWeights: [
      { weight: '4U', balancePoint: '約 298 mm', maxTension: '20 - 28 lbs', swingNote: '雙打混雙全能黃金配重，連貫順暢' },
      { weight: '3U', balancePoint: '約 300 mm', maxTension: '21 - 29 lbs', swingNote: '單打或後場重砲手適用，球質更沉' },
    ],
    stringPairings: [
      { stringName: 'Yonex BG-66 Ultimax', tension: '24 - 26 lbs', tag: '高彈主流', note: '放大中桿回彈優勢，高遠球與突擊出球極快' },
      { stringName: 'Yonex Exbolt 65', tension: '25 - 27 lbs', tag: '控球耐打', note: '兼顧金屬高音與線床耐用度，連續下壓穩定' },
    ],
    suitableFor: '單雙打皆宜、希望兼顧進攻威力與中桿彈性借力的進階球友',
    notRecommendedFor: '完全無發力基礎的純新手（建議先從 Play 或 Tour 級別入手）',
    alternatives: ['vic-ars90k2', 'ln-axforce80', 'flt-w1000'],
    summary: '全能型進攻旗艦代表作，中桿彈性與容錯率在職業拍中極為親民。',
    updatedAt: '2026-12',
  },
  {
    id: 'yy-ax88dp-3',
    brand: 'Yonex',
    series: 'ASTROX 天斧',
    name: 'Astrox 88D Pro (第三代)',
    generation: '2024 三代新款',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Attack',
    styleTag: '後場重殺壓制',
    stiffnessScore: 8,
    headHeavyScore: 9,
    entryDifficulty: 4,
    priceMin: 5000,
    priceMax: 5400,
    priceRange: 'NT$ 5,000 - 5,400',
    frameType: '加厚威力盒型框',
    accentColor: '#1E293B',
    availableWeights: [
      { weight: '4U', balancePoint: '約 303 mm', maxTension: '20 - 28 lbs', swingNote: '雙打後場主流規格，下壓與連貫兼顧' },
      { weight: '3U', balancePoint: '約 305 mm', maxTension: '21 - 29 lbs', swingNote: '純粹後場重砲配置，極度考驗腕力' },
    ],
    stringPairings: [
      { stringName: 'Yonex BG-80', tension: '26 - 28 lbs', tag: '重殺神線', note: '粗糙塗層咬球直接，把重殺穿透力發揮到極致' },
      { stringName: 'Yonex Exbolt 65', tension: '25 - 27 lbs', tag: '連貫進攻', note: '彌補頭重拍在平抽時的出球速度' },
    ],
    suitableFor: '雙打後場主攻手、單打進攻型選手，具備完整小臂內旋發力者',
    notRecommendedFor: '手腕受過傷、或偏好雙打前場快速平抽封網的球友',
    alternatives: ['vic-ryuga2p', 'ln-axforce80'],
    summary: '專為雙打後場重殺與破防設計，第三代強化了拍框穩定與連續下壓節奏。',
    updatedAt: '2026-12',
  },
  {
    id: 'yy-ax88dp-2',
    brand: 'Yonex',
    series: 'ASTROX 天斧',
    name: 'Astrox 88D Pro (第二代)',
    generation: '2021 二代經典',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Attack',
    styleTag: '重殺兼顧平抽',
    stiffnessScore: 8,
    headHeavyScore: 8,
    entryDifficulty: 4,
    priceMin: 4800,
    priceMax: 5200,
    priceRange: 'NT$ 4,800 - 5,200',
    frameType: '破風盒型混合框',
    accentColor: '#D97706',
    availableWeights: [
      { weight: '4U', balancePoint: '約 301 mm', maxTension: '20 - 28 lbs', swingNote: '二代拍框較流線，輪轉到前場依然靈活' },
      { weight: '3U', balancePoint: '約 303 mm', maxTension: '21 - 29 lbs', swingNote: '單雙兼備重砲手首選' },
    ],
    stringPairings: [
      { stringName: 'Yonex BG-80', tension: '25 - 27 lbs', tag: '硬彈紮實', note: '經典硬線配硬拍，落點指哪打哪' },
      { stringName: 'Yonex BG-66 Ultimax', tension: '24 - 26 lbs', tag: '高彈脆響', note: '提升被動防守時的出球彈性' },
    ],
    suitableFor: '喜歡一拍重殺同時需要中前場輪轉靈活度的進階雙打球友',
    notRecommendedFor: '力量較小的初學者',
    alternatives: ['vic-ryuga2p', 'flt-w1000'],
    summary: '相較三代更注重中後場轉換速度，在台灣市場依然極受歡迎。',
    updatedAt: '2026-12',
  },
  {
    id: 'yy-ax100zz',
    brand: 'Yonex',
    series: 'ASTROX 天斧',
    name: 'Astrox 100ZZ',
    generation: '2021 旗艦版',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Attack',
    styleTag: '極限連貫點殺',
    stiffnessScore: 10,
    headHeavyScore: 9,
    entryDifficulty: 5,
    priceMin: 5400,
    priceMax: 5900,
    priceRange: 'NT$ 5,400 - 5,900',
    frameType: '緊湊小拍面破風盒框',
    accentColor: '#7F1D1D',
    availableWeights: [
      { weight: '4U', balancePoint: '約 303 mm', maxTension: '20 - 28 lbs', swingNote: '極細實心中桿，揮速極快但甜區集中' },
      { weight: '3U', balancePoint: '約 305 mm', maxTension: '21 - 29 lbs', swingNote: '職業級極限門檻，需頂級爆發力' },
    ],
    stringPairings: [
      { stringName: 'Yonex Exbolt 63', tension: '26 - 28 lbs', tag: '音速極彈', note: '搭配緊湊拍面打出極快閃腕點殺' },
      { stringName: 'Yonex BG-80', tension: '26 - 28 lbs', tag: '重攻標配', note: '提供最直接無延遲的球頭回饋' },
    ],
    suitableFor: '校隊、甲乙組選手或爆發力極強、發力動作標準的進階高手',
    notRecommendedFor: '初學者、中階休閒球友（拍面小且中桿特硬，打不彎容易震手）',
    alternatives: ['vic-ryuga2p', 'yy-ax88dp-3'],
    summary: '實心超細中桿代表作，揮拍風阻小、回彈極快，全資料庫操作門檻最高。',
    updatedAt: '2026-12',
  },
  {
    id: 'yy-nf800p',
    brand: 'Yonex',
    series: 'NANOFLARE 疾光',
    name: 'Nanoflare 800 Pro',
    generation: '2023 旗艦版',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Speed',
    styleTag: '極速平抽反擊',
    stiffnessScore: 8,
    headHeavyScore: 3,
    entryDifficulty: 4,
    priceMin: 4900,
    priceMax: 5300,
    priceRange: 'NT$ 4,900 - 5,300',
    frameType: '厚框高彈破風框',
    accentColor: '#0F766E',
    availableWeights: [
      { weight: '4U', balancePoint: '約 288 mm', maxTension: '20 - 28 lbs', swingNote: '雙打前場與中場平抽大殺器，出球如閃電' },
      { weight: '3U', balancePoint: '約 290 mm', maxTension: '21 - 29 lbs', swingNote: '增加平抽球質與防守擋殺穩定度' },
    ],
    stringPairings: [
      { stringName: 'Yonex Exbolt 63', tension: '25 - 27 lbs', tag: '極速快彈', note: '將疾光系列的短促彈射感推向極致' },
      { stringName: 'Yonex Aerobite', tension: '25 - 27 lbs', tag: '網前控制', note: '強化前場搓放與平抽變線精準度' },
    ],
    suitableFor: '雙打前場封網選手、擅長高速平抽擋與防守反擊的進階球友',
    notRecommendedFor: '習慣依賴拍頭重量借力重殺的後場砲手',
    alternatives: ['vic-ars100x', 'ln-bladex800'],
    summary: '加厚拍框搭配頭輕設計，擊球瞬間彈射感極強，雙打平抽節奏極快。',
    updatedAt: '2026-12',
  },
  {
    id: 'yy-nf700p',
    brand: 'Yonex',
    series: 'NANOFLARE 疾光',
    name: 'Nanoflare 700 Pro',
    generation: '2024 旗艦版',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Speed',
    styleTag: '輕快高彈控場',
    stiffnessScore: 5,
    headHeavyScore: 3,
    entryDifficulty: 2,
    priceMin: 4800,
    priceMax: 5200,
    priceRange: 'NT$ 4,800 - 5,200',
    frameType: '寬幅流線破風框',
    accentColor: '#4F46E5',
    availableWeights: [
      { weight: '4U', balancePoint: '約 290 mm', maxTension: '20 - 28 lbs', swingNote: '揮拍極輕巧、甜區大，連續防守與拉吊毫無負擔' },
      { weight: '5U', balancePoint: '約 292 mm', maxTension: '19 - 27 lbs', swingNote: '女性球友與前場網前選手夢幻輕量配置' },
    ],
    stringPairings: [
      { stringName: 'Yonex BG-66 Ultimax', tension: '23 - 25 lbs', tag: '輕鬆高彈', note: '輕輕一揮就能把球彈到後場底線' },
      { stringName: 'Yonex Exbolt 65', tension: '24 - 26 lbs', tag: '穩定控球', note: '提升落點精準度與耐打性' },
    ],
    suitableFor: '重視揮拍輕快省力、雙打前場組織、女性球友或手腕需減負者',
    notRecommendedFor: '追求重殺一拍釘地板的純力量型選手',
    alternatives: ['vic-ars9000', 'jnc-white'],
    summary: '兼具旗艦碳纖維質感與極高親和力，甜區寬廣、出球輕鬆省力。',
    updatedAt: '2026-12',
  },
  {
    id: 'yy-arc11p',
    brand: 'Yonex',
    series: 'ARCSABER 弓箭',
    name: 'Arcsaber 11 Pro',
    generation: '2022 旗艦版',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Control',
    styleTag: '精準持球控場',
    stiffnessScore: 7,
    headHeavyScore: 5,
    entryDifficulty: 3,
    priceMin: 4900,
    priceMax: 5300,
    priceRange: 'NT$ 4,900 - 5,300',
    frameType: '持球穩定盒型框',
    accentColor: '#991B1B',
    availableWeights: [
      { weight: '4U', balancePoint: '約 295 mm', maxTension: '19 - 27 lbs', swingNote: '混雙與單雙全能控球神拍，包裹感極佳' },
      { weight: '3U', balancePoint: '約 296 mm', maxTension: '20 - 28 lbs', swingNote: '擊球更紮實沉穩，適合拉吊突擊打法' },
    ],
    stringPairings: [
      { stringName: 'Yonex Aerobite', tension: '24 - 26 lbs', tag: '神級控球', note: '弓箭系列＋AB雙色線，網前搓放與切球咬球極深' },
      { stringName: 'Yonex BG-66 Ultimax', tension: '24 - 26 lbs', tag: '彈性補足', note: '增加後場高遠球與點殺的出球速度' },
    ],
    suitableFor: '擅長網前組織、切球調動、追求精準落點與穩定手感的球友',
    notRecommendedFor: '喜歡極端頭重感重砲轟炸的選手',
    alternatives: ['flt-pro3000', 'vic-ars100x'],
    summary: '經典控球系列進化版，擊球瞬間線床包裹停留感清晰，落點極準。',
    updatedAt: '2026-12',
  },
  {
    id: 'yy-ax88g',
    brand: 'Yonex',
    series: 'ASTROX 天斧',
    name: 'Astrox 88 Game',
    generation: '2024 三代中階',
    level: 'MID',
    levelTag: '中階進階',
    style: 'Attack',
    styleTag: '親民進攻入門',
    stiffnessScore: 5,
    headHeavyScore: 7,
    entryDifficulty: 2,
    priceMin: 2300,
    priceMax: 2600,
    priceRange: 'NT$ 2,300 - 2,600',
    frameType: '流線破風混合框',
    accentColor: '#0284C7',
    availableWeights: [
      { weight: '4U', balancePoint: '約 298 mm', maxTension: '20 - 28 lbs', swingNote: '保留天斧頭重下壓感，但中桿更好打彎借力' },
    ],
    stringPairings: [
      { stringName: 'Yonex BG-66 Ultimax', tension: '23 - 25 lbs', tag: '高彈順手', note: '彌補中階碳纖維反彈力，殺球清脆' },
      { stringName: 'VICTOR VBS-66 Nano', tension: '23 - 25 lbs', tag: '高CP值', note: '彈性與耐打均衡的實戰搭配' },
    ],
    suitableFor: '預算兩千五左右、想體驗進攻拍手感但發力仍在成長的進階新手',
    notRecommendedFor: '打 27 磅以上高張力的競技選手',
    alternatives: ['jnc-white', 'flt-pro3000'],
    summary: '天斧旗艦系列的親民版本，保有頭重下壓特性同時大幅降低上手門檻。',
    updatedAt: '2026-12',
  },
  {
    id: 'yy-arc7p',
    brand: 'Yonex',
    series: 'ARCSABER 弓箭',
    name: 'Arcsaber 7 Play',
    generation: '2022 入門版',
    level: 'ENTRY',
    levelTag: '平價入門',
    style: 'Control',
    styleTag: '控球省力甜區大',
    stiffnessScore: 3,
    headHeavyScore: 5,
    entryDifficulty: 1,
    priceMin: 1350,
    priceMax: 1550,
    priceRange: 'NT$ 1,350 - 1,550',
    frameType: '大甜區穩定盒框',
    accentColor: '#CA8A04',
    availableWeights: [
      { weight: '4U', balancePoint: '約 293 mm', maxTension: '19 - 27 lbs', swingNote: '中桿軟彈、甜區寬廣，初學者第一支拍首選' },
    ],
    stringPairings: [
      { stringName: 'Yonex BG-65', tension: '20 - 22 lbs', tag: '耐打首選', note: '粗線耐敲不易斷，低磅床墊效應輕鬆打遠' },
      { stringName: 'Yonex BG-66 Ultimax', tension: '21 - 23 lbs', tag: '高彈省力', note: '適合力量較小的女生或新手借力' },
    ],
    suitableFor: '剛接觸羽球、重視甜區容錯率與輕鬆打高遠球的初學者',
    notRecommendedFor: '揮拍速度快、需要硬中桿精準控球的進階球友',
    alternatives: ['vic-tk9500', 'jnc-wind2000'],
    summary: '全碳纖維入門標竿，容錯率極高、價格親民，買了不傷荷包。',
    updatedAt: '2026-12',
  },
  {
    id: 'vic-ryuga2p',
    brand: 'VICTOR',
    series: 'THRUSTER 突擊',
    name: 'Thruster Ryuga II Pro (龍牙二代 Pro)',
    generation: '2023 選手旗艦',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Attack',
    styleTag: '重砲連續進攻',
    stiffnessScore: 8,
    headHeavyScore: 9,
    entryDifficulty: 4,
    priceMin: 4800,
    priceMax: 5200,
    priceRange: 'NT$ 4,800 - 5,200',
    frameType: '威力盒型進攻框',
    accentColor: '#7C3AED',
    availableWeights: [
      { weight: '4U', balancePoint: '約 304 mm', maxTension: '≤ 31 lbs', swingNote: '懸浮核心人造柄濾震清脆，重殺極具爆發力' },
      { weight: '3U', balancePoint: '約 306 mm', maxTension: '≤ 32 lbs', swingNote: '單打重砲天花板配置，下壓球質極重' },
    ],
    stringPairings: [
      { stringName: 'VICTOR VBS-66 Nano', tension: '25 - 27 lbs', tag: '原廠高彈', note: '搭配懸浮科技柄打出極為清脆的爆裂殺球音' },
      { stringName: 'Yonex BG-80', tension: '26 - 28 lbs', tag: '重殺標配', note: '線床硬挺不跑線，連續下壓精準' },
    ],
    suitableFor: '偏好後場重扣、喜歡清脆直接擊球回饋的進攻型球友',
    notRecommendedFor: '初學者或手腕肌力不足者',
    alternatives: ['yy-ax88dp-3', 'ln-axforce80'],
    summary: '台灣最具代表性的進攻旗艦之一，耐高磅且重殺威力驚人。',
    updatedAt: '2026-12',
  },
  {
    id: 'vic-ars100x',
    brand: 'VICTOR',
    series: 'AURASPEED 神速',
    name: 'Auraspeed 100X (神速 100X)',
    generation: '2022 旗艦版',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Speed',
    styleTag: '全能高速連貫',
    stiffnessScore: 7,
    headHeavyScore: 5,
    entryDifficulty: 3,
    priceMin: 4700,
    priceMax: 5100,
    priceRange: 'NT$ 4,700 - 5,100',
    frameType: '動力流體破風框',
    accentColor: '#2563EB',
    availableWeights: [
      { weight: '4U', balancePoint: '約 295 mm', maxTension: '≤ 28 lbs', swingNote: '雙打全能神拍，平抽極快且後場突擊有力' },
      { weight: '3U', balancePoint: '約 296 mm', maxTension: '≤ 29 lbs', swingNote: '單雙打皆可駕馭的沉穩速度拍' },
    ],
    stringPairings: [
      { stringName: 'VICTOR VBS-63', tension: '25 - 27 lbs', tag: '極速高音', note: '超細線搭配破風框，平抽快擋速度極快' },
      { stringName: 'Yonex BG-66 Ultimax', tension: '24 - 26 lbs', tag: '全能高彈', note: '出球俐落且後場借力順暢' },
    ],
    suitableFor: '雙打全能型選手、重視平抽連貫與突擊點殺的進階球友',
    notRecommendedFor: '純粹喜歡超重拍頭慣性的單打拉吊型選手',
    alternatives: ['yy-nf800p', 'ln-bladex800'],
    summary: '兼具速度拍的揮速與全面拍的穩定度，台灣雙打圈口碑極佳。',
    updatedAt: '2026-12',
  },
  {
    id: 'vic-ars90k2',
    brand: 'VICTOR',
    series: 'AURASPEED 神速',
    name: 'Auraspeed 90K II (神速 90K 二代)',
    generation: '2022 二代旗艦',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Attack',
    styleTag: '破風重殺進攻',
    stiffnessScore: 8,
    headHeavyScore: 7,
    entryDifficulty: 3,
    priceMin: 4700,
    priceMax: 5100,
    priceRange: 'NT$ 4,700 - 5,100',
    frameType: '高速破風進攻框',
    accentColor: '#059669',
    availableWeights: [
      { weight: '4U', balancePoint: '約 299 mm', maxTension: '≤ 30 lbs', swingNote: '揮速像速度拍、殺球像進攻拍的經典代表' },
      { weight: '3U', balancePoint: '約 301 mm', maxTension: '≤ 31 lbs', swingNote: '單雙兼備，下壓球質極具威脅' },
    ],
    stringPairings: [
      { stringName: 'VICTOR VBS-66 Nano', tension: '25 - 27 lbs', tag: '進攻連貫', note: '兼顧突擊點殺爆發力與平抽彈性' },
      { stringName: 'Yonex BG-80', tension: '25 - 27 lbs', tag: '硬彈重殺', note: '讓破風框的出球更加紮實不發飄' },
    ],
    suitableFor: '喜歡快速揮拍節奏、同時希望後場殺球有足夠下壓感的進階球友',
    notRecommendedFor: '新手入門階段',
    alternatives: ['yy-ax77p', 'flt-w1000'],
    summary: '打破「速度拍殺球不重」的刻板印象，雙打輪轉進攻利器。',
    updatedAt: '2026-12',
  },
  {
    id: 'vic-ars9000',
    brand: 'VICTOR',
    series: 'AURASPEED 神速',
    name: 'Auraspeed 9000 (神速 9000)',
    generation: '經典中階款',
    level: 'MID',
    levelTag: '中階進階',
    style: 'Speed',
    styleTag: '極速平抽防守',
    stiffnessScore: 5,
    headHeavyScore: 3,
    entryDifficulty: 2,
    priceMin: 1950,
    priceMax: 2250,
    priceRange: 'NT$ 1,950 - 2,250',
    frameType: '極速全破風框',
    accentColor: '#0EA5E9',
    availableWeights: [
      { weight: '4U', balancePoint: '約 288 mm', maxTension: '≤ 28 lbs', swingNote: '兩千元價位帶平抽防守性價比之王' },
      { weight: '5U', balancePoint: '約 290 mm', maxTension: '≤ 27 lbs', swingNote: '超輕量設計，網前封網反應極快' },
    ],
    stringPairings: [
      { stringName: 'VICTOR VBS-66 Nano', tension: '23 - 25 lbs', tag: '高彈順手', note: '輕鬆借力，平抽擋連貫流暢' },
      { stringName: 'Yonex BG-66 Ultimax', tension: '22 - 24 lbs', tag: '清脆高彈', note: '提升高遠球輕鬆度' },
    ],
    suitableFor: '雙打愛好者、女性球友、預算兩千左右追求輕快揮拍者',
    notRecommendedFor: '喜歡單打後場重砲扣殺的球友',
    alternatives: ['jnc-white', 'yy-nf700p'],
    summary: '全破風框大幅降低揮拍風阻，雙打防守反擊與平抽非常輕鬆。',
    updatedAt: '2026-12',
  },
  {
    id: 'vic-tk9500',
    brand: 'VICTOR',
    series: 'CHALLENGE 挑戰者',
    name: 'Challenge 9500 (TK-9500)',
    generation: '國民長青款',
    level: 'ENTRY',
    levelTag: '平價入門',
    style: 'Balanced',
    styleTag: '國民耐打入門拍',
    stiffnessScore: 4,
    headHeavyScore: 6,
    entryDifficulty: 1,
    priceMin: 1180,
    priceMax: 1380,
    priceRange: 'NT$ 1,180 - 1,380',
    frameType: '經典穩定盒型框',
    accentColor: '#DC2626',
    availableWeights: [
      { weight: '4U', balancePoint: '約 296 mm', maxTension: '≤ 26 lbs', swingNote: '台灣羽球社團與學生最常見的國民入門神拍' },
      { weight: '3U', balancePoint: '約 298 mm', maxTension: '≤ 27 lbs', swingNote: '拍框紮實耐敲，適合雙打混戰練習' },
    ],
    stringPairings: [
      { stringName: 'VICTOR VBS-70', tension: '20 - 22 lbs', tag: '耐打標配', note: '高耐磨粗線，初學練習不易打斷' },
      { stringName: 'Yonex BG-65', tension: '21 - 23 lbs', tag: '長青耐打', note: '穩定好打、性價比極高' },
    ],
    suitableFor: '學生族群、羽球社團新生、尋找第一支全碳纖維練習拍的球友',
    notRecommendedFor: '追求高階細膩控球回饋的進階選手',
    alternatives: ['yy-arc7p', 'jnc-wind2000'],
    summary: '台灣銷量極高的國民入門拍，耐撞穩定、好借力，預算千元首選。',
    updatedAt: '2026-12',
  },
  {
    id: 'ln-axforce80',
    brand: 'Li-Ning',
    series: 'AXFORCE 雷霆',
    name: 'Axforce 80 (雷霆 80)',
    generation: '選手旗艦款',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Attack',
    styleTag: '高彈連續重攻',
    stiffnessScore: 6,
    headHeavyScore: 8,
    entryDifficulty: 3,
    priceMin: 4600,
    priceMax: 5100,
    priceRange: 'NT$ 4,600 - 5,100',
    frameType: '箱型高彈進攻框',
    accentColor: '#B91C1C',
    availableWeights: [
      { weight: '4U', balancePoint: '約 302 mm', maxTension: '≤ 30 lbs', swingNote: '中桿軟彈好借力，頭重下壓感極為順暢' },
      { weight: '3U', balancePoint: '約 304 mm', maxTension: '≤ 31 lbs', swingNote: '重殺威力強大且具備出色吸震性' },
    ],
    stringPairings: [
      { stringName: 'Li-Ning No.1 (1號線)', tension: '25 - 27 lbs', tag: '原廠高彈', note: '吸震佳且回彈極高，殺球聲音渾厚響亮' },
      { stringName: 'Yonex BG-80', tension: '25 - 27 lbs', tag: '紮實進攻', note: '提升出球直接性與網前控制' },
    ],
    suitableFor: '喜歡頭重進攻拍、同時希望中桿有明顯鞭甩彈性與良好吸震感的球友',
    notRecommendedFor: '偏好超硬中桿零形變手感的選手',
    alternatives: ['yy-ax77p', 'vic-ars90k2'],
    summary: '李寧雷霆系列代表作，兼具頭重殺球威力與極佳的擊球吸震舒適度。',
    updatedAt: '2026-12',
  },
  {
    id: 'ln-bladex800',
    brand: 'Li-Ning',
    series: 'BLADEX 鋒影',
    name: 'BladeX 800 (鋒影 800)',
    generation: '速度旗艦款',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Speed',
    styleTag: '雙打極速控場',
    stiffnessScore: 7,
    headHeavyScore: 3,
    entryDifficulty: 3,
    priceMin: 4600,
    priceMax: 5000,
    priceRange: 'NT$ 4,600 - 5,000',
    frameType: '銳利破風速度框',
    accentColor: '#0D9488',
    availableWeights: [
      { weight: '4U', balancePoint: '約 290 mm', maxTension: '≤ 30 lbs', swingNote: '雙打前場與平抽快攻利器，揮拍極度流暢' },
    ],
    stringPairings: [
      { stringName: 'Li-Ning No.1 (1號線)', tension: '25 - 27 lbs', tag: '快彈高音', note: '平抽對抗反應極快，清脆響亮' },
      { stringName: 'Yonex Exbolt 63', tension: '25 - 27 lbs', tag: '閃電出球', note: '進一步強化網前封網與點殺速度' },
    ],
    suitableFor: '雙打前場搶點、平抽快擋與防守反擊打法的進階球友',
    notRecommendedFor: '單打後場純重砲打法',
    alternatives: ['yy-nf800p', 'vic-ars100x'],
    summary: '專為雙打高速節奏打造的速度旗艦，揮速快且吸震表現優異。',
    updatedAt: '2026-12',
  },
  {
    id: 'flt-w1000',
    brand: 'Fleet',
    series: 'WOVEN 編織系列',
    name: 'Woven 1000 EVO',
    generation: 'EVO 進化旗艦',
    level: 'PRO',
    levelTag: '高階旗艦',
    style: 'Attack',
    styleTag: '破風穩定重攻',
    stiffnessScore: 7,
    headHeavyScore: 7,
    entryDifficulty: 3,
    priceMin: 3600,
    priceMax: 4000,
    priceRange: 'NT$ 3,600 - 4,000',
    frameType: '八面破風穩定框',
    accentColor: '#16382B',
    availableWeights: [
      { weight: '4U', balancePoint: '約 297 mm', maxTension: '20 - 28 lbs', swingNote: '台灣口碑神拍進化版，全拍編織碳纖維抗扭極佳' },
      { weight: '3U', balancePoint: '約 299 mm', maxTension: '21 - 29 lbs', swingNote: '紮實穩重，單雙打進攻皆可勝任' },
    ],
    stringPairings: [
      { stringName: 'Gosen G-Tone 5', tension: '24 - 26 lbs', tag: '金屬高音', note: '台灣球友經典組合，擊球紮實且金屬音震撼' },
      { stringName: 'Yonex BG-80', tension: '25 - 27 lbs', tag: '重殺控制', note: '發揮高剛性編織拍框的精準落點' },
    ],
    suitableFor: '追求高抗扭紮實手感、高性價比旗艦性能的進階與校隊球友',
    notRecommendedFor: '力氣較小的純新手',
    alternatives: ['yy-ax77p', 'vic-ars90k2'],
    summary: '台灣在地品牌旗艦代表作，以三千多價位提供超越同級的編織碳纖抗扭穩定度。',
    updatedAt: '2026-12',
  },
  {
    id: 'flt-pro3000',
    brand: 'Fleet',
    series: 'PROFESSIONAL',
    name: 'Professional 3000 VI',
    generation: '第六代經典',
    level: 'MID',
    levelTag: '中階進階',
    style: 'Control',
    styleTag: '流體破風控球',
    stiffnessScore: 5,
    headHeavyScore: 5,
    entryDifficulty: 2,
    priceMin: 3000,
    priceMax: 3400,
    priceRange: 'NT$ 3,000 - 3,400',
    frameType: '流體破風框',
    accentColor: '#047857',
    availableWeights: [
      { weight: '4U', balancePoint: '約 292 mm', maxTension: '20 - 28 lbs', swingNote: '攻守轉換零負擔，適應期極短的全能中階拍' },
    ],
    stringPairings: [
      { stringName: 'Kizuna Z63 Premium', tension: '23 - 25 lbs', tag: '日本高彈', note: '細線高回彈讓平衡拍也能輕鬆打出快球' },
      { stringName: 'Yonex BG-66 Ultimax', tension: '23 - 25 lbs', tag: '均衡順手', note: '拉吊與網前控制極為穩定' },
    ],
    suitableFor: '喜歡拉吊突擊、雙打中前場輪轉與精準控球的社團與系隊球友',
    notRecommendedFor: '追求極致頭重重殺的選手',
    alternatives: ['yy-arc11p', 'jnc-white'],
    summary: '台灣長青經典平衡拍系列，手感溫潤穩定，幾乎沒有適應門檻。',
    updatedAt: '2026-12',
  },
  {
    id: 'jnc-white',
    brand: 'JNICE',
    series: '久奈司精選',
    name: '白羽刃 (White Blade)',
    generation: '熱銷中階款',
    level: 'MID',
    levelTag: '中階明星',
    style: 'Speed',
    styleTag: '高顏值雙向破風',
    stiffnessScore: 5,
    headHeavyScore: 5,
    entryDifficulty: 2,
    priceMin: 2500,
    priceMax: 2850,
    priceRange: 'NT$ 2,500 - 2,850',
    frameType: '雙向破風框',
    accentColor: '#475569',
    availableWeights: [
      { weight: '4U', balancePoint: '約 292 mm', maxTension: '≤ 28 lbs', swingNote: '純白高顏值設計，雙向破風揮速極為流暢' },
    ],
    stringPairings: [
      { stringName: 'Kizuna Z63 Premium', tension: '23 - 25 lbs', tag: '高彈脆響', note: '搭配高彈性中桿，平抽快擋輕鬆省力' },
      { stringName: 'Yonex BG-66 Ultimax', tension: '23 - 25 lbs', tag: '全能配置', note: '兼顧網前手感與高遠球彈性' },
    ],
    suitableFor: '重視揮拍流暢度、喜歡高彈性中桿與純白外觀設計的球友',
    notRecommendedFor: '習慣超硬中桿重砲扣殺的進階重殺手',
    alternatives: ['vic-ars9000', 'flt-pro3000'],
    summary: '台灣品牌高人氣中階明星拍，中桿彈性回饋清晰，平抽防守表現亮眼。',
    updatedAt: '2026-12',
  },
  {
    id: 'jnc-wind2000',
    brand: 'JNICE',
    series: '久奈司入門',
    name: '追風 2000 (Wind Speed)',
    generation: '入門超值款',
    level: 'ENTRY',
    levelTag: '平價入門',
    style: 'Speed',
    styleTag: '輕量破風入門',
    stiffnessScore: 3,
    headHeavyScore: 4,
    entryDifficulty: 1,
    priceMin: 1180,
    priceMax: 1380,
    priceRange: 'NT$ 1,180 - 1,380',
    frameType: '全破風輕量框',
    accentColor: '#0284C7',
    availableWeights: [
      { weight: '4U', balancePoint: '約 290 mm', maxTension: '≤ 26 lbs', swingNote: '全破風低風阻搭配軟中桿，新手揮拍零負擔' },
    ],
    stringPairings: [
      { stringName: 'Kawasaki K-65 Rapid', tension: '20 - 22 lbs', tag: '平價高彈', note: '高性價比高彈線，輕鬆打出高遠球' },
      { stringName: 'Yonex BG-65', tension: '20 - 22 lbs', tag: '耐打練習', note: '耐用不易斷線，適合初學頻繁擊球' },
    ],
    suitableFor: '力量較小的初學者、女性球友以及重視揮拍輕巧無負擔的新手',
    notRecommendedFor: '高強度競技對抗',
    alternatives: ['yy-arc7p', 'vic-tk9500'],
    summary: '千元出頭高 CP 值破風入門拍，揮拍輕快、軟彈好借力。',
    updatedAt: '2026-12',
  },
];

const BRAND_ACCENT_MAP: Record<CatalogRacket['brand'], string> = {
  Yonex: '#E11D48',
  VICTOR: '#2563EB',
  'Li-Ning': '#DC2626',
  Fleet: '#059669',
  Mizuno: '#0284C7',
  JNICE: '#7C3AED',
  MMOA: '#D97706',
};

const normalizeRacketKey = (brand: string, name: string): string => {
  const cleanName = name
    .replace(/（[^）]*）|\([^)]*\)/g, '')
    .replace(/^(yonex|victor|li-ning|lining|fleet|mizuno|jnice|mmoa)\s+/i, '')
    .replace(/[\u4e00-\u9fff]+/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
  return `${brand.toLowerCase().replace(/[^a-z0-9]/g, '')}::${cleanName}`;
};

const inferStyle = (item: CatalogRacket): RacketItem['style'] => {
  if (item.headHeavyScore >= 7) return 'Attack';
  if (item.headHeavyScore <= 4) return 'Speed';
  const s = item.series.toLowerCase();
  if (s.includes('control') || s.includes('arc') || s.includes('halbertec')) {
    return 'Control';
  }
  return 'Balanced';
};

const inferStyleTag = (style: RacketItem['style']): string => {
  switch (style) {
    case 'Attack':
      return '後場重壓進攻';
    case 'Speed':
      return '極速平抽連貫';
    case 'Control':
      return '精準控球落點';
    default:
      return '攻守均衡連貫';
  }
};

const inferLevel = (diff: number): RacketItem['level'] =>
  diff <= 1 ? 'ENTRY' : diff === 2 ? 'MID' : 'PRO';

const inferLevelTag = (level: RacketItem['level']): string =>
  level === 'ENTRY' ? '入門好上手' : level === 'MID' ? '進階社團主力' : '高階旗艦';

// --- manual-racket-bindings-start ---
const MANUAL_DIRECT_IMAGES: Array<[string, string]> = [["Astrox 88D Pro", "/rackets/yonex-astrox-88d-pro.jpeg"], ["Astrox 88 Game", "/rackets/yonex-astrox-88d-game.jpg"], ["Arcsaber 7 Play", "/rackets/yonex-arcsaber-7-play.jpeg"], ["Ryuga II Pro", "/rackets/victor-thruster-ryuga-ii-pro.webp"], ["Auraspeed 100X", "/rackets/victor-auraspeed-100x.jpeg"], ["Auraspeed 90K II", "/rackets/victor-auraspeed-90k-ii.webp"], ["Auraspeed 9000", "/rackets/victor-auraspeed-9000.webp"], ["Challenge 9500", "/rackets/victor-challenger-9500.jpeg"], ["白羽刃", "/rackets/jnice-white-blade.png"], ["Astrox 88D Pro (第二代)", "/rackets/yonex-astrox-88d-pro-ii.webp"]];
// --- manual-racket-bindings-end ---
const buildMergedRacketsDb = (): RacketItem[] => {
  const template = BASE_RACKETS_DB[0];
  const merged = BASE_RACKETS_DB.map((r) => ({ ...r }));
  const keyToIndex = new Map<string, number>();
  merged.forEach((r, idx) => {
    keyToIndex.set(normalizeRacketKey(r.brand, r.name), idx);
  });

  const consumedImages = new Set<string>();
  for (const [nameSubstr, imgPath] of MANUAL_DIRECT_IMAGES) {
    const idx = merged.findIndex((r) => r.name.includes(nameSubstr));
    if (idx !== -1) {
      merged[idx].image = imgPath;
      consumedImages.add(imgPath);
    }
  }

  for (const item of RACKETS_CATALOG) {
    if (consumedImages.has(item.image)) continue;
    const key = normalizeRacketKey(item.brand, item.name);
    const existingIdx = keyToIndex.get(key);
    if (existingIdx !== undefined) {
      if (!merged[existingIdx].image) {
        merged[existingIdx].image = item.image;
      }
      continue;
    }
    const style = inferStyle(item);
    const level = inferLevel(item.entryDifficulty);
    merged.push({
      ...template,
      id: item.id,
      brand: item.brand,
      series: item.series,
      name: item.name,
      generation: item.generation,
      level,
      levelTag: inferLevelTag(level),
      style,
      styleTag: inferStyleTag(style),
      stiffnessScore: item.stiffnessScore,
      headHeavyScore: item.headHeavyScore,
      entryDifficulty: item.entryDifficulty,
      priceMin: item.priceMin,
      priceMax: item.priceMax,
      priceRange: `NT$ ${item.priceMin.toLocaleString()} - ${item.priceMax.toLocaleString()}`,
      frameType: '破風盒型複合框 (初稿參考)',
      accentColor: BRAND_ACCENT_MAP[item.brand],
      image: item.image,
    });
  }
  return merged;
};

const RACKETS_DB: RacketItem[] = /* paimian-gen2-wrap */ ((buildMergedRacketsDb()).filter((_r, _idx, _arr) => !(_r.id === 'yonex-astrox-88d-pro-ii' && _arr.some((_x) => _x.id !== _r.id && _x.name.includes('88D Pro') && _x.name.includes('第二代')))).map((_r) => (_r.name.includes('88D Pro') && (_r.name.includes('第二代') || _r.name.includes('II')) ? { ..._r, image: '/rackets/yonex-astrox-88d-pro-ii.webp' } : _r)));

const STRINGS_DB: StringItem[] = [
  { id: 'yy-66um', brand: 'Yonex', name: 'BG-66 Ultimax (BG66UM)', gauge: '0.65 mm', category: '高彈極速', repulsion: 10, durability: 6, sound: 10, colors: ['耀目白', '螢光黃', '炫彩紅', '冰藍', '櫻花粉', '極光黑'], desc: '全球最受歡迎的高彈細線，擊球金屬音響亮，高遠球與殺球回彈極快。' },
  { id: 'yy-65', brand: 'Yonex', name: 'BG-65', gauge: '0.70 mm', category: '耐打長青', repulsion: 7, durability: 10, sound: 7, colors: ['經典白', '曜石黑', '活力橘', '寶藍', '草綠', '螢光黃'], desc: '羽球界普及度最高的耐打粗線，耐用度頂級，適合新手與學校球隊。' },
  { id: 'yy-exb63', brand: 'Yonex', name: 'Exbolt 63 (EXB63)', gauge: '0.63 mm', category: '高彈極速', repulsion: 10, durability: 7, sound: 10, colors: ['雪白', '炫光黃', '烈焰紅'], desc: '採用鍛造纖維，擁有超強耐久度與極快音速出球打感。' },
  { id: 'yy-exb65', brand: 'Yonex', name: 'Exbolt 65 (EXB65)', gauge: '0.65 mm', category: '控球持球', repulsion: 9, durability: 8, sound: 9, colors: ['純白', '酷黑', '螢光綠'], desc: '高彈性與耐打兼具，提供優異的控球持球感與連貫性。' },
  { id: 'yy-80', brand: 'Yonex', name: 'BG-80', gauge: '0.68 mm', category: '硬彈進攻', repulsion: 8, durability: 8, sound: 9, colors: ['珍珠白', '螢光黃', '深灰'], desc: '塗層帶有粗糙咬球感，硬挺紮實，重殺力量傳導極度直接。' },
  { id: 'yy-ab', brand: 'Yonex', name: 'Aerobite (AB 雙色線)', gauge: '0.67 / 0.61 mm', category: '控球持球', repulsion: 9, durability: 7, sound: 9, colors: ['紅白雙色', '藍白雙色', '綠白雙色'], desc: '子母異徑塗層設計，咬球極深，網前搓放與切球落點精準。' },
  { id: 'vic-66n', brand: 'VICTOR', name: 'VBS-66 Nano (VBS-66N)', gauge: '0.66 mm', category: '高彈極速', repulsion: 9, durability: 7, sound: 9, colors: ['象牙白', '螢光黃', '珊瑚粉', '賽道藍', '炫酷黑'], desc: '奈米碳纖維包裹技術，彈性佳且平抽快攻連貫順暢。' },
  { id: 'vic-70', brand: 'VICTOR', name: 'VBS-70', gauge: '0.70 mm', category: '耐打長青', repulsion: 7, durability: 10, sound: 7, colors: ['純白', '螢光黃', '曜石黑', '海藍'], desc: '高集束尼龍芯體，耐磨耐打性能頂級，性價比極高。' },
  { id: 'vic-63', brand: 'VICTOR', name: 'VBS-63', gauge: '0.63 mm', category: '高彈極速', repulsion: 10, durability: 6, sound: 10, colors: ['雪白', '亮黃', '玫紅'], desc: '超細線徑帶來清脆響亮的擊球音，出球乾淨俐落。' },
  { id: 'kiz-z63', brand: 'Kizuna', name: 'Z63 Premium', gauge: '0.63 mm', category: '高彈極速', repulsion: 10, durability: 7, sound: 10, colors: ['高雅白', '螢光黃', '櫻桃紅', '冰雪藍'], desc: '日本製造頂級細線，以超高彈性與清脆高金屬音著稱。' },
  { id: 'kaw-k65', brand: 'Kawasaki', name: 'K-65 Rapid', gauge: '0.65 mm', category: '高彈極速', repulsion: 8, durability: 7, sound: 8, colors: ['亮白', '螢光黃', '薄荷綠'], desc: '高性價比高彈線，回彈迅速，適合日常練習與進階平抽。' },
  { id: 'gos-gt5', brand: 'Gosen', name: 'G-Tone 5 (GT5)', gauge: '0.65 mm', category: '硬彈進攻', repulsion: 9, durability: 8, sound: 10, colors: ['珍珠白', '螢光黃', '爆裂橘', '炫彩紫', '櫻花粉'], desc: '日本獨家 Micro Fusion 科技，金屬擊球音震撼，高彈爆發力強。' },
  { id: 'ln-no1', brand: 'Li-Ning', name: 'No.1 (李寧 1 號線)', gauge: '0.65 mm', category: '高彈極速', repulsion: 10, durability: 7, sound: 9, colors: ['純白', '螢光黃', '中國紅', '薄荷綠', '酷黑'], desc: '吸震性佳、反彈力極高，深受雙打與進攻型球友喜愛。' },
  { id: 'mz-ml65', brand: 'Mizuno', name: 'ML65 Smooth', gauge: '0.65 mm', category: '高彈極速', repulsion: 9, durability: 7, sound: 9, colors: ['雪白', '螢光黃', '珊瑚橘'], desc: '日本高彈科技塗層，出球乾淨俐落，平抽反應迅速。' },
  {
    id: "yy-bg65ti",
    brand: "Yonex",
    name: "Yonex BG65 Ti",
    gauge: "0.70 mm",
    category: "耐打長青",
    repulsion: 7,
    durability: 9,
    sound: 7,
    colors: ["純白", "粉紅"],
    desc: "鈦合金塗層提升擊球清脆度與耐磨表現",
  },
  {
    id: "yy-bg80p",
    brand: "Yonex",
    name: "Yonex BG80 Power",
    gauge: "0.68 mm",
    category: "硬彈進攻",
    repulsion: 9,
    durability: 7,
    sound: 8,
    colors: ["亮橘", "純白", "黃色", "螢光粉"],
    desc: "Vectran 纖維搭配高強度尼龍，兼具爆發力與保磅性",
  },
  {
    id: "yy-xb68",
    brand: "Yonex",
    name: "Yonex EXBOLT 68",
    gauge: "0.68 mm",
    category: "耐打長青",
    repulsion: 8,
    durability: 10,
    sound: 8,
    colors: ["土耳其藍", "紅色", "綠色", "純白", "黃色"],
    desc: "鍛造纖維強化耐打度，EXBOLT 系列中最耐久款",
  },
  {
    id: "vc-vbs68",
    brand: "VICTOR",
    name: "VICTOR VBS-68",
    gauge: "0.68 mm",
    category: "控球持球",
    repulsion: 8,
    durability: 8,
    sound: 7,
    colors: ["象牙白", "螢光黃", "櫻花粉", "淺藍", "翠綠", "薰衣草紫"],
    desc: "液晶聚酯纖維結合尼龍複絲，剛性清晰且控球穩定",
  },
  {
    id: "vc-vbs68p",
    brand: "VICTOR",
    name: "VICTOR VBS-68P",
    gauge: "0.68 mm",
    category: "硬彈進攻",
    repulsion: 9,
    durability: 8,
    sound: 8,
    colors: ["象牙白", "雅黑", "螢光黃", "寶石藍", "熱力橙", "活力粉"],
    desc: "添加 Vectran 高韌性纖維，包球感紮實適合進攻控球",
  },
  {
    id: "kz-z66",
    brand: "Kizuna",
    name: "Kizuna Z66 Lusty",
    gauge: "0.66 mm",
    category: "硬彈進攻",
    repulsion: 9,
    durability: 8,
    sound: 9,
    colors: ["純白", "黃色", "紅色", "藍色", "黑色"],
    desc: "日製高彈耐久線，回彈快且擊球音清脆",
  },
  {
    id: "kz-z63x",
    brand: "Kizuna",
    name: "Kizuna Z63X",
    gauge: "0.63 mm",
    category: "高彈極速",
    repulsion: 10,
    durability: 6,
    sound: 10,
    colors: ["純白", "黃色", "紅色", "粉紅", "水藍"],
    desc: "日製細線徑強彈款，出球銳利且音色高亢",
  },
  {
    id: "kz-z61",
    brand: "Kizuna",
    name: "Kizuna Z61 Spiral",
    gauge: "0.61 mm",
    category: "高彈極速",
    repulsion: 10,
    durability: 5,
    sound: 10,
    colors: ["純白", "黃色", "紅色", "藍色"],
    desc: "0.61mm 螺旋編織超細線，主打極致瞬彈回饋",
  },
  {
    id: "kz-z65x",
    brand: "Kizuna",
    name: "Kizuna Z65X",
    gauge: "0.65 mm",
    category: "高彈極速",
    repulsion: 9,
    durability: 7,
    sound: 9,
    colors: ["純白", "黃色", "橘色", "藍色"],
    desc: "Z65 高彈強化版，兼顧清脆擊球音與反彈速度",
  },
  {
    id: "kz-z65",
    brand: "Kizuna",
    name: "Kizuna Z65",
    gauge: "0.65 mm",
    category: "控球持球",
    repulsion: 8,
    durability: 8,
    sound: 8,
    colors: ["純白", "黃色", "紅色", "黑色"],
    desc: "日製均衡控球型球線，兼顧耐久度與穩定手感",
  },
  {
    id: "kz-z58",
    brand: "Kizuna",
    name: "Kizuna Z58",
    gauge: "0.58 mm",
    category: "高彈極速",
    repulsion: 10,
    durability: 4,
    sound: 10,
    colors: ["純白", "黃色", "粉紅"],
    desc: "0.58mm 超細線徑，輕發力即有極快加速回饋",
  },
  {
    id: "kz-z69",
    brand: "Kizuna",
    name: "Kizuna Z69",
    gauge: "0.69 mm",
    category: "耐打長青",
    repulsion: 7,
    durability: 9,
    sound: 7,
    colors: ["純白", "黃色", "藍色", "黑色"],
    desc: "日製粗線徑耐久款，擊球回饋柔和不震手",
  },
  {
    id: "kz-z69t",
    brand: "Kizuna",
    name: "Kizuna Z69T Titanium",
    gauge: "0.69 mm",
    category: "耐打長青",
    repulsion: 8,
    durability: 10,
    sound: 8,
    colors: ["純白", "黃色", "紅色", "黑色"],
    desc: "鈦塗層強化重擊耐受度，適合高磅與大力量球友",
  },
  {
    id: "ln-n63",
    brand: "Li-Ning",
    name: "Li-Ning N63",
    gauge: "0.63 mm",
    category: "高彈極速",
    repulsion: 9,
    durability: 6,
    sound: 9,
    colors: ["純白", "黃色", "紅色"],
    desc: "持球感與金屬音表現均衡，網前控球細膩",
  },
  {
    id: "ln-n65",
    brand: "Li-Ning",
    name: "Li-Ning N65",
    gauge: "0.65 mm",
    category: "高彈極速",
    repulsion: 9,
    durability: 7,
    sound: 9,
    colors: ["象牙白", "螢光黃", "雅黑", "珊瑚藍", "活力粉", "螢光綠", "鑽石紫", "青果綠"],
    desc: "日製高強力尼龍芯層，指向性清晰且保磅穩定",
  },
  {
    id: "ln-n61",
    brand: "Li-Ning",
    name: "Li-Ning N61",
    gauge: "0.61 mm",
    category: "高彈極速",
    repulsion: 10,
    durability: 5,
    sound: 10,
    colors: ["純白", "黃色", "粉紅", "淺藍"],
    desc: "日製 0.61mm 超細編織層，出球直接且金屬音清脆",
  },
  {
    id: "ln-no5",
    brand: "Li-Ning",
    name: "Li-Ning 5號線 (No.5)",
    gauge: "0.69 mm",
    category: "耐打長青",
    repulsion: 8,
    durability: 9,
    sound: 7,
    colors: ["純白", "黃色", "紅色", "藍色"],
    desc: "0.69mm 兼顧耐打度與中段反彈力",
  },
  {
    id: "ln-no7",
    brand: "Li-Ning",
    name: "Li-Ning 7號線 (No.7)",
    gauge: "0.70 mm",
    category: "耐打長青",
    repulsion: 7,
    durability: 10,
    sound: 7,
    colors: ["純白", "黃色", "藍色", "黑色"],
    desc: "0.70mm 主打超耐打表現，適合高頻率訓練",
  },
  {
    id: "mz-msmooth-65r",
    brand: "Mizuno",
    name: "Mizuno M-SMOOTH 65R",
    gauge: "0.65 mm",
    category: "高彈極速",
    repulsion: 9,
    durability: 7,
    sound: 9,
    colors: ["純白", "黃色", "藍色", "橘色"],
    desc: "日製 M-SMOOTH 系列，主打快速回彈（Repulsion）",
  },
  {
    id: "mz-msmooth-65h",
    brand: "Mizuno",
    name: "Mizuno M-SMOOTH 65H",
    gauge: "0.65 mm",
    category: "硬彈進攻",
    repulsion: 9,
    durability: 7,
    sound: 9,
    colors: ["純白", "黃色", "紅色", "黑色"],
    desc: "日製 M-SMOOTH 硬感（Hard）調校，擊球回饋直接",
  },
  {
    id: "mz-msmooth-66h",
    brand: "Mizuno",
    name: "Mizuno M-SMOOTH 66H",
    gauge: "0.66 mm",
    category: "硬彈進攻",
    repulsion: 8,
    durability: 8,
    sound: 8,
    colors: ["純白", "黃色", "藍色", "黑色"],
    desc: "日製 0.66mm 硬打感設定，平衡出球爆發與耐打",
  },
  {
    id: "mz-msmooth-67s",
    brand: "Mizuno",
    name: "Mizuno M-SMOOTH 67S",
    gauge: "0.67 mm",
    category: "控球持球",
    repulsion: 8,
    durability: 8,
    sound: 7,
    colors: ["純白", "黃色", "淺藍"],
    desc: "日製 0.67mm 柔感（Soft）設定，包球緩衝舒適",
  },
  {
    id: "mz-msmooth-68s",
    brand: "Mizuno",
    name: "Mizuno M-SMOOTH 68S",
    gauge: "0.68 mm",
    category: "耐打長青",
    repulsion: 7,
    durability: 9,
    sound: 7,
    colors: ["純白", "黃色", "藍色"],
    desc: "日製 0.68mm 柔感耐久線，減震佳且壽命長",
  },
  {
    id: "mz-msmooth-64s",
    brand: "Mizuno",
    name: "Mizuno M-SMOOTH 64S",
    gauge: "0.64 mm",
    category: "高彈極速",
    repulsion: 9,
    durability: 6,
    sound: 9,
    colors: ["純白", "黃色", "粉紅"],
    desc: "日製 0.64mm 細線柔感設定，兼顧高彈與網前持球",
  },
  {
    id: "mz-mz66",
    brand: "Mizuno",
    name: "Mizuno MZ66 Power Max",
    gauge: "0.66 mm",
    category: "高彈極速",
    repulsion: 9,
    durability: 8,
    sound: 9,
    colors: ["純白", "珍珠藍", "螢光綠", "橘色", "黑色"],
    desc: "0.66mm 高強度多複絲內芯，高音清脆且耐打穩定",
  },
];

// ==================== 統一細線運動圖示元件 ====================
function IconRacket({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <ellipse cx="14.5" cy="9.5" rx="5.5" ry="7" transform="rotate(45 14.5 9.5)" />
      <path d="M9.5 14.5L4 20" />
      <path d="M3 19l2 2" />
      <path d="M12 7l5 5M14.5 5.5l4 4M10.5 9.5l4 4" strokeWidth="1.2" opacity="0.6" />
    </svg>
  );
}

function IconSearch({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

function IconScale({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3v18M4 7h16M6 7l-3 7h6l-3-7zm12 0l-3 7h6l-3-7z" />
    </svg>
  );
}

function IconSparkles({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
    </svg>
  );
}

function IconCheck({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconArrowRight({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function IconSliders({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="4" y1="6" x2="20" y2="6" />
      <circle cx="9" cy="6" r="2" fill="currentColor" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <circle cx="15" cy="12" r="2" fill="currentColor" />
      <line x1="4" y1="18" x2="20" y2="18" />
      <circle cx="11" cy="18" r="2" fill="currentColor" />
    </svg>
  );
}

// ==================== 統一規格拍框向量圖 ====================
function RacketBlueprint({accentColor = '#16382B', brand = 'Yonex', image, name} : { accentColor?: string; brand?: string; image?: string; name?: string }) {
  return (
    <div className="relative w-28 h-36 mx-auto flex items-center justify-center select-none z-0 min-h-0 max-h-full max-w-full overflow-hidden">
      {/* racket-stage-img */}
{image ? (
  <div className="racket-stage-box flex h-full w-full min-h-0 max-h-full max-w-full items-center justify-center overflow-hidden p-1.5">
    <img
      src={image}
      alt={name || ''}
      className="racket-stage-photo block h-full w-full max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-300"
      loading="lazy"
    />
  </div>
) : (
  <div className="flex h-full w-full min-h-0 max-h-full items-center justify-center text-xs font-medium text-slate-400">
    暫無實拍圖
  </div>
)}
      <span className="absolute bottom-0 right-0 text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 bg-white border border-slate-300 text-slate-800 rounded shadow-2xs">
        {brand}
      </span>
    </div>
  );
}

// ==================== 分段刻度條元件 ====================
function SegmentedMeter({
  label,
  value,
  max = 10,
  lowText,
  highText,
  accentClass = 'bg-emerald-700',
}: {
  label: string;
  value: number;
  max?: number;
  lowText: string;
  highText: string;
  accentClass?: string;
}) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center text-xs">
        <span className="font-bold text-slate-800">{label}</span>
        <span className="font-mono font-extrabold text-slate-900">
          {value} / {max}
        </span>
      </div>
      <div className="grid grid-cols-10 gap-1">
        {Array.from({ length: max }).map((_, idx) => (
          <div
            key={idx}
            className={`h-2 rounded-xs transition-all ${
              idx < value ? accentClass : 'bg-slate-200'
            }`}
          />
        ))}
      </div>
      <div className="flex justify-between text-[10px] font-medium text-slate-500">
        <span>{lowText}</span>
        <span>{highText}</span>
      </div>
    </div>
  );
}

export default function PaiMianV3Page() {
  const [activeTab, setActiveTab] = useState<'home' | 'match' | 'database' | 'compare' | 'wiki'>('home');
  const [detailRacket, setDetailRacket] = useState<RacketItem | null>(null);
  const [selectedDetailWeight, setSelectedDetailWeight] = useState<'3U' | '4U' | '5U'>('4U');

  // 比較清單初始歸零
  const [compareIds, setCompareIds] = useState<string[]>([]);

  // 裝備資料庫：頁內切換羽球拍 / 羽球線
  const [dbSubTab, setDbSubTab] = useState<'rackets' | 'strings'>('rackets');
  const [selectedBrand, setSelectedBrand] = useState<string>('ALL');
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [selectedStyle, setSelectedStyle] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [stringBrandFilter, setStringBrandFilter] = useState<string>('ALL');
  const [stringCategoryFilter, setStringCategoryFilter] = useState<string>('ALL');

  // 智慧選拍 6+2 互動問卷
  const [quizStep, setQuizStep] = useState<number>(1);
  const [answers, setAnswers] = useState({
    level: 'casual',
    scenario: 'doubles',
    playStyle: 'balanced',
    goal: 'balanced',
    painPoint: 'none',
    budget: 3500,
    brandPref: 'ALL',
    currentRacket: '',
  });
  const [aiLoading, setAiLoading] = useState(false);
  const [aiReviewText, setAiReviewText] = useState('');

  // 知識與情報 + 手感配置矩陣
  const [wikiSection, setWikiSection] = useState<'guide' | 'matrix' | 'news'>('guide');
  const [matrixRacketId, setMatrixRacketId] = useState<string>('yy-ax77p');
  const [matrixTension, setMatrixTension] = useState<number>(25);
  const [matrixStiffness, setMatrixStiffness] = useState<number>(6);

  // 規格勘誤 / 許願新增型號表單
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackType, setFeedbackType] = useState<'wish' | 'fix'>('wish');
  const [feedbackContent, setFeedbackContent] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const openRacketDetail = (racket: RacketItem) => {
    setDetailRacket(racket);
    setSelectedDetailWeight(racket.availableWeights[0]?.weight || '4U');
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const getMatchedResults = () => {
    const withinBudget = RACKETS_DB.filter((r) => r.priceMin <= answers.budget);
    const pool = withinBudget.length >= 3 ? withinBudget : RACKETS_DB;
    const budgetRelaxed = withinBudget.length < 3;

    const scored = pool.map((r) => {
      let score = 0;
      if (answers.level === 'beginner') {
        if (r.entryDifficulty === 1) score += 35;
        else if (r.entryDifficulty === 2) score += 15;
        else score -= 25;
      } else if (answers.level === 'casual') {
        if (r.entryDifficulty <= 2) score += 25;
        else if (r.entryDifficulty === 3) score += 10;
      } else if (answers.level === 'regular') {
        if (r.entryDifficulty === 3 || r.entryDifficulty === 4) score += 25;
      } else {
        if (r.entryDifficulty >= 4) score += 30;
      }

      if (answers.goal === 'power' && r.headHeavyScore >= 7) score += 30;
      if (answers.goal === 'speed' && r.style === 'Speed') score += 30;
      if (answers.goal === 'effortless' && r.stiffnessScore <= 4) score += 30;
      if (answers.goal === 'control' && r.style === 'Control') score += 30;
      if (answers.goal === 'balanced' && r.style === 'Balanced') score += 30;

      if (answers.playStyle === 'attack' && r.style === 'Attack') score += 25;
      if (answers.playStyle === 'speed' && r.style === 'Speed') score += 25;
      if (answers.playStyle === 'control' && r.style === 'Control') score += 25;
      if (answers.playStyle === 'balanced' && r.style === 'Balanced') score += 25;

      if (answers.painPoint === 'clear_hard' && r.stiffnessScore <= 5) score += 15;
      if (answers.painPoint === 'slow_swing' && r.headHeavyScore <= 5) score += 15;
      if (answers.painPoint === 'weak_smash' && r.headHeavyScore >= 7) score += 15;
      if (answers.painPoint === 'unstable' && r.frameType.includes('盒')) score += 15;

      if (answers.brandPref !== 'ALL' && r.brand === answers.brandPref) score += 15;

      return { racket: r, score };
    });

    scored.sort((a, b) => b.score - a.score);

    const primary = scored[0]?.racket || RACKETS_DB[0];
    const attackAlt =
      scored.find((s) => s.racket.id !== primary.id && s.racket.headHeavyScore >= 7)?.racket ||
      scored[1]?.racket ||
      RACKETS_DB[1];
    const agileAlt =
      scored.find((s) => s.racket.id !== primary.id && s.racket.id !== attackAlt.id)?.racket ||
      scored[2]?.racket ||
      RACKETS_DB[5];

    return { primary, attackAlt, agileAlt, budgetRelaxed };
  };

  const triggerAiCommentary = async (matched: { primary: RacketItem; attackAlt: RacketItem; agileAlt: RacketItem }) => {
    setAiLoading(true);
    setAiReviewText('');
    try {
      const prompt = `使用者程度:${answers.level}，賽制:${answers.scenario}，打法:${answers.playStyle}，改善目標:${answers.goal}，困擾:${answers.painPoint}，預算:${answers.budget}元。系統篩選出三支候選拍：首選「${matched.primary.brand} ${matched.primary.name}」、進攻替代「${matched.attackAlt.brand} ${matched.attackAlt.name}」、靈活替代「${matched.agileAlt.brand} ${matched.agileAlt.name}」。請以台灣專業穿線師與教練口吻，說明為何推薦這三支拍以及各自的取捨。`;
      const res = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playStyle: answers.playStyle,
          preferredWeight: '4U',
          budget: answers.budget,
          isBeginner: answers.level === 'beginner',
          userPrompt: prompt,
        }),
      });
      const data = await res.json();
      if (data.success && data.data?.detailed_review) {
        setAiReviewText(data.data.detailed_review);
      }
    } catch {
      // Fallback handled silently
    } finally {
      setAiLoading(false);
    }
  };

  const handleSelectOption = (key: keyof typeof answers, val: any, nextStep: number) => {
    const next = { ...answers, [key]: val };
    setAnswers(next);
    setQuizStep(nextStep);
    if (nextStep === 8) {
      const matched = getMatchedResults();
      triggerAiCommentary(matched);
    }
  };

  const featuredHomeRackets = [
    RACKETS_DB.find((r) => r.id === 'yy-ax77p')!,
    RACKETS_DB.find((r) => r.id === 'vic-ars100x')!,
    RACKETS_DB.find((r) => r.id === 'ln-axforce80')!,
    RACKETS_DB.find((r) => r.id === 'vic-tk9500')!,
  ];

  const filteredRackets = RACKETS_DB.filter((r) => {
    const matchBrand = selectedBrand === 'ALL' || r.brand === selectedBrand;
    const matchLevel = selectedLevel === 'ALL' || r.level === selectedLevel;
    const matchStyle = selectedStyle === 'ALL' || r.style === selectedStyle;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.brand.toLowerCase().includes(q) ||
      r.series.toLowerCase().includes(q) ||
      r.styleTag.includes(q);
    return matchBrand && matchLevel && matchStyle && matchSearch;
  });

  const filteredStrings = STRINGS_DB.filter((s) => {
    const matchBrand = stringBrandFilter === 'ALL' || s.brand === stringBrandFilter;
    const matchCat = stringCategoryFilter === 'ALL' || s.category === stringCategoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch = !q || s.name.toLowerCase().includes(q) || s.brand.toLowerCase().includes(q);
    return matchBrand && matchCat && matchSearch;
  });

  const comparedRackets = compareIds
    .map((id) => RACKETS_DB.find((r) => r.id === id))
    .filter((r): r is RacketItem => Boolean(r));

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F4F6F5] text-slate-900 pb-20">
      {/* 頂部導覽列 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-6xl mx-auto px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-2.5 text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-800 text-white flex items-center justify-center shadow-xs group-hover:bg-emerald-700 transition">
              <IconRacket className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                拍面 <span className="text-xs font-mono font-bold text-emerald-700 tracking-widest ml-1">PAIMIAN</span>
              </div>
              <div className="text-[10px] font-semibold text-slate-500 tracking-wider mt-0.5">BADMINTON GEAR LAB</div>
            </div>
          </button>

          <nav className="flex items-center space-x-1 sm:space-x-5 text-sm font-bold overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {[
              { id: 'home', label: '首頁' },
              { id: 'match', label: '智慧選拍' },
              { id: 'database', label: '裝備資料庫' },
              { id: 'compare', label: '球拍比較' },
              { id: 'wiki', label: '知識與情報' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap flex items-center space-x-1.5 ${
                  activeTab === item.id
                    ? 'text-emerald-900 font-extrabold bg-emerald-100/80'
                    : 'text-slate-700 hover:text-emerald-800 hover:bg-slate-100'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'compare' && compareIds.length > 0 && (
                  <span className="relative z-20 inline-flex shrink-0 items-center whitespace-nowrap rounded-md border border-[#8EC2A9] bg-[#E6F4EC] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#0F3526]">
                    {compareIds.length}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* 主要內容區 */}
      <main className="max-w-6xl mx-auto px-5 py-8 sm:py-12 flex-1 w-full">
        {/* ==================== 1. 首頁 ==================== */}
        {activeTab === 'home' && (
          <div className="space-y-14">
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm">
              {/* 左欄 */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  <span>台灣羽球裝備量化評分與智慧選拍</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
                  下一支球拍，<br />
                  從了解自己開始。
                </h1>

                <p className="text-slate-700 text-base leading-relaxed max-w-xl">
                  整合台灣主流品牌實戰規格與量化評分。不懂中桿與平衡點也能透過 6 題快速測驗找到方向；進階球友可直接搜尋比較世代差異與配線配置。
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    onClick={() => {
                      setQuizStep(1);
                      setActiveTab('match');
                    }}
                    className="px-7 py-4 bg-emerald-800 text-white font-bold rounded-xl hover:bg-emerald-700 transition shadow-sm flex items-center justify-center space-x-2 text-sm sm:text-base"
                  >
                    <IconSparkles className="w-4 h-4 text-amber-300" />
                    <span>1 分鐘測出命定球拍（6 題）</span>
                    <IconArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="pt-2 max-w-lg">
                  <div className="text-xs font-bold text-slate-600 mb-1.5">
                    已鎖定目標型號？直接搜尋規格與台灣參考空拍價
                  </div>
                  <div className="relative flex items-center">
                    <IconSearch className="w-4 h-4 text-slate-500 absolute left-3.5" />
                    <input
                      type="text"
                      placeholder="輸入型號、品牌或打法（如：77 Pro、神速 100X、雷霆 80）..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          setDbSubTab('rackets');
                          setActiveTab('database');
                        }
                      }}
                      className="w-full pl-10 pr-24 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-emerald-700 outline-none transition"
                    />
                    <button
                      onClick={() => {
                        setDbSubTab('rackets');
                        setActiveTab('database');
                      }}
                      className="absolute right-1.5 px-3.5 py-1.5 bg-emerald-800 text-white text-xs font-bold rounded-lg hover:bg-emerald-700 transition"
                    >
                      查詢規格
                    </button>
                  </div>
                </div>
              </div>

              {/* 右欄：亮色高對比推薦結果預覽卡（徹底消除黑底看不清） */}
              <div className="lg:col-span-5">
                <div className="bg-emerald-50/70 text-slate-900 rounded-2xl p-6 shadow-sm border-2 border-emerald-200 space-y-5">
                  <div className="flex justify-between items-center border-b border-emerald-200/80 pb-3">
                    <span className="text-[11px] font-mono font-bold tracking-widest text-emerald-800 uppercase">
                      MATCH PREVIEW
                    </span>
                    <span className="px-2.5 py-0.5 bg-emerald-800 text-white text-xs font-extrabold rounded-full">
                      推薦結果預覽 · 契合度 94%
                    </span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-24 h-28 bg-white rounded-xl p-2 border border-emerald-100 flex items-center justify-center shrink-0">
                      <RacketBlueprint accentColor="#E11D48" brand="Yonex" image={RACKETS_DB[0]?.image} name={RACKETS_DB[0]?.name} />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-extrabold text-emerald-800">首選全能進攻拍</span>
                      <h3 className="text-xl font-extrabold tracking-tight text-slate-900 leading-snug">
                        Yonex Astrox 77 Pro
                      </h3>
                      <div className="flex items-center space-x-2 text-xs text-slate-700 font-semibold">
                        <span className="px-2 py-0.5 bg-white border border-slate-200 rounded font-mono">4U / G5</span>
                        <span>2022 二代 Pro</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 bg-white p-3.5 rounded-xl border border-emerald-200/80 text-xs">
                    {[
                      { name: '進攻下壓', score: 8 },
                      { name: '揮拍速度', score: 7 },
                      { name: '好上手度', score: 8 },
                      { name: '中桿硬度', score: 6 },
                    ].map((stat) => (
                      <div key={stat.name} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-slate-700">{stat.name}</span>
                          <span className="font-mono font-extrabold text-emerald-800">{stat.score}/10</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div style={{ width: `${stat.score * 10}%` }} className="h-full bg-emerald-700" />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center bg-white px-3.5 py-2.5 rounded-xl border border-emerald-200/80 text-xs">
                    <div>
                      <span className="text-slate-500 block text-[11px] font-medium">建議搭線與磅數</span>
                      <span className="font-extrabold text-slate-900">Yonex BG-80 / 25 lbs</span>
                    </div>
                    <button
                      onClick={() => openRacketDetail(RACKETS_DB[0])}
                      className="text-xs font-extrabold text-emerald-800 hover:underline flex items-center space-x-1"
                    >
                      <span>看此拍詳情</span>
                      <IconArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 首頁精選代表拍 */}
            <section className="space-y-5">
              <div className="flex flex-wrap justify-between items-end gap-2">
                <div>
                  <span className="text-[11px] font-mono font-bold text-emerald-800 uppercase tracking-widest">
                    FEATURED LINEUP
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900">四大定位代表球拍一覽</h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    涵蓋新手入門、速度平抽、攻守均衡與重殺進攻，點擊卡片查看完整分層規格
                  </p>
                </div>
                <button
                  onClick={() => {
                    setDbSubTab('rackets');
                    setActiveTab('database');
                  }}
                  className="text-sm font-extrabold text-emerald-800 hover:underline flex items-center space-x-1"
                >
                  <span>進入完整裝備資料庫 ({RACKETS_DB.length} 支)</span>
                  <IconArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {featuredHomeRackets.map((racket) => {
                  const isCompared = compareIds.includes(racket.id);
                  return (
                    <div
                      key={racket.id}
                      className="bg-white rounded-xl border border-slate-200 hover:border-emerald-700 transition shadow-xs flex flex-col justify-between overflow-hidden"
                    >
                      <div onClick={() => openRacketDetail(racket)} className="cursor-pointer">
                        <div className="bg-slate-50 p-4 border-b border-slate-100 relative">
                          <div className="flex justify-between items-center mb-2">
                            <span className="relative z-20 inline-flex shrink-0 items-center whitespace-nowrap rounded-md border border-[#8EC2A9] bg-[#E6F4EC] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#0F3526]">
                              {racket.styleTag}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-600">{racket.generation}</span>
                          </div>
                          <RacketBlueprint accentColor={racket.accentColor} brand={racket.brand} image={racket.image} name={racket.name} />
                        </div>

                        <div className="p-4 space-y-3">
                          <div>
                            <div className="text-xs text-slate-600 font-semibold">{racket.levelTag}</div>
                            <h3 className="font-extrabold text-base text-slate-900 line-clamp-1">{racket.name}</h3>
                          </div>

                          <div className="space-y-2.5 pt-1">
                            <SegmentedMeter
                              label="中桿硬度"
                              value={racket.stiffnessScore}
                              lowText="偏軟"
                              highText="特硬"
                              accentClass="bg-emerald-700"
                            />
                            <SegmentedMeter
                              label="頭重感"
                              value={racket.headHeavyScore}
                              lowText="頭輕"
                              highText="極頭重"
                              accentClass="bg-amber-600"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="px-4 pb-4 pt-2 border-t border-slate-100 space-y-2.5">
                        <div className="flex justify-between items-baseline">
                          <span className="text-xs text-slate-600">參考空拍價</span>
                          <span className="text-xs font-extrabold text-slate-900">{racket.priceRange}</span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => openRacketDetail(racket)}
                            className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold rounded-lg transition"
                          >
                            規格詳情
                          </button>
                          <button
                            onClick={() => toggleCompare(racket.id)}
                            className={`px-3 py-2 text-xs font-bold rounded-lg border transition ${
                              isCompared
                                ? 'bg-emerald-800 text-white border-emerald-800'
                                : 'bg-white text-slate-800 border-slate-300 hover:border-emerald-700'
                            }`}
                          >
                            {isCompared ? '已加入' : '+ 比較'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ==================== 2. 智慧選拍 ==================== */}
        {activeTab === 'match' && (
          <div className="max-w-3xl mx-auto">
            {quizStep <= 7 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                    <span className="text-emerald-800 font-mono tracking-widest uppercase">1-MINUTE SMART MATCH</span>
                    <span>
                      {quizStep <= 6 ? `核心問卷：第 ${quizStep} 題 / 共 6 題` : '進階選填（可略過直接看結果）'}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${Math.min(100, (quizStep / 7) * 100)}%` }}
                      className="h-full bg-emerald-700 transition-all duration-300"
                    />
                  </div>
                </div>

                {quizStep === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">Q1. 你目前的羽球程度？</h2>
                      <p className="text-sm text-slate-600 mt-1">系統將依此設定「上手門檻（1–5 級）」上限，避開難以駕馭的硬桿拍。</p>
                    </div>
                    <div className="space-y-3">
                      {[
                        { val: 'beginner', title: '剛開始接觸', desc: '還在熟悉握拍、發球與基本高遠球動作' },
                        { val: 'casual', title: '偶爾打球', desc: '以休閒運動為主，能穩定來回對打' },
                        { val: 'regular', title: '固定打球', desc: '每週固定約球，已有自己的雙打或單打習慣' },
                        { val: 'competitive', title: '有系統訓練或比賽經驗', desc: '校隊、系隊或常參加分級賽，具備完整小臂鞭甩發力' },
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          onClick={() => handleSelectOption('level', opt.val, 2)}
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-emerald-700 hover:bg-emerald-50/30 text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-slate-900">{opt.title}</div>
                            <div className="text-xs text-slate-600 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-800" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">Q2. 最常打哪一種賽制情境？</h2>
                      <p className="text-sm text-slate-600 mt-1">雙打注重連續揮速與平抽，單打注重拍頭慣性與拉吊控制。</p>
                    </div>
                    <div className="space-y-3">
                      {[
                        { val: 'doubles', title: '雙打為主', desc: '節奏快，重視前場封網、平抽快擋與後場輪轉' },
                        { val: 'singles', title: '單打為主', desc: '重視高遠球深度、四方球拉吊與一拍重殺' },
                        { val: 'both', title: '單打與雙打都會打', desc: '需要全能適應性佳的配置' },
                        { val: 'unsure', title: '不確定 / 隨意輪轉', desc: '以輕鬆運動流汗為主' },
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          onClick={() => handleSelectOption('scenario', opt.val, 3)}
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-emerald-700 hover:bg-emerald-50/30 text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-slate-900">{opt.title}</div>
                            <div className="text-xs text-slate-600 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-800" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">Q3. 你偏好的打法節奏？</h2>
                      <p className="text-sm text-slate-600 mt-1">如果不確定，選擇「不確定」將為你優先挑選均衡容錯高的款式。</p>
                    </div>
                    <div className="space-y-3">
                      {[
                        { val: 'attack', title: '強力進攻型', desc: '喜歡後場起跳殺球、連續下壓得分' },
                        { val: 'speed', title: '快速平抽防守型', desc: '喜歡快速連續回球、擋殺反擊與前場搶點' },
                        { val: 'balanced', title: '攻守均衡型', desc: '進攻與防守並重，隨場上機會切換節奏' },
                        { val: 'control', title: '控球落點型', desc: '擅長網前搓放、切球吊球與精準調動對手' },
                        { val: 'unsure', title: '不確定 / 還在摸索', desc: '希望先找一支各方面表現穩定的標準拍' },
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          onClick={() => handleSelectOption('playStyle', opt.val, 4)}
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-emerald-700 hover:bg-emerald-50/30 text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-slate-900">{opt.title}</div>
                            <div className="text-xs text-slate-600 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-800" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 4 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">Q4. 換拍最希望獲得什麼提升？</h2>
                      <p className="text-sm text-slate-600 mt-1">此項將決定「硬度、頭重感與框型」的優先權重。</p>
                    </div>
                    <div className="space-y-3">
                      {[
                        { val: 'effortless', title: '打得更省力好借力', desc: '希望高遠球輕鬆到位，連續揮拍不吃力' },
                        { val: 'power', title: '更有進攻下壓威力', desc: '希望殺球球質更沉重、更有穿透力' },
                        { val: 'speed', title: '揮拍出拍速度更快', desc: '希望平抽擋與被動防守轉換更敏捷' },
                        { val: 'control', title: '擊球落點更好控制', desc: '希望拍面更穩定，切球與網前手感更清晰' },
                        { val: 'balanced', title: '整體手感全面均衡', desc: '沒有單一極端需求，希望整體好適應' },
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          onClick={() => handleSelectOption('goal', opt.val, 5)}
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-emerald-700 hover:bg-emerald-50/30 text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-slate-900">{opt.title}</div>
                            <div className="text-xs text-slate-600 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-800" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 5 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">Q5. 目前打球最常遇到的困擾？</h2>
                      <p className="text-sm text-slate-600 mt-1">系統將根據痛點自動過濾不適合的配重與中桿。</p>
                    </div>
                    <div className="space-y-3">
                      {[
                        { val: 'clear_hard', title: '後場高遠球常打不到底線、覺得費力', desc: '優先篩選彈性中桿與寬甜區拍款' },
                        { val: 'slow_swing', title: '雙打平抽時覺得揮拍太慢、跟不上節奏', desc: '避開高頭重拍，優先推薦破風框與均衡配重' },
                        { val: 'weak_smash', title: '殺球感覺飄飄的、壓不下去', desc: '適度提高頭重感與拍框穩定度權重' },
                        { val: 'unstable', title: '非甜區擊球時拍面容易晃動不穩', desc: '優先考量盒型抗扭穩定框結構' },
                        { val: 'none', title: '沒有明顯困擾', desc: '目前打球順暢，正常升級添購新拍' },
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          onClick={() => handleSelectOption('painPoint', opt.val, 6)}
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-emerald-700 hover:bg-emerald-50/30 text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-slate-900">{opt.title}</div>
                            <div className="text-xs text-slate-600 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-800" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 6 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">Q6. 台灣參考空拍預算範圍（不含穿線）？</h2>
                      <p className="text-sm text-slate-600 mt-1">以台灣實體店常見空拍實售價區間作為篩選基準。</p>
                    </div>
                    <div className="space-y-3">
                      {[
                        { val: 1600, title: 'NT$ 1,600 以下（平價入門）', desc: '耐打好上手、無預算壓力的第一支全碳纖維拍' },
                        { val: 3500, title: 'NT$ 1,600 - 3,500（中階高 CP 值）', desc: '具備進階碳纖維與破風/盒型結構，社團主力首選' },
                        { val: 6000, title: 'NT$ 3,600 - 6,000（高階旗艦）', desc: '各大品牌頂級科技與職業選手同款規格' },
                        { val: 99999, title: '不限預算', desc: '從全資料庫中直接依據打法適配度排序' },
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          onClick={() => handleSelectOption('budget', opt.val, 7)}
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-emerald-700 hover:bg-emerald-50/30 text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-slate-900">{opt.title}</div>
                            <div className="text-xs text-slate-600 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-800" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 7 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">進階選填（可略過直接看結果）</h2>
                      <p className="text-sm text-slate-600 mt-1">若有偏好品牌可做同分排序加分，預設則進行跨品牌客觀比較。</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-800 mb-2">Q7. 品牌偏好</label>
                        <div className="flex flex-wrap gap-2">
                          {['ALL', 'Yonex', 'VICTOR', 'Li-Ning', 'Fleet', 'JNICE', 'MMOA'].map((b) => (
                            <button
                              key={b}
                              onClick={() => setAnswers({ ...answers, brandPref: b })}
                              className={`px-3.5 py-2 text-xs font-bold rounded-lg border transition ${
                                answers.brandPref === b
                                  ? 'bg-emerald-800 text-white border-emerald-800'
                                  : 'bg-white text-slate-800 border-slate-300'
                              }`}
                            >
                              {b === 'ALL' ? '跨品牌客觀比較' : b}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-slate-800 mb-2">Q8. 目前現役球拍（選填）</label>
                        <input
                          type="text"
                          placeholder="例如：Victor TK-9500，希望下一支揮速再快一點..."
                          value={answers.currentRacket}
                          onChange={(e) => setAnswers({ ...answers, currentRacket: e.target.value })}
                          className="w-full p-3 border border-slate-300 rounded-xl text-sm text-slate-900"
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectOption('brandPref', answers.brandPref, 8)}
                      className="w-full py-4 bg-emerald-800 text-white font-bold rounded-xl hover:bg-emerald-700 transition shadow-sm"
                    >
                      完成並查看 3 支推薦方向 →
                    </button>
                  </div>
                )}

                {quizStep > 1 && (
                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                    <button onClick={() => setQuizStep(quizStep - 1)} className="font-bold text-slate-600 hover:text-emerald-800">
                      ← 返回上一題
                    </button>
                    {quizStep === 7 && (
                      <button
                        onClick={() => handleSelectOption('brandPref', 'ALL', 8)}
                        className="font-bold text-emerald-800 hover:underline"
                      >
                        略過選填，直接看推薦 →
                      </button>
                    )}
                  </div>
                )}
              </div>
            ) : (
              (() => {
                const matched = getMatchedResults();
                const candidates = [
                  { tag: '首選推薦方向', badge: 'bg-emerald-800 text-white', item: matched.primary },
                  { tag: '偏向進攻的選擇', badge: 'bg-amber-700 text-white', item: matched.attackAlt },
                  { tag: '偏向靈活的選擇', badge: 'bg-sky-800 text-white', item: matched.agileAlt },
                ];

                return (
                  <div className="space-y-8">
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <span className="text-xs font-mono font-bold text-emerald-800 uppercase tracking-widest">
                          RECOMMENDATION RESULT
                        </span>
                        <button onClick={() => setQuizStep(1)} className="text-xs font-bold text-slate-600 hover:text-emerald-800 underline">
                          重新作答問卷
                        </button>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                            為你篩選出 3 個最適合探索的方向
                          </h2>
                          <p className="text-xs text-slate-600 mt-1">
                            依預算篩選並結合量化硬度/頭重評分排序，可直接一鍵送入比較表並排對照。
                          </p>
                        </div>

                        <button
                          onClick={() => {
                            setCompareIds([matched.primary.id, matched.attackAlt.id, matched.agileAlt.id]);
                            setActiveTab('compare');
                          }}
                          className="px-5 py-3 bg-emerald-800 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition shadow-sm flex items-center space-x-2 shrink-0"
                        >
                          <IconScale className="w-4 h-4 text-amber-300" />
                          <span>一鍵全部加入比較並前往對照</span>
                        </button>
                      </div>

                      {matched.budgetRelaxed && (
                        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950 font-medium">
                          提示：在嚴格預算內的款式較少，系統已一併納入相近價位帶的高性價比型號供參考。
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {candidates.map((c, idx) => (
                        <div
                          key={idx}
                          className={`bg-white rounded-2xl border-2 p-5 shadow-sm flex flex-col justify-between space-y-4 ${
                            idx === 0 ? 'border-emerald-700' : 'border-slate-200'
                          }`}
                        >
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${c.badge}`}>
                                {c.tag}
                              </span>
                              <span className="text-xs font-semibold text-slate-600">{c.item.generation}</span>
                            </div>

                            <div className="bg-slate-50 rounded-xl p-3">
                              <RacketBlueprint accentColor={c.item.accentColor} brand={c.item.brand} image={c.item.image} name={c.item.name} />
                            </div>

                            <div>
                              <h3 className="text-lg font-extrabold text-slate-900">{c.item.name}</h3>
                              <p className="text-xs font-bold text-slate-700 mt-0.5">參考空拍價：{c.item.priceRange}</p>
                            </div>

                            <div className="space-y-2 pt-1">
                              <SegmentedMeter label="中桿硬度" value={c.item.stiffnessScore} lowText="偏軟" highText="特硬" />
                              <SegmentedMeter label="頭重感" value={c.item.headHeavyScore} lowText="頭輕" highText="極頭重" accentClass="bg-amber-600" />
                            </div>

                            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                              <div className="font-bold text-emerald-900">建議搭線配置：</div>
                              <div className="text-slate-800 font-semibold">
                                {c.item.stringPairings[0]?.stringName} ({c.item.stringPairings[0]?.tension})
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-2">
                            <button
                              onClick={() => openRacketDetail(c.item)}
                              className="flex-1 py-2.5 bg-emerald-800 text-white text-xs font-bold rounded-xl hover:bg-emerald-700"
                            >
                              查看單品詳情
                            </button>
                            <button
                              onClick={() => toggleCompare(c.item.id)}
                              className={`px-3 py-2.5 text-xs font-bold rounded-xl border ${
                                compareIds.includes(c.item.id)
                                  ? 'bg-amber-100 border-amber-400 text-amber-950'
                                  : 'border-slate-300 text-slate-800 hover:bg-slate-50'
                              }`}
                            >
                              {compareIds.includes(c.item.id) ? '已加入' : '+ 比較'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2 shadow-sm">
                      <div className="flex items-center space-x-2 text-sm font-extrabold text-slate-900">
                        <IconSparkles className="w-4 h-4 text-emerald-700" />
                        <span>AI 穿線師與教練選拍解析</span>
                      </div>
                      {aiLoading ? (
                        <p className="text-xs text-slate-600 animate-pulse">正在生成針對你打法與困擾的取捨建議...</p>
                      ) : (
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                          {aiReviewText ||
                            `以上三支候選球拍已依照你的程度（上手門檻限制）與預算範圍篩選。建議點擊「一鍵全部加入比較」，從中桿硬度刻度與頭重感差距決定最順手的一支。`}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* ==================== 3. 裝備資料庫 ==================== */}
        {activeTab === 'database' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-end gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-emerald-800 uppercase tracking-widest">
                  EQUIPMENT DATABASE
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900">裝備規格資料庫</h2>
                <p className="text-xs text-slate-600 mt-1">
                  頁內即時切換羽球拍與七大品牌羽球線；所有拍款皆採用平台統一量化評分（1–10 級）。
                </p>
              </div>

              <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">
                <button
                  onClick={() => setDbSubTab('rackets')}
                  className={`px-5 py-2 text-xs font-extrabold rounded-lg transition ${
                    dbSubTab === 'rackets' ? 'bg-emerald-800 text-white' : 'text-slate-700 hover:text-emerald-800'
                  }`}
                >
                  羽球拍資料庫 ({RACKETS_DB.length})
                </button>
                <button
                  onClick={() => setDbSubTab('strings')}
                  className={`px-5 py-2 text-xs font-extrabold rounded-lg transition ${
                    dbSubTab === 'strings' ? 'bg-emerald-800 text-white' : 'text-slate-700 hover:text-emerald-800'
                  }`}
                >
                  羽球線色彩圖鑑 ({STRINGS_DB.length})
                </button>
              </div>
            </div>

            {dbSubTab === 'rackets' ? (
              <>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4 shadow-2xs">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-xs font-bold text-slate-700 mr-1">品牌：</span>
                    {['ALL', 'Yonex', 'VICTOR', 'Li-Ning', 'Fleet', 'JNICE', 'MMOA'].map((b) => (
                      <button
                        key={b}
                        onClick={() => setSelectedBrand(b)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                          selectedBrand === b ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                        }`}
                      >
                        {b === 'ALL' ? '全部品牌' : b}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 items-center pt-3 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-700 mr-1">級別：</span>
                    {[
                      { id: 'ALL', label: '全部級別' },
                      { id: 'ENTRY', label: '平價入門' },
                      { id: 'MID', label: '中階進階' },
                      { id: 'PRO', label: '高階旗艦' },
                    ].map((lvl) => (
                      <button
                        key={lvl.id}
                        onClick={() => setSelectedLevel(lvl.id)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                          selectedLevel === lvl.id ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                        }`}
                      >
                        {lvl.label}
                      </button>
                    ))}

                    <span className="text-xs font-bold text-slate-700 ml-2 mr-1">定位：</span>
                    {[
                      { id: 'ALL', label: '全部' },
                      { id: 'Attack', label: '進攻' },
                      { id: 'Speed', label: '速度' },
                      { id: 'Balanced', label: '均衡' },
                      { id: 'Control', label: '控球' },
                    ].map((st) => (
                      <button
                        key={st.id}
                        onClick={() => setSelectedStyle(st.id)}
                        className={`px-2.5 py-1.5 text-xs font-bold rounded-lg transition ${
                          selectedStyle === st.id ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}

                    <div className="relative ml-auto w-full sm:w-56">
                      <IconSearch className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="搜尋型號或系列..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-900"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRackets.map((racket) => {
                    const isCompared = compareIds.includes(racket.id);
                    return (
                      <div
                        key={racket.id}
                        className="bg-white rounded-2xl border border-slate-200 hover:border-emerald-700 transition shadow-2xs flex flex-col justify-between overflow-hidden"
                      >
                        <div onClick={() => openRacketDetail(racket)} className="cursor-pointer">
                          <div className="bg-slate-50 p-5 border-b border-slate-100">
                            <div className="flex justify-between items-center mb-2">
                              <span className="relative z-20 inline-flex shrink-0 items-center whitespace-nowrap rounded-md border border-[#8EC2A9] bg-[#E6F4EC] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#0F3526]">
                                {racket.styleTag}
                              </span>
                              <span className="text-xs font-semibold text-slate-600">{racket.generation}</span>
                            </div>
                            <RacketBlueprint accentColor={racket.accentColor} brand={racket.brand} image={racket.image} name={racket.name} />
                          </div>

                          <div className="p-5 space-y-4">
                            <div className="flex justify-between items-start gap-2">
                              <div>
                                <div className="text-xs font-semibold text-slate-600">
                                  {racket.series} · {racket.levelTag}
                                </div>
                                <h3 className="text-lg font-extrabold text-slate-900">{racket.name}</h3>
                              </div>
                              <div className="flex gap-1 shrink-0">
                                {racket.availableWeights.map((w) => (
                                  <span key={w.weight} className="px-2 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-xs font-bold text-slate-800">
                                    {w.weight}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-2.5">
                              <SegmentedMeter
                                label="中桿硬度"
                                value={racket.stiffnessScore}
                                lowText="軟彈好借力"
                                highText="特硬直接"
                              />
                              <SegmentedMeter
                                label="頭重感"
                                value={racket.headHeavyScore}
                                lowText="頭輕靈活"
                                highText="極頭重下壓"
                                accentClass="bg-amber-600"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="px-5 pb-5 pt-3 border-t border-slate-100 space-y-3">
                          <div className="flex justify-between items-baseline">
                            <span className="text-xs text-slate-600">台灣參考空拍價</span>
                            <span className="text-sm font-extrabold text-slate-900">{racket.priceRange}</span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => openRacketDetail(racket)}
                              className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold rounded-xl transition"
                            >
                              查看完整規格與替代拍
                            </button>
                            <button
                              onClick={() => toggleCompare(racket.id)}
                              className={`px-3.5 py-2.5 text-xs font-bold rounded-xl border transition flex items-center space-x-1 ${
                                isCompared
                                  ? 'bg-emerald-800 text-white border-emerald-800'
                                  : 'bg-white text-slate-800 border-slate-300 hover:border-emerald-700'
                              }`}
                            >
                              {isCompared ? <IconCheck className="w-3.5 h-3.5" /> : null}
                              <span>{isCompared ? '已加入' : '+ 加入比較'}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-2xs">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-xs font-bold text-slate-700 mr-1">品牌：</span>
                    {['ALL', 'Yonex', 'VICTOR', 'Kizuna', 'Gosen', 'Li-Ning', 'Mizuno', 'Kawasaki'].map((b) => (
                      <button
                        key={b}
                        onClick={() => setStringBrandFilter(b)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                          stringBrandFilter === b ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                        }`}
                      >
                        {b === 'ALL' ? '全部品牌' : b}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 items-center pt-2 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-700 mr-1">特性：</span>
                    {['ALL', '高彈極速', '硬彈進攻', '控球持球', '耐打長青'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setStringCategoryFilter(cat)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                          stringCategoryFilter === cat ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                        }`}
                      >
                        {cat === 'ALL' ? '全部特性' : cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredStrings.map((s) => (
                    <div key={s.id} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-2xs">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs font-bold text-amber-800">{s.brand} · {s.category}</span>
                          <h3 className="text-lg font-extrabold text-slate-900">{s.name}</h3>
                        </div>
                        <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg font-mono text-xs font-bold text-slate-800">
                          {s.gauge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">{s.desc}</p>
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        <div className="bg-slate-50 p-2 rounded-lg text-center border border-slate-100">
                          <div className="text-[11px] font-semibold text-slate-600">回彈速度</div>
                          <div className="font-mono font-extrabold text-sm text-emerald-800">{s.repulsion}/10</div>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-lg text-center border border-slate-100">
                          <div className="text-[11px] font-semibold text-slate-600">擊球音效</div>
                          <div className="font-mono font-extrabold text-sm text-emerald-800">{s.sound}/10</div>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-lg text-center border border-slate-100">
                          <div className="text-[11px] font-semibold text-slate-600">耐磨程度</div>
                          <div className="font-mono font-extrabold text-sm text-emerald-800">{s.durability}/10</div>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-slate-100">
                        <span className="text-xs font-bold text-slate-700 block mb-1.5">可選配色：</span>
                        <div className="flex flex-wrap gap-1.5">
                          {s.colors.map((_swatchRaw: unknown, _swatchIdx: number) => {
  const _swatch = resolvePaimianSwatch(_swatchRaw);
  return (
    <span key={`${_swatch.label}-${_swatch.hex}-${_swatchIdx}`} data-paimian-color-label="1" className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium leading-none text-slate-800">
      <span className="whitespace-nowrap">{_swatch.label}</span>
      <span className="inline-block h-3.5 w-3.5 shrink-0 rounded-[3px] border border-slate-400/80" style={{ backgroundColor: _swatch.hex }} aria-label={_swatch.label} />
    </span>
  );
})}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== 4. 球拍比較（強化中桿、頭重、上手清晰度） ==================== */}
        {activeTab === 'compare' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-end gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-emerald-800 uppercase tracking-widest">
                  SPECIFICATION COMPARISON
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900">球拍規格並排比較與差異分析</h2>
                <p className="text-xs text-slate-600 mt-1">
                  自動高亮標示各項量化指標最高值，協助你在最後 2–3 支候選拍之間做出決定。
                </p>
              </div>
              {comparedRackets.length > 0 && (
                <button
                  onClick={() => setCompareIds([])}
                  className="text-xs font-bold text-red-600 hover:underline"
                >
                  清空比較清單
                </button>
              )}
            </div>

            {comparedRackets.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-5 shadow-2xs">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 mx-auto flex items-center justify-center">
                  <IconScale className="w-6 h-6" />
                </div>
                <div className="max-w-md mx-auto space-y-1.5">
                  <h3 className="text-lg font-extrabold text-slate-900">目前尚未加入任何球拍</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    你可以先到「裝備資料庫」或「智慧選拍」點擊「+ 加入比較」，或直接載入下方熱門對比範本體驗功能：
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    onClick={() => setCompareIds(['yy-ax77p', 'vic-ars90k2', 'ln-axforce80'])}
                    className="px-5 py-3 bg-emerald-800 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition shadow-2xs"
                  >
                    載入範本：三大品牌全能進攻旗艦對決 (77 Pro vs 90K II vs 雷霆 80)
                  </button>
                  <button
                    onClick={() => setCompareIds(['yy-arc7p', 'vic-tk9500', 'jnc-wind2000'])}
                    className="px-5 py-3 bg-white border border-slate-300 text-slate-800 text-xs font-bold rounded-xl hover:border-emerald-700 transition"
                  >
                    載入範本：千元入門神拍三強比較
                  </button>
                </div>
              </div>
            ) : (
              (() => {
                const maxStiff = Math.max(...comparedRackets.map((r) => r.stiffnessScore));
                const maxHead = Math.max(...comparedRackets.map((r) => r.headHeavyScore));
                const minPrice = Math.min(...comparedRackets.map((r) => r.priceMin));
                const maxPrice = Math.max(...comparedRackets.map((r) => r.priceMin));

                return (
                  <div className="space-y-6">
                    {comparedRackets.length >= 2 && (
                      <div className="bg-emerald-50 border-2 border-emerald-200 text-slate-900 p-5 rounded-2xl flex flex-wrap gap-4 items-center justify-between text-xs">
                        <div className="space-y-1">
                          <span className="text-emerald-800 font-mono font-extrabold uppercase">AUTO DIFF INSIGHT</span>
                          <div className="text-sm font-bold text-slate-900">
                            目前比較中，空拍起跳價差約{' '}
                            <span className="text-emerald-800 font-mono font-extrabold">
                              NT$ {(maxPrice - minPrice).toLocaleString()}
                            </span>
                            ；中桿最硬為{' '}
                            <span className="underline text-emerald-900">
                              {comparedRackets.find((r) => r.stiffnessScore === maxStiff)?.name}
                            </span>
                            （{maxStiff}/10）。
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveTab('database')}
                          className="px-4 py-2 bg-emerald-800 text-white hover:bg-emerald-700 rounded-lg font-bold"
                        >
                          + 繼續新增比較
                        </button>
                      </div>
                    )}

                    <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-2xs">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b-2 border-slate-200 bg-slate-100">
                            <th className="p-4 text-slate-900 font-extrabold w-36 text-sm">比較維度</th>
                            {comparedRackets.map((r) => (
                              <th key={r.id} className="p-4 min-w-[230px] align-top">
                                <div className="flex justify-between items-start mb-2">
                                  <span className="relative z-20 inline-flex shrink-0 items-center whitespace-nowrap rounded-md border border-[#8EC2A9] bg-[#E6F4EC] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#0F3526]">
                                    {r.brand}
                                  </span>
                                  <button
                                    onClick={() => toggleCompare(r.id)}
                                    className="text-xs text-red-600 hover:underline font-bold"
                                  >
                                    移除
                                  </button>
                                </div>
                                <RacketBlueprint accentColor={r.accentColor} brand={r.brand} image={r.image} name={r.name} />
                                <div className="text-base font-extrabold text-slate-900 mt-2 text-center">{r.name}</div>
                                <div className="text-xs text-slate-600 font-semibold text-center">{r.generation}</div>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          <tr>
                            <td className="p-4 font-extrabold text-slate-900 bg-slate-50/70">台灣參考空拍價</td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4">
                                <span
                                  className={`font-extrabold text-sm ${
                                    r.priceMin === minPrice && comparedRackets.length > 1
                                      ? 'text-emerald-900 bg-emerald-100 px-2.5 py-1 rounded'
                                      : 'text-slate-900'
                                  }`}
                                >
                                  {r.priceRange}
                                </span>
                                {r.priceMin === minPrice && comparedRackets.length > 1 && (
                                  <span className="block text-xs text-emerald-800 font-extrabold mt-1">價格最親民</span>
                                )}
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-extrabold text-slate-900 bg-slate-50/70">
                              中桿硬度
                              <span className="block text-[11px] font-semibold text-slate-600">1 軟彈 → 10 特硬</span>
                            </td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4 space-y-1.5">
                                <div className="flex items-center space-x-2">
                                  <span
                                    className={`font-mono font-extrabold text-base ${
                                      r.stiffnessScore === maxStiff && comparedRackets.length > 1
                                        ? 'text-amber-950 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded'
                                        : 'text-slate-900'
                                    }`}
                                  >
                                    {r.stiffnessScore} / 10
                                  </span>
                                  {r.stiffnessScore === maxStiff && comparedRackets.length > 1 && (
                                    <span className="text-xs font-extrabold text-amber-800">最硬挺</span>
                                  )}
                                </div>
                                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                  <div style={{ width: `${r.stiffnessScore * 10}%` }} className="h-full bg-emerald-700" />
                                </div>
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-extrabold text-slate-900 bg-slate-50/70">
                              頭重感
                              <span className="block text-[11px] font-semibold text-slate-600">1 頭輕 → 10 極頭重</span>
                            </td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4 space-y-1.5">
                                <div className="flex items-center space-x-2">
                                  <span
                                    className={`font-mono font-extrabold text-base ${
                                      r.headHeavyScore === maxHead && comparedRackets.length > 1
                                        ? 'text-red-950 bg-red-100 border border-red-300 px-2.5 py-0.5 rounded'
                                        : 'text-slate-900'
                                    }`}
                                  >
                                    {r.headHeavyScore} / 10
                                  </span>
                                  {r.headHeavyScore === maxHead && comparedRackets.length > 1 && (
                                    <span className="text-xs font-extrabold text-red-700">最頭重下壓</span>
                                  )}
                                </div>
                                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                  <div style={{ width: `${r.headHeavyScore * 10}%` }} className="h-full bg-amber-600" />
                                </div>
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-extrabold text-slate-900 bg-slate-50/70">
                              上手門檻
                              <span className="block text-[11px] font-semibold text-slate-600">Lv.1 新手 → Lv.5 職業</span>
                            </td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4 space-y-1.5">
                                <div className="font-mono font-extrabold text-base text-slate-900">
                                  Lv.{r.entryDifficulty} / 5
                                </div>
                                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                  <div style={{ width: `${(r.entryDifficulty / 5) * 100}%` }} className="h-full bg-sky-700" />
                                </div>
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-extrabold text-slate-900 bg-slate-50/70">可選重量與平衡</td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4 space-y-1 text-xs">
                                {r.availableWeights.map((w) => (
                                  <div key={w.weight} className="text-slate-800 font-medium">
                                    <b className="text-slate-950">{w.weight}：</b>
                                    {w.balancePoint}（上限 {w.maxTension}）
                                  </div>
                                ))}
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-extrabold text-slate-900 bg-slate-50/70">拍框結構</td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4 text-xs font-bold text-slate-800">{r.frameType}</td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-extrabold text-slate-900 bg-slate-50/70">首選推薦配線</td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4 text-xs">
                                <div className="font-extrabold text-emerald-900">{r.stringPairings[0]?.stringName}</div>
                                <div className="text-slate-700 font-semibold">{r.stringPairings[0]?.tension}</div>
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* ==================== 5. 知識與情報 ==================== */}
        {activeTab === 'wiki' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-8 shadow-2xs">
            <div className="flex flex-wrap justify-between items-end gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-emerald-800 uppercase tracking-widest">
                  KNOWLEDGE & MARKET INTEL
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">選拍知識庫與市場情報</h2>
                <p className="text-xs text-slate-600 mt-1">
                  文章內提及的球拍型號皆可直接點擊開啟單品規格視窗。
                </p>
              </div>

              <div className="flex gap-2">
                {[
                  { id: 'guide', label: '選拍核心知識' },
                  { id: 'matrix', label: '手感配置矩陣' },
                  { id: 'news', label: '新品與世代情報' },
                ].map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => setWikiSection(sub.id as any)}
                    className={`px-4 py-2 text-xs font-extrabold rounded-xl transition ${
                      wikiSection === sub.id ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>

            {wikiSection === 'guide' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-base font-extrabold text-slate-900">1. 穿線磅數怎麼選？</h3>
                  <p className="text-slate-700">
                    <b className="text-slate-900">19–22 磅（低磅高彈）：</b>線床形變大，利用「床墊彈簧效應」輕鬆把高遠球彈至底線，最適合初學者。
                  </p>
                  <p className="text-slate-700">
                    <b className="text-slate-900">23–25 磅（主流業餘）：</b>兼顧彈性與控球落點，適合多數社團球友。
                  </p>
                  <p className="text-slate-700">
                    <b className="text-slate-900">26 磅以上（高張力）：</b>力量傳導零延遲，但需具備完整小臂內旋發力，代表拍如{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[1])} className="font-bold text-emerald-800 underline">
                      Astrox 88D Pro 三代
                    </button>
                    。
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-base font-extrabold text-slate-900">2. 中桿軟硬與世代差異</h3>
                  <p className="text-slate-700">
                    中桿越軟越容易借力甩出球速（如入門首選{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[8])} className="font-bold text-emerald-800 underline">
                      Arcsaber 7 Play
                    </button>
                    ）；中桿越硬則回彈越快、連貫越精準（如{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[3])} className="font-bold text-emerald-800 underline">
                      Astrox 100ZZ
                    </button>
                    ）。
                  </p>
                  <p className="text-slate-700">
                    購買前務必確認「世代版本」，例如二代與三代在拍框厚度與平衡點上都有明顯調校差異。
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-base font-extrabold text-slate-900">3. 拍框結構決定揮速</h3>
                  <p className="text-slate-700">
                    <b className="text-slate-900">破風框：</b>揮拍風阻小、平抽封網極快，代表如{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[4])} className="font-bold text-emerald-800 underline">
                      Nanoflare 800 Pro
                    </button>{' '}
                    與{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[10])} className="font-bold text-emerald-800 underline">
                      神速 100X
                    </button>
                    。
                  </p>
                  <p className="text-slate-700">
                    <b className="text-slate-900">複合框：</b>結合破風揮速與盒框穩定度，代表如{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[0])} className="font-bold text-emerald-800 underline">
                      Astrox 77 Pro
                    </button>
                    。
                  </p>
                </div>
              </div>
            )}

            {wikiSection === 'matrix' && (
              <div className="space-y-6">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <IconSliders className="w-5 h-5 text-emerald-800" />
                    <span className="text-xs font-bold text-slate-800">套用資料庫球拍參數：</span>
                    <select
                      value={matrixRacketId}
                      onChange={(e) => {
                        const found = RACKETS_DB.find((r) => r.id === e.target.value);
                        if (found) {
                          setMatrixRacketId(found.id);
                          setMatrixStiffness(found.stiffnessScore);
                        }
                      }}
                      className="p-2 border border-slate-300 rounded-lg text-xs font-bold bg-white text-slate-900"
                    >
                      {RACKETS_DB.map((r) => (
                        <option key={r.id} value={r.id}>
                          [{r.brand}] {r.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <span className="text-xs font-medium text-slate-600">
                    教學參考工具：觀察磅數與中桿剛性交互帶來的出球傾向
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6">
                    <div className="relative w-full aspect-square max-w-[380px] mx-auto bg-slate-50 border-2 border-slate-300 rounded-2xl overflow-hidden select-none">
                      <div className="absolute top-3 left-3 text-[11px] font-bold text-slate-600">低磅借力 × 硬桿</div>
                      <div className="absolute top-3 right-3 text-[11px] font-bold text-amber-800">高張力精準 × 硬桿</div>
                      <div className="absolute bottom-3 left-3 text-[11px] font-bold text-emerald-800">低磅高彈 × 軟桿省力</div>
                      <div className="absolute bottom-3 right-3 text-[11px] font-bold text-sky-800">高張力快彈 × 彈性桿</div>

                      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-slate-300" />
                      <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-slate-300" />

                      <div
                        style={{
                          left: `${((matrixTension - 18) / 12) * 86 + 7}%`,
                          top: `${100 - (matrixStiffness * 8.6 + 7)}%`,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-150 flex flex-col items-center"
                      >
                        <div className="w-4 h-4 rounded-full bg-emerald-800 border-2 border-amber-400 shadow" />
                        <span className="mt-1 px-2 py-0.5 bg-emerald-800 text-white text-[10px] font-bold rounded whitespace-nowrap">
                          {matrixTension} lbs · 硬度 {matrixStiffness}/10
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                      <div className="flex justify-between text-xs font-bold text-slate-800">
                        <span>穿線磅數 (X 軸)</span>
                        <span className="font-mono text-emerald-800">{matrixTension} lbs</span>
                      </div>
                      <input
                        type="range"
                        min={18}
                        max={30}
                        value={matrixTension}
                        onChange={(e) => setMatrixTension(Number(e.target.value))}
                        className="w-full accent-emerald-800"
                      />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                      <div className="flex justify-between text-xs font-bold text-slate-800">
                        <span>中桿硬度等級 (Y 軸)</span>
                        <span className="font-mono text-emerald-800">{matrixStiffness} / 10</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={matrixStiffness}
                        onChange={(e) => setMatrixStiffness(Number(e.target.value))}
                        className="w-full accent-amber-600"
                      />
                    </div>

                    <div className="p-5 bg-white rounded-xl border border-slate-200 text-xs space-y-2">
                      <div className="font-extrabold text-sm text-slate-900">目前配置擊球物理傾向</div>
                      <p className="text-slate-700 leading-relaxed">
                        {matrixTension >= 24 && matrixStiffness >= 6
                          ? '偏向「直接傳導與精準落點」：擊球形變小、網前搓放與殺球落點指向性高，需具備穩定小臂發力來打透線床。'
                          : matrixTension < 24 && matrixStiffness < 6
                          ? '偏向「高彈省力與寬甜區」：線床與中桿雙重回彈輔助出球，高遠球輕鬆省力，對初學與休閒球友最友善。'
                          : '偏向「彈性與控制平衡」：在出球借力與拍面穩定度之間取得折衷，適合多數社團進階雙打節奏。'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {wikiSection === 'news' && (
              <div className="space-y-4">
                {[
                  {
                    date: '2026 市場觀察',
                    title: '複合式破風盒框與人造懸浮握柄成為台灣球友換拍主流',
                    body: '近年中高階球拍普遍在穩定度與揮速之間尋求平衡，例如 Yonex Astrox 77 Pro 與 VICTOR 神速 90K II 皆因兼具連貫速度與下壓球質而長期位居熱銷榜首。',
                    racketId: 'yy-ax77p',
                  },
                  {
                    date: '世代選購提醒',
                    title: 'Astrox 88D Pro 二代與三代該怎麼挑？',
                    body: '三代拍框結構進一步強化後場重殺下壓感；若你平時雙打需要頻繁輪轉到前場平抽，二代版本相對更加靈活輕快。',
                    racketId: 'yy-ax88dp-3',
                  },
                ].map((article, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="text-xs font-mono font-bold text-amber-800">{article.date}</span>
                    <h3 className="text-base font-extrabold text-slate-900">{article.title}</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">{article.body}</p>
                    <button
                      onClick={() => {
                        const r = RACKETS_DB.find((item) => item.id === article.racketId);
                        if (r) openRacketDetail(r);
                      }}
                      className="text-xs font-extrabold text-emerald-800 hover:underline pt-1 inline-flex items-center space-x-1"
                    >
                      <span>查看文中提及球拍詳細規格</span>
                      <IconArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* 全站底部浮動比較列（改為亮白高對比卡片） */}
      {compareIds.length > 0 && activeTab !== 'compare' && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-3xl bg-white text-slate-900 rounded-2xl px-4 py-3 shadow-xl border-2 border-emerald-700 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <span className="text-xs font-extrabold text-emerald-800 mr-1">比較清單 ({compareIds.length}/3)：</span>
            {comparedRackets.map((r) => (
              <span
                key={r.id}
                className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-slate-900 rounded-lg text-xs font-bold"
              >
                <span>{r.name}</span>
                <button
                  onClick={() => toggleCompare(r.id)}
                  className="text-slate-500 hover:text-red-600 ml-1 font-extrabold"
                  aria-label="移除"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center space-x-2 ml-auto">
            <button
              onClick={() => setCompareIds([])}
              className="text-xs font-bold text-slate-600 hover:text-red-600 px-2 py-1"
            >
              清空
            </button>
            <button
              onClick={() => setActiveTab('compare')}
              className="px-4 py-2 bg-emerald-800 text-white text-xs font-extrabold rounded-xl hover:bg-emerald-700 transition flex items-center space-x-1.5"
            >
              <IconScale className="w-3.5 h-3.5 text-amber-300" />
              <span>開始比較</span>
            </button>
          </div>
        </div>
      )}

      {/* 單品詳情視窗 */}
      {detailRacket && (
        <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 bg-emerald-800 text-white text-xs font-bold rounded">
                    {detailRacket.brand} · {detailRacket.levelTag}
                  </span>
                  <span className="text-xs font-semibold text-slate-600">{detailRacket.generation}</span>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-2">{detailRacket.name}</h3>
                <p className="text-sm font-bold text-slate-800 mt-0.5">
                  台灣參考空拍價：{detailRacket.priceRange}
                </p>
              </div>
              <button
                onClick={() => setDetailRacket(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-700"
              >
                
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <RacketBlueprint accentColor={detailRacket.accentColor} brand={detailRacket.brand} image={detailRacket.image} name={detailRacket.name} />
              </div>
              <div className="sm:col-span-7 space-y-3">
                <SegmentedMeter label="中桿硬度" value={detailRacket.stiffnessScore} lowText="偏軟" highText="特硬" />
                <SegmentedMeter label="頭重感" value={detailRacket.headHeavyScore} lowText="頭輕" highText="極頭重" accentClass="bg-amber-600" />
                <SegmentedMeter label="上手門檻" value={detailRacket.entryDifficulty} max={5} lowText="新手友善" highText="職業級難度" accentClass="bg-sky-700" />
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-900">選擇重量版本檢視對應參數：</span>
                <div className="flex space-x-1.5">
                  {detailRacket.availableWeights.map((w) => (
                    <button
                      key={w.weight}
                      onClick={() => setSelectedDetailWeight(w.weight)}
                      className={`px-3 py-1 rounded-lg font-mono text-xs font-extrabold transition ${
                        selectedDetailWeight === w.weight
                          ? 'bg-emerald-800 text-white'
                          : 'bg-white text-slate-800 border border-slate-300'
                      }`}
                    >
                      {w.weight}
                    </button>
                  ))}
                </div>
              </div>
              {(() => {
                const activeSpec =
                  detailRacket.availableWeights.find((w) => w.weight === selectedDetailWeight) ||
                  detailRacket.availableWeights[0];
                return (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs bg-white p-3 rounded-lg border border-slate-200">
                    <div>
                      <span className="text-slate-600 block text-[11px] font-medium">空拍平衡點</span>
                      <span className="font-bold text-slate-900">{activeSpec.balancePoint}</span>
                    </div>
                    <div>
                      <span className="text-slate-600 block text-[11px] font-medium">原廠建議最高磅數</span>
                      <span className="font-bold text-slate-900">{activeSpec.maxTension}</span>
                    </div>
                    <div>
                      <span className="text-slate-600 block text-[11px] font-medium">版本揮感定位</span>
                      <span className="font-bold text-emerald-900">{activeSpec.swingNote}</span>
                    </div>
                  </div>
                );
              })()}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="font-extrabold text-emerald-950">適合族群</div>
                <p className="text-emerald-950 leading-relaxed">{detailRacket.suitableFor}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 space-y-1">
                <div className="font-extrabold text-red-950">較不建議族群</div>
                <p className="text-red-950 leading-relaxed">{detailRacket.notRecommendedFor}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="font-extrabold text-slate-900">推薦羽球線與磅數搭配（{detailRacket.stringPairings.length} 組實戰方案）：</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {detailRacket.stringPairings.map((sp, i) => (
                  <div key={i} className="p-3 rounded-xl border border-slate-200 bg-white space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900">{sp.stringName}</span>
                      <span className="relative z-20 inline-flex shrink-0 items-center whitespace-nowrap rounded-md border border-[#8EC2A9] bg-[#E6F4EC] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#0F3526]">
                        {sp.tag}
                      </span>
                    </div>
                    <div className="font-mono font-bold text-emerald-800">{sp.tension}</div>
                    <p className="text-slate-600 text-[11px]">{sp.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {detailRacket.alternatives.length > 0 && (
              <div className="space-y-2 text-xs">
                <div className="font-extrabold text-slate-900">跨品牌同定位替代拍（平替 / 競品參考）：</div>
                <div className="flex flex-wrap gap-2">
                  {detailRacket.alternatives.map((altId) => {
                    const alt = RACKETS_DB.find((r) => r.id === altId);
                    if (!alt) return null;
                    return (
                      <button
                        key={alt.id}
                        onClick={() => openRacketDetail(alt)}
                        className="px-3 py-2 rounded-xl border border-slate-200 hover:border-emerald-700 bg-slate-50 text-left transition"
                      >
                        <div className="font-bold text-slate-900">{alt.brand} {alt.name}</div>
                        <div className="text-[11px] text-slate-600">{alt.priceRange}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
              <div className="font-bold text-slate-900">台灣實體經銷與穿線參考：</div>
              <p>大台北地區（大翔羽球、一線花羽球）、中台灣（無差別體育）等認證經銷門市皆提供現場試揮與專業電腦穿線服務。</p>
              <div className="text-[11px] text-slate-500 pt-1">資料最後檢核更新：{detailRacket.updatedAt}</div>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                onClick={() => {
                  toggleCompare(detailRacket.id);
                  setDetailRacket(null);
                }}
                className="flex-1 py-3 bg-emerald-800 text-white text-xs font-bold rounded-xl hover:bg-emerald-700"
              >
                {compareIds.includes(detailRacket.id) ? '已加入比較清單' : '+ 加入比較清單'}
              </button>
              <button
                onClick={() => {
                  setDetailRacket(null);
                  setFeedbackType('fix');
                  setFeedbackContent(`想回報「${detailRacket.brand} ${detailRacket.name}」的規格或價格資訊：`);
                  setShowFeedbackModal(true);
                }}
                className="px-4 py-3 border border-slate-300 text-slate-800 text-xs font-bold rounded-xl hover:bg-slate-50"
              >
                規格勘誤回報
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 規格勘誤 / 許願新增型號表單 */}
      {showFeedbackModal && (
        <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">規格勘誤 ＆ 許願新增型號</h3>
              <button
                onClick={() => {
                  setShowFeedbackModal(false);
                  setFeedbackSubmitted(false);
                }}
                className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-700"
              >
                
              </button>
            </div>

            {feedbackSubmitted ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
                  <IconCheck className="w-5 h-5" />
                </div>
                <div className="font-bold text-slate-900">已收到你的回報與許願！</div>
                <p className="text-xs text-slate-600">我們會在下一次資料庫例行更新時進行查核與收錄。</p>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <div className="flex gap-2">
                  <button
                    onClick={() => setFeedbackType('wish')}
                    className={`flex-1 py-2 rounded-lg font-bold border ${
                      feedbackType === 'wish' ? 'bg-emerald-800 text-white border-emerald-800' : 'border-slate-300 text-slate-800'
                    }`}
                  >
                    許願新增球拍/球線
                  </button>
                  <button
                    onClick={() => setFeedbackType('fix')}
                    className={`flex-1 py-2 rounded-lg font-bold border ${
                      feedbackType === 'fix' ? 'bg-emerald-800 text-white border-emerald-800' : 'border-slate-300 text-slate-800'
                    }`}
                  >
                    回報規格/價格勘誤
                  </button>
                </div>

                <textarea
                  rows={4}
                  placeholder={
                    feedbackType === 'wish'
                      ? '請輸入希望新增的品牌與完整型號（例如：VICTOR 黑金隼 4U 或 Yonex Nanoflare 1000Z）...'
                      : '請說明哪一支球拍的平衡點、最高磅數或台灣空拍價區間需要修正...'
                  }
                  value={feedbackContent}
                  onChange={(e) => setFeedbackContent(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-xl text-xs text-slate-900"
                />

                <button
                  onClick={() => {
                    if (feedbackContent.trim()) {
                      setFeedbackSubmitted(true);
                      setFeedbackContent('');
                    }
                  }}
                  className="w-full py-3 bg-emerald-800 text-white font-bold rounded-xl hover:bg-emerald-700"
                >
                  送出回報
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 頁尾（改為清爽淺底深字高對比） */}
      <footer className="bg-white text-slate-700 py-8 text-xs border-t border-slate-200 mt-16">
        <div className="max-w-6xl mx-auto px-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="font-extrabold text-slate-900">拍面 PaiMian | 台灣羽球裝備探索與智慧選拍</div>
            <div className="text-slate-600">
              資料最後更新日期：2026 年 12 月 2 日 · 台灣參考空拍價僅供預算評估，實際成交價依各實體門市為準。
            </div>
          </div>

          <button
            onClick={() => {
              setFeedbackSubmitted(false);
              setShowFeedbackModal(true);
            }}
            className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold rounded-xl border border-emerald-200 transition shrink-0"
          >
            規格勘誤 / 許願新增型號
          </button>
        </div>
      </footer>
    
      <Phase2Workbench rackets={RACKETS_DB} />
</div>
  );
}