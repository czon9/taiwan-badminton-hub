cat << 'EOF' > app/page.tsx
'use client';

import { useState } from 'react';
import { RACKETS_DB, STRINGS_DB, RacketItem } from '../data/badmintonData';

// ==================== 統一細線運動圖示元件 (取代所有 Emoji) ====================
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

// ==================== 統一規格拍框向量圖（統一角度、去背質感、品牌主色點綴） ====================
function RacketBlueprint({ accentColor = '#16382B', brand = 'Yonex' }: { accentColor?: string; brand?: string }) {
  return (
    <div className="relative w-28 h-36 mx-auto flex items-center justify-center select-none">
      <svg viewBox="0 0 120 160" className="w-full h-full drop-shadow-sm">
        {/* 拍框外框 */}
        <ellipse cx="60" cy="48" rx="30" ry="38" fill="none" stroke="#1E293B" strokeWidth="4.5" />
        {/* 拍框品牌塗裝強調色 */}
        <path d="M33 34 A 30 38 0 0 1 87 34" fill="none" stroke={accentColor} strokeWidth="5" strokeLinecap="round" />
        <path d="M36 68 A 30 38 0 0 0 84 68" fill="none" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
        {/* 拍線網格 */}
        <g stroke="#94A3B8" strokeWidth="0.7" opacity="0.65">
          <line x1="42" y1="16" x2="42" y2="80" />
          <line x1="48" y1="12" x2="48" y2="84" />
          <line x1="54" y1="10" x2="54" y2="86" />
          <line x1="60" y1="10" x2="60" y2="86" />
          <line x1="66" y1="10" x2="66" y2="86" />
          <line x1="72" y1="12" x2="72" y2="84" />
          <line x1="78" y1="16" x2="78" y2="80" />
          <line x1="33" y1="30" x2="87" y2="30" />
          <line x1="31" y1="38" x2="89" y2="38" />
          <line x1="30" y1="46" x2="90" y2="46" />
          <line x1="31" y1="54" x2="89" y2="54" />
          <line x1="33" y1="62" x2="87" y2="62" />
          <line x1="38" y1="70" x2="82" y2="70" />
        </g>
        {/* 三通 T-Joint */}
        <path d="M53 85 L67 85 L63 94 L57 94 Z" fill="#0F172A" />
        {/* 中桿 Shaft */}
        <rect x="58" y="93" width="4" height="34" fill="#334155" />
        <rect x="58" y="104" width="4" height="8" fill={accentColor} />
        {/* 前套與握柄 Grip */}
        <path d="M56 126 L64 126 L65 132 L55 132 Z" fill="#0F172A" />
        <rect x="54.5" y="132" width="11" height="23" rx="2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <rect x="54.5" y="152" width="11" height="4" rx="1" fill={accentColor} />
      </svg>
      <span className="absolute bottom-0 right-0 text-[9px] font-mono tracking-wider uppercase px-1.5 py-0.5 bg-slate-900/80 text-white rounded">
        {brand}
      </span>
    </div>
  );
}

// ==================== 分段刻度條元件 (取代純文字「硬/頭重」) ====================
function SegmentedMeter({
  label,
  value,
  max = 10,
  lowText,
  highText,
  accentClass = 'bg-[#16382B]',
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
      <div className="flex justify-between items-center text-[11px]">
        <span className="font-semibold text-slate-700">{label}</span>
        <span className="font-mono font-bold text-slate-900">
          {value}/{max}
        </span>
      </div>
      <div className="grid grid-cols-10 gap-1">
        {Array.from({ length: max }).map((_, idx) => (
          <div
            key={idx}
            className={`h-1.5 rounded-xs transition-all ${
              idx < value ? accentClass : 'bg-slate-200'
            }`}
          />
        ))}
      </div>
      <div className="flex justify-between text-[9px] text-slate-400">
        <span>{lowText}</span>
        <span>{highText}</span>
      </div>
    </div>
  );
}

export default function PaiMianV3Page() {
  // 階段二：收斂為 5 個邊界清楚的主頁
  const [activeTab, setActiveTab] = useState<'home' | 'match' | 'database' | 'compare' | 'wiki'>('home');

  // 單品詳情視窗 + U數切換
  const [detailRacket, setDetailRacket] = useState<RacketItem | null>(null);
  const [selectedDetailWeight, setSelectedDetailWeight] = useState<'3U' | '4U' | '5U'>('4U');

  // 階段一 (3)：比較清單初始歸零！
  const [compareIds, setCompareIds] = useState<string[]>([]);

  // 裝備資料庫：頁內分頁切換「羽球拍」與「羽球線」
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

  // 知識與情報分頁 + 手感配置矩陣
  const [wikiSection, setWikiSection] = useState<'guide' | 'matrix' | 'news'>('guide');
  const [matrixRacketId, setMatrixRacketId] = useState<string>('yy-ax77p');
  const [matrixTension, setMatrixTension] = useState<number>(25);
  const [matrixStiffness, setMatrixStiffness] = useState<number>(6);

  // 階段三：規格勘誤 / 許願新增型號表單
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackType, setFeedbackType] = useState<'wish' | 'fix'>('wish');
  const [feedbackContent, setFeedbackContent] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  // 開啟單品詳情視窗（自動預設選擇該拍的第一個可用 U 數）
  const openRacketDetail = (racket: RacketItem) => {
    setDetailRacket(racket);
    setSelectedDetailWeight(racket.availableWeights[0]?.weight || '4U');
  };

  // 切換加入/移除比較（加入後停留在原頁，收進底部浮動比較列）
  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  // ==================== 推薦引擎（規則篩選 + 量化規格評分） ====================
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

  // 首頁 4 支平衡代表拍（涵蓋 Yonex、VICTOR、Li-Ning、Fleet 與四種不同定位）
  const featuredHomeRackets = [
    RACKETS_DB.find((r) => r.id === 'yy-ax77p')!, // Yonex 攻守均衡
    RACKETS_DB.find((r) => r.id === 'vic-ars100x')!, // VICTOR 速度平抽
    RACKETS_DB.find((r) => r.id === 'ln-axforce80')!, // Li-Ning 重攻進攻
    RACKETS_DB.find((r) => r.id === 'vic-tk9500')!, // VICTOR 新手入門
  ];

  // 資料庫篩選邏輯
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
    <div
      style={{
        backgroundImage:
          'radial-gradient(rgba(22, 56, 43, 0.06) 1px, transparent 1px), linear-gradient(to right, rgba(22, 56, 43, 0.025) 1px, transparent 1px)',
        backgroundSize: '20px 20px, 80px 80px',
      }}
      className="min-h-screen flex flex-col justify-between pb-20"
    >
      {/* ==================== 頂部導覽列（5 個邊界清楚的主頁） ==================== */}
      <header className="sticky top-0 z-40 bg-[#F6F7F5]/95 backdrop-blur-md border-b border-slate-200/90">
        <div className="max-w-6xl mx-auto px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          {/* 品牌識別 */}
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-2.5 text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#16382B] text-white flex items-center justify-center shadow-xs group-hover:bg-[#1f4d3b] transition">
              <IconRacket className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-tight text-[#16382B] leading-none">
                拍面 <span className="text-xs font-mono font-semibold text-slate-400 tracking-widest ml-1">PAIMIAN</span>
              </div>
              <div className="text-[10px] text-slate-500 tracking-wider mt-0.5">BADMINTON GEAR LAB</div>
            </div>
          </button>

          {/* 五大核心導覽入口 */}
          <nav className="flex items-center space-x-1 sm:space-x-6 text-sm font-semibold overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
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
                className={`px-2.5 py-1.5 rounded-md transition whitespace-nowrap relative flex items-center space-x-1.5 ${
                  activeTab === item.id
                    ? 'text-[#16382B] font-extrabold bg-[#16382B]/8'
                    : 'text-slate-600 hover:text-[#16382B]'
                }`}
              >
                <span>{item.label}</span>
                {/* 階段一 (3)：初始為 0 時不顯示數字，加入球拍後才顯示徽章 */}
                {item.id === 'compare' && compareIds.length > 0 && (
                  <span className="px-1.5 py-0.2 text-[10px] font-mono bg-[#16382B] text-white rounded-full">
                    {compareIds.length}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ==================== 主要內容區 ==================== */}
      <main className="max-w-6xl mx-auto px-5 py-8 sm:py-12 flex-1 w-full">
        
        {/* ==================== 1. 首頁：左右兩欄 Hero + 推薦結果預覽卡 + 均衡代表拍 ==================== */}
        {activeTab === 'home' && (
          <div className="space-y-16">
            {/* Hero 第一屏：電腦版左右兩欄，手機版上下排列 */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-10 shadow-sm relative overflow-hidden">
              {/* 右上角碳纖維細線裝飾 */}
              <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#16382B]/4 pointer-events-none" />

              {/* 左欄：新手測驗分流 + 老手快速搜尋 */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-[#16382B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                  <span>台灣羽球裝備量化評分與智慧選拍</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#16382B] leading-[1.15]">
                  下一支球拍，<br />
                  從了解自己開始。
                </h1>

                <p className="text-slate-600 text-base leading-relaxed max-w-xl">
                  整合台灣主流品牌實戰規格與量化評分。不懂中桿與平衡點也能透過 6 題快速測驗找到方向；進階球友可直接搜尋比較世代差異與配線配置。
                </p>

                {/* 主行動按鈕：統一改為「1 分鐘測出命定球拍（6 題）」 */}
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    onClick={() => {
                      setQuizStep(1);
                      setActiveTab('match');
                    }}
                    className="px-7 py-4 bg-[#16382B] text-white font-bold rounded-xl hover:bg-[#1e4a39] transition shadow-md flex items-center justify-center space-x-2 text-sm sm:text-base"
                  >
                    <IconSparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>1 分鐘測出命定球拍（6 題）</span>
                    <IconArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 老手直達：快速搜尋框 */}
                <div className="pt-2 max-w-lg">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    已鎖定目標型號？直接搜尋規格與台灣參考空拍價
                  </div>
                  <div className="relative flex items-center">
                    <IconSearch className="w-4 h-4 text-slate-400 absolute left-3.5" />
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
                      className="w-full pl-10 pr-24 py-3 bg-[#F6F7F5] border border-slate-300 rounded-xl text-sm text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#16382B] outline-none transition"
                    />
                    <button
                      onClick={() => {
                        setDbSubTab('rackets');
                        setActiveTab('database');
                      }}
                      className="absolute right-1.5 px-3.5 py-1.5 bg-slate-800 text-white text-xs font-bold rounded-lg hover:bg-slate-700 transition"
                    >
                      查詢規格
                    </button>
                  </div>
                </div>
              </div>

              {/* 右欄：推薦結果預覽卡（讓訪客一進站就看到測驗成品價值） */}
              <div className="lg:col-span-5">
                <div className="bg-gradient-to-b from-[#16382B] to-[#0F261D] text-white rounded-2xl p-6 shadow-xl border border-emerald-900/60 space-y-5 relative">
                  <div className="flex justify-between items-center border-b border-white/10 pb-3">
                    <span className="text-[11px] font-mono tracking-widest text-emerald-300 uppercase">
                      MATCH PREVIEW
                    </span>
                    <span className="px-2.5 py-0.5 bg-[#D4AF37] text-slate-950 text-xs font-extrabold rounded-full">
                      推薦結果預覽 · 契合度 94%
                    </span>
                  </div>

                  {/* 球拍去背向量圖與型號 */}
                  <div className="flex items-center space-x-4">
                    <div className="w-24 h-28 bg-white/95 rounded-xl p-2 flex items-center justify-center shrink-0">
                      <RacketBlueprint accentColor="#E11D48" brand="Yonex" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-[#D4AF37]">首選全能進攻拍</span>
                      <h3 className="text-xl font-extrabold tracking-tight leading-snug">
                        Yonex Astrox 77 Pro
                      </h3>
                      <div className="flex items-center space-x-2 text-xs text-slate-300">
                        <span className="px-2 py-0.5 bg-white/10 rounded font-mono">4U / G5</span>
                        <span>2022 二代 Pro</span>
                      </div>
                    </div>
                  </div>

                  {/* 4 項能力進度條 */}
                  <div className="grid grid-cols-2 gap-3 bg-black/25 p-3.5 rounded-xl border border-white/10 text-xs">
                    {[
                      { name: '進攻下壓', score: 8 },
                      { name: '揮拍速度', score: 7 },
                      { name: '好上手度', score: 8 },
                      { name: '中桿硬度', score: 6 },
                    ].map((stat) => (
                      <div key={stat.name} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-slate-300">{stat.name}</span>
                          <span className="font-mono font-bold text-[#D4AF37]">{stat.score}/10</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
                          <div style={{ width: `${stat.score * 10}%` }} className="h-full bg-[#D4AF37]" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 建議搭線與磅數 */}
                  <div className="flex justify-between items-center bg-white/10 px-3.5 py-2.5 rounded-xl text-xs">
                    <div>
                      <span className="text-slate-300 block text-[10px]">建議搭線與磅數</span>
                      <span className="font-bold text-white">Yonex BG-80 / 25 lbs</span>
                    </div>
                    <button
                      onClick={() => openRacketDetail(RACKETS_DB[0])}
                      className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center space-x-1"
                    >
                      <span>看此拍詳情</span>
                      <IconArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 首頁精選代表拍（品牌與定位均衡：Yonex / VICTOR / Li-Ning，涵蓋均衡/速度/重攻/新手） */}
            <section className="space-y-5">
              <div className="flex flex-wrap justify-between items-end gap-2">
                <div>
                  <span className="text-[11px] font-mono font-bold text-[#16382B] uppercase tracking-widest">
                    FEATURED LINEUP
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#16382B]">四大定位代表球拍一覽</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    涵蓋新手入門、速度平抽、攻守均衡與重殺進攻，點擊卡片查看完整分層規格
                  </p>
                </div>
                <button
                  onClick={() => {
                    setDbSubTab('rackets');
                    setActiveTab('database');
                  }}
                  className="text-sm font-bold text-[#16382B] hover:underline flex items-center space-x-1"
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
                      className="bg-white rounded-xl border border-slate-200 hover:border-[#16382B] transition shadow-xs flex flex-col justify-between overflow-hidden"
                    >
                      <div onClick={() => openRacketDetail(racket)} className="cursor-pointer">
                        <div className="bg-slate-50/90 p-4 border-b border-slate-100 relative">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] font-bold px-2 py-0.5 bg-[#16382B] text-white rounded">
                              {racket.styleTag}
                            </span>
                            <span className="text-[10px] font-semibold text-slate-500">{racket.generation}</span>
                          </div>
                          <RacketBlueprint accentColor={racket.accentColor} brand={racket.brand} />
                        </div>

                        <div className="p-4 space-y-3">
                          <div>
                            <div className="text-[11px] text-slate-400 font-semibold">{racket.levelTag}</div>
                            <h3 className="font-extrabold text-base text-[#16382B] line-clamp-1">{racket.name}</h3>
                          </div>

                          {/* 第一層快篩規格：量化刻度條 */}
                          <div className="space-y-2 pt-1">
                            <SegmentedMeter
                              label="中桿硬度"
                              value={racket.stiffnessScore}
                              lowText="偏軟"
                              highText="特硬"
                              accentClass="bg-[#16382B]"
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
                          <span className="text-[10px] text-slate-400">參考空拍價</span>
                          <span className="text-xs font-extrabold text-slate-900">{racket.priceRange}</span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => openRacketDetail(racket)}
                            className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition"
                          >
                            規格詳情
                          </button>
                          <button
                            onClick={() => toggleCompare(racket.id)}
                            className={`px-3 py-2 text-xs font-bold rounded-lg border transition ${
                              isCompared
                                ? 'bg-[#16382B] text-white border-[#16382B]'
                                : 'bg-white text-slate-700 border-slate-300 hover:border-[#16382B]'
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

        {/* ==================== 2. 智慧選拍（6 題核心 + 2 題進階 + 一鍵全部加入比較） ==================== */}
        {activeTab === 'match' && (
          <div className="max-w-3xl mx-auto">
            {quizStep <= 7 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                    <span className="text-[#16382B] font-mono tracking-widest uppercase">1-MINUTE SMART MATCH</span>
                    <span>
                      {quizStep <= 6 ? `核心問卷：第 ${quizStep} 題 / 共 6 題` : '進階選填（可略過直接看結果）'}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${Math.min(100, (quizStep / 7) * 100)}%` }}
                      className="h-full bg-[#16382B] transition-all duration-300"
                    />
                  </div>
                </div>

                {quizStep === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-[#16382B]">Q1. 你目前的羽球程度？</h2>
                      <p className="text-sm text-slate-500 mt-1">系統將依此設定「上手門檻（1–5 級）」上限，避開難以駕馭的硬桿拍。</p>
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
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-[#16382B] text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-[#16382B]">{opt.title}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#16382B]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-[#16382B]">Q2. 最常打哪一種賽制情境？</h2>
                      <p className="text-sm text-slate-500 mt-1">雙打注重連續揮速與平抽，單打注重拍頭慣性與拉吊控制。</p>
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
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-[#16382B] text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-[#16382B]">{opt.title}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#16382B]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-[#16382B]">Q3. 你偏好的打法節奏？</h2>
                      <p className="text-sm text-slate-500 mt-1">如果不確定，選擇「不確定」將為你優先挑選均衡容錯高的款式。</p>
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
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-[#16382B] text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-[#16382B]">{opt.title}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#16382B]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 4 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-[#16382B]">Q4. 換拍最希望獲得什麼提升？</h2>
                      <p className="text-sm text-slate-500 mt-1">此項將決定「硬度、頭重感與框型」的優先權重。</p>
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
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-[#16382B] text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-[#16382B]">{opt.title}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#16382B]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 5 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-[#16382B]">Q5. 目前打球最常遇到的困擾？</h2>
                      <p className="text-sm text-slate-500 mt-1">系統將根據痛點自動過濾不適合的配重與中桿。</p>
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
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-[#16382B] text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-[#16382B]">{opt.title}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#16382B]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 6 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-extrabold text-[#16382B]">Q6. 台灣參考空拍預算範圍（不含穿線）？</h2>
                      <p className="text-sm text-slate-500 mt-1">以台灣實體店常見空拍實售價區間作為篩選基準。</p>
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
                          className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-[#16382B] text-left transition flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-bold text-[#16382B]">{opt.title}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
                          </div>
                          <IconArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#16382B]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quizStep === 7 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-extrabold text-[#16382B]">進階選填（可略過直接看結果）</h2>
                      <p className="text-sm text-slate-500 mt-1">若有偏好品牌可做同分排序加分，預設則進行跨品牌客觀比較。</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-800 mb-2">Q7. 品牌偏好</label>
                        <div className="flex flex-wrap gap-2">
                          {['ALL', 'Yonex', 'VICTOR', 'Li-Ning', 'Fleet', 'JNICE'].map((b) => (
                            <button
                              key={b}
                              onClick={() => setAnswers({ ...answers, brandPref: b })}
                              className={`px-3.5 py-2 text-xs font-bold rounded-lg border transition ${
                                answers.brandPref === b
                                  ? 'bg-[#16382B] text-white border-[#16382B]'
                                  : 'bg-white text-slate-700 border-slate-300'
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
                          className="w-full p-3 border border-slate-300 rounded-xl text-sm"
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectOption('brandPref', answers.brandPref, 8)}
                      className="w-full py-4 bg-[#16382B] text-white font-bold rounded-xl hover:bg-[#1e4a39] transition shadow-md"
                    >
                      完成並查看 3 支推薦方向 →
                    </button>
                  </div>
                )}

                {quizStep > 1 && (
                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                    <button onClick={() => setQuizStep(quizStep - 1)} className="font-bold text-slate-500 hover:text-[#16382B]">
                      ← 返回上一題
                    </button>
                    {quizStep === 7 && (
                      <button
                        onClick={() => handleSelectOption('brandPref', 'ALL', 8)}
                        className="font-bold text-[#16382B] hover:underline"
                      >
                        略過選填，直接看推薦 →
                      </button>
                    )}
                  </div>
                )}
              </div>
            ) : (
              /* 推薦結果頁 + 「一鍵全部加入比較」按鈕 */
              (() => {
                const matched = getMatchedResults();
                const candidates = [
                  { tag: '首選推薦方向', badge: 'bg-[#16382B] text-white', item: matched.primary },
                  { tag: '偏向進攻的選擇', badge: 'bg-amber-700 text-white', item: matched.attackAlt },
                  { tag: '偏向靈活的選擇', badge: 'bg-slate-700 text-white', item: matched.agileAlt },
                ];

                return (
                  <div className="space-y-8">
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <span className="text-xs font-mono font-bold text-[#16382B] uppercase tracking-widest">
                          RECOMMENDATION RESULT
                        </span>
                        <button onClick={() => setQuizStep(1)} className="text-xs font-bold text-slate-500 hover:text-[#16382B] underline">
                          重新作答問卷
                        </button>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#16382B]">
                            為你篩選出 3 個最適合探索的方向
                          </h2>
                          <p className="text-xs text-slate-500 mt-1">
                            依預算篩選並結合量化硬度/頭重評分排序，可直接一鍵送入比較表並排對照。
                          </p>
                        </div>

                        {/* 階段二建議：一鍵全部加入比較 */}
                        <button
                          onClick={() => {
                            setCompareIds([matched.primary.id, matched.attackAlt.id, matched.agileAlt.id]);
                            setActiveTab('compare');
                          }}
                          className="px-5 py-3 bg-[#16382B] text-white text-xs font-bold rounded-xl hover:bg-[#1e4a39] transition shadow-sm flex items-center space-x-2 shrink-0"
                        >
                          <IconScale className="w-4 h-4 text-[#D4AF37]" />
                          <span>一鍵全部加入比較並前往對照</span>
                        </button>
                      </div>

                      {matched.budgetRelaxed && (
                        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950">
                          提示：在嚴格預算內的款式較少，系統已一併納入相近價位帶的高性價比型號供參考。
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {candidates.map((c, idx) => (
                        <div
                          key={idx}
                          className={`bg-white rounded-2xl border-2 p-5 shadow-sm flex flex-col justify-between space-y-4 ${
                            idx === 0 ? 'border-[#16382B]' : 'border-slate-200'
                          }`}
                        >
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${c.badge}`}>
                                {c.tag}
                              </span>
                              <span className="text-[11px] font-semibold text-slate-400">{c.item.generation}</span>
                            </div>

                            <div className="bg-slate-50 rounded-xl p-3">
                              <RacketBlueprint accentColor={c.item.accentColor} brand={c.item.brand} />
                            </div>

                            <div>
                              <h3 className="text-lg font-extrabold text-[#16382B]">{c.item.name}</h3>
                              <p className="text-xs font-bold text-slate-600 mt-0.5">參考空拍價：{c.item.priceRange}</p>
                            </div>

                            <div className="space-y-2 pt-1">
                              <SegmentedMeter label="中桿硬度" value={c.item.stiffnessScore} lowText="偏軟" highText="特硬" />
                              <SegmentedMeter label="頭重感" value={c.item.headHeavyScore} lowText="頭輕" highText="極頭重" accentClass="bg-amber-600" />
                            </div>

                            <div className="bg-[#F6F7F5] p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                              <div className="font-bold text-[#16382B]">建議搭線配置：</div>
                              <div className="text-slate-700 font-semibold">
                                {c.item.stringPairings[0]?.stringName} ({c.item.stringPairings[0]?.tension})
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-2">
                            <button
                              onClick={() => openRacketDetail(c.item)}
                              className="flex-1 py-2.5 bg-[#16382B] text-white text-xs font-bold rounded-xl hover:bg-[#1e4a39]"
                            >
                              查看單品詳情
                            </button>
                            <button
                              onClick={() => toggleCompare(c.item.id)}
                              className={`px-3 py-2.5 text-xs font-bold rounded-xl border ${
                                compareIds.includes(c.item.id)
                                  ? 'bg-amber-100 border-amber-400 text-amber-900'
                                  : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              {compareIds.includes(c.item.id) ? '已加入' : '+ 比較'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* AI 教練個人化點評 */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2 shadow-sm">
                      <div className="flex items-center space-x-2 text-sm font-extrabold text-[#16382B]">
                        <IconSparkles className="w-4 h-4 text-[#D4AF37]" />
                        <span>AI 穿線師與教練選拍解析</span>
                      </div>
                      {aiLoading ? (
                        <p className="text-xs text-slate-500 animate-pulse">正在生成針對你打法與困擾的取捨建議...</p>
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

        {/* ==================== 3. 裝備資料庫（頁內切換羽球拍 / 羽球線 + 三層第一層快篩卡片） ==================== */}
        {activeTab === 'database' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-end gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-[#16382B] uppercase tracking-widest">
                  EQUIPMENT DATABASE
                </span>
                <h2 className="text-3xl font-extrabold text-[#16382B]">裝備規格資料庫</h2>
                <p className="text-xs text-slate-500 mt-1">
                  頁內即時切換羽球拍與七大品牌羽球線；所有拍款皆採用平台統一量化評分（1–10 級）。
                </p>
              </div>

              {/* 羽球拍 / 羽球線 同頁分頁切換 */}
              <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-xs">
                <button
                  onClick={() => setDbSubTab('rackets')}
                  className={`px-5 py-2 text-xs font-extrabold rounded-lg transition ${
                    dbSubTab === 'rackets' ? 'bg-[#16382B] text-white' : 'text-slate-600 hover:text-[#16382B]'
                  }`}
                >
                  羽球拍資料庫 ({RACKETS_DB.length})
                </button>
                <button
                  onClick={() => setDbSubTab('strings')}
                  className={`px-5 py-2 text-xs font-extrabold rounded-lg transition ${
                    dbSubTab === 'strings' ? 'bg-[#16382B] text-white' : 'text-slate-600 hover:text-[#16382B]'
                  }`}
                >
                  羽球線色彩圖鑑 ({STRINGS_DB.length})
                </button>
              </div>
            </div>

            {dbSubTab === 'rackets' ? (
              <>
                {/* 篩選控制列 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-xs font-bold text-slate-400 mr-1">品牌：</span>
                    {['ALL', 'Yonex', 'VICTOR', 'Li-Ning', 'Fleet', 'JNICE'].map((b) => (
                      <button
                        key={b}
                        onClick={() => setSelectedBrand(b)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                          selectedBrand === b ? 'bg-[#16382B] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {b === 'ALL' ? '全部品牌' : b}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 items-center pt-3 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-400 mr-1">級別：</span>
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
                          selectedLevel === lvl.id ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {lvl.label}
                      </button>
                    ))}

                    <span className="text-xs font-bold text-slate-400 ml-2 mr-1">定位：</span>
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
                          selectedStyle === st.id ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}

                    <div className="relative ml-auto w-full sm:w-56">
                      <IconSearch className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="搜尋型號或系列..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* 第一層列表卡片：品牌、世代、重量標籤、硬度/頭重刻度條、參考空拍價 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRackets.map((racket) => {
                    const isCompared = compareIds.includes(racket.id);
                    return (
                      <div
                        key={racket.id}
                        className="bg-white rounded-2xl border border-slate-200 hover:border-[#16382B] transition shadow-xs flex flex-col justify-between overflow-hidden"
                      >
                        <div onClick={() => openRacketDetail(racket)} className="cursor-pointer">
                          <div className="bg-slate-50/90 p-5 border-b border-slate-100">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-[11px] font-bold px-2 py-0.5 bg-[#16382B] text-white rounded">
                                {racket.styleTag}
                              </span>
                              <span className="text-[11px] font-semibold text-slate-500">{racket.generation}</span>
                            </div>
                            <RacketBlueprint accentColor={racket.accentColor} brand={racket.brand} />
                          </div>

                          <div className="p-5 space-y-4">
                            <div className="flex justify-between items-start gap-2">
                              <div>
                                <div className="text-[11px] font-semibold text-slate-400">
                                  {racket.series} · {racket.levelTag}
                                </div>
                                <h3 className="text-lg font-extrabold text-[#16382B]">{racket.name}</h3>
                              </div>
                              <div className="flex gap-1 shrink-0">
                                {racket.availableWeights.map((w) => (
                                  <span key={w.weight} className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-[11px] font-bold text-slate-700">
                                    {w.weight}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* 量化刻度條 */}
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
                            <span className="text-xs text-slate-400">台灣參考空拍價</span>
                            <span className="text-sm font-extrabold text-slate-900">{racket.priceRange}</span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => openRacketDetail(racket)}
                              className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition"
                            >
                              查看完整規格與替代拍
                            </button>
                            <button
                              onClick={() => toggleCompare(racket.id)}
                              className={`px-3.5 py-2.5 text-xs font-bold rounded-xl border transition flex items-center space-x-1 ${
                                isCompared
                                  ? 'bg-[#16382B] text-white border-[#16382B]'
                                  : 'bg-white text-slate-700 border-slate-300 hover:border-[#16382B]'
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
              /* 羽球線同頁篩選與色彩圖鑑 */
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-xs">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-xs font-bold text-slate-400 mr-1">品牌：</span>
                    {['ALL', 'Yonex', 'VICTOR', 'Kizuna', 'Gosen', 'Li-Ning', 'Mizuno', 'Kawasaki'].map((b) => (
                      <button
                        key={b}
                        onClick={() => setStringBrandFilter(b)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                          stringBrandFilter === b ? 'bg-[#16382B] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {b === 'ALL' ? '全部品牌' : b}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 items-center pt-2 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-400 mr-1">特性：</span>
                    {['ALL', '高彈極速', '硬彈進攻', '控球持球', '耐打長青'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setStringCategoryFilter(cat)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                          stringCategoryFilter === cat ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {cat === 'ALL' ? '全部特性' : cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredStrings.map((s) => (
                    <div key={s.id} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-xs">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[11px] font-bold text-amber-700">{s.brand} · {s.category}</span>
                          <h3 className="text-lg font-extrabold text-[#16382B]">{s.name}</h3>
                        </div>
                        <span className="px-2.5 py-1 bg-slate-100 rounded-lg font-mono text-xs font-bold text-slate-700">
                          {s.gauge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        <div className="bg-slate-50 p-2 rounded-lg text-center">
                          <div className="text-[10px] text-slate-400">回彈速度</div>
                          <div className="font-mono font-extrabold text-xs text-[#16382B]">{s.repulsion}/10</div>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-lg text-center">
                          <div className="text-[10px] text-slate-400">擊球音效</div>
                          <div className="font-mono font-extrabold text-xs text-[#16382B]">{s.sound}/10</div>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-lg text-center">
                          <div className="text-[10px] text-slate-400">耐磨程度</div>
                          <div className="font-mono font-extrabold text-xs text-[#16382B]">{s.durability}/10</div>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-slate-100">
                        <span className="text-[11px] font-bold text-slate-500 block mb-1.5">可選配色：</span>
                        <div className="flex flex-wrap gap-1.5">
                          {s.colors.map((c) => (
                            <span key={c} className="px-2 py-0.5 bg-[#F6F7F5] border border-slate-200 rounded text-[11px] text-slate-700">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== 4. 球拍比較獨立主頁（含一鍵載入範本 & 自動差異高亮） ==================== */}
        {activeTab === 'compare' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-end gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-[#16382B] uppercase tracking-widest">
                  SPECIFICATION COMPARISON
                </span>
                <h2 className="text-3xl font-extrabold text-[#16382B]">球拍規格並排比較與差異分析</h2>
                <p className="text-xs text-slate-500 mt-1">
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
              /* 階段一 (3)：空狀態下提供「一鍵載入熱門對比範本」 */
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-5 shadow-xs">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-[#16382B] mx-auto flex items-center justify-center">
                  <IconScale className="w-6 h-6" />
                </div>
                <div className="max-w-md mx-auto space-y-1.5">
                  <h3 className="text-lg font-extrabold text-[#16382B]">目前尚未加入任何球拍</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    你可以先到「裝備資料庫」或「智慧選拍」點擊「+ 加入比較」，或直接載入下方熱門對比範本體驗功能：
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    onClick={() => setCompareIds(['yy-ax77p', 'vic-ars90k2', 'ln-axforce80'])}
                    className="px-5 py-3 bg-[#16382B] text-white text-xs font-bold rounded-xl hover:bg-[#1e4a39] transition shadow-xs"
                  >
                    載入範本：三大品牌全能進攻旗艦對決 (77 Pro vs 90K II vs 雷霆 80)
                  </button>
                  <button
                    onClick={() => setCompareIds(['yy-arc7p', 'vic-tk9500', 'jnc-wind2000'])}
                    className="px-5 py-3 bg-white border border-slate-300 text-slate-800 text-xs font-bold rounded-xl hover:border-[#16382B] transition"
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
                    {/* 自動差異摘要橫幅 */}
                    {comparedRackets.length >= 2 && (
                      <div className="bg-[#16382B] text-white p-5 rounded-2xl flex flex-wrap gap-4 items-center justify-between text-xs">
                        <div className="space-y-1">
                          <span className="text-[#D4AF37] font-mono font-bold uppercase">AUTO DIFF INSIGHT</span>
                          <div className="text-sm font-bold">
                            目前比較中，空拍起跳價差約{' '}
                            <span className="text-[#D4AF37] font-mono">
                              NT$ {(maxPrice - minPrice).toLocaleString()}
                            </span>
                            ；中桿最硬為{' '}
                            <span className="underline">
                              {comparedRackets.find((r) => r.stiffnessScore === maxStiff)?.name}
                            </span>
                            （{maxStiff}/10）。
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveTab('database')}
                          className="px-4 py-2 bg-white/15 hover:bg-white/25 rounded-lg font-bold"
                        >
                          + 繼續新增比較
                        </button>
                      </div>
                    )}

                    {/* 比較表格 */}
                    <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-xs">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50/70">
                            <th className="p-4 text-slate-400 font-bold w-32">比較維度</th>
                            {comparedRackets.map((r) => (
                              <th key={r.id} className="p-4 min-w-[220px] align-top">
                                <div className="flex justify-between items-start mb-2">
                                  <span className="px-2 py-0.5 bg-[#16382B] text-white rounded text-[10px] font-bold">
                                    {r.brand}
                                  </span>
                                  <button
                                    onClick={() => toggleCompare(r.id)}
                                    className="text-[11px] text-red-500 hover:underline font-normal"
                                  >
                                    移除
                                  </button>
                                </div>
                                <RacketBlueprint accentColor={r.accentColor} brand={r.brand} />
                                <div className="text-base font-extrabold text-[#16382B] mt-2 text-center">{r.name}</div>
                                <div className="text-[11px] text-slate-400 font-normal text-center">{r.generation}</div>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          <tr>
                            <td className="p-4 font-bold text-slate-600">台灣參考空拍價</td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4">
                                <span
                                  className={`font-extrabold text-sm ${
                                    r.priceMin === minPrice && comparedRackets.length > 1
                                      ? 'text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded'
                                      : 'text-slate-900'
                                  }`}
                                >
                                  {r.priceRange}
                                </span>
                                {r.priceMin === minPrice && comparedRackets.length > 1 && (
                                  <span className="block text-[10px] text-emerald-700 font-bold mt-1">價格最親民</span>
                                )}
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-bold text-slate-600">中桿硬度 (1-10)</td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4">
                                <div className="flex items-center space-x-2">
                                  <span
                                    className={`font-mono font-extrabold text-sm ${
                                      r.stiffnessScore === maxStiff && comparedRackets.length > 1
                                        ? 'text-amber-700 bg-amber-50 px-2 py-0.5 rounded'
                                        : ''
                                    }`}
                                  >
                                    {r.stiffnessScore} / 10
                                  </span>
                                  {r.stiffnessScore === maxStiff && comparedRackets.length > 1 && (
                                    <span className="text-[10px] font-bold text-amber-700">最硬挺</span>
                                  )}
                                </div>
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-bold text-slate-600">頭重感 (1-10)</td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4">
                                <div className="flex items-center space-x-2">
                                  <span
                                    className={`font-mono font-extrabold text-sm ${
                                      r.headHeavyScore === maxHead && comparedRackets.length > 1
                                        ? 'text-red-700 bg-red-50 px-2 py-0.5 rounded'
                                        : ''
                                    }`}
                                  >
                                    {r.headHeavyScore} / 10
                                  </span>
                                  {r.headHeavyScore === maxHead && comparedRackets.length > 1 && (
                                    <span className="text-[10px] font-bold text-red-700">最頭重下壓</span>
                                  )}
                                </div>
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-bold text-slate-600">上手門檻 (1-5)</td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4 font-mono font-bold">
                                Lv.{r.entryDifficulty} / 5
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-bold text-slate-600">可選重量與平衡</td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4 space-y-1">
                                {r.availableWeights.map((w) => (
                                  <div key={w.weight} className="text-slate-700">
                                    <b>{w.weight}：</b>
                                    {w.balancePoint}（上限 {w.maxTension}）
                                  </div>
                                ))}
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-bold text-slate-600">拍框結構</td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4 text-slate-700">{r.frameType}</td>
                            ))}
                          </tr>
                          <tr>
                            <td className="p-4 font-bold text-slate-600">首選推薦配線</td>
                            {comparedRackets.map((r) => (
                              <td key={r.id} className="p-4">
                                <div className="font-bold text-[#16382B]">{r.stringPairings[0]?.stringName}</div>
                                <div className="text-slate-500">{r.stringPairings[0]?.tension}</div>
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

        {/* ==================== 5. 知識與情報（合併百科、手感矩陣、新品情報 + 型號可點擊連結） ==================== */}
        {activeTab === 'wiki' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-8 shadow-xs">
            <div className="flex flex-wrap justify-between items-end gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-[#16382B] uppercase tracking-widest">
                  KNOWLEDGE & MARKET INTEL
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#16382B]">選拍知識庫與市場情報</h2>
                <p className="text-xs text-slate-500 mt-1">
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
                      wikiSection === sub.id ? 'bg-[#16382B] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>

            {wikiSection === 'guide' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed">
                <div className="p-5 rounded-2xl bg-[#F6F7F5] border border-slate-200 space-y-3">
                  <h3 className="text-base font-extrabold text-[#16382B]">1. 穿線磅數怎麼選？</h3>
                  <p className="text-slate-600">
                    <b>19–22 磅（低磅高彈）：</b>線床形變大，利用「床墊彈簧效應」輕鬆把高遠球彈至底線，最適合初學者。
                  </p>
                  <p className="text-slate-600">
                    <b>23–25 磅（主流業餘）：</b>兼顧彈性與控球落點，適合多數社團球友。
                  </p>
                  <p className="text-slate-600">
                    <b>26 磅以上（高張力）：</b>力量傳導零延遲，但需具備完整小臂內旋發力，代表拍如{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[1])} className="font-bold text-[#16382B] underline">
                      Astrox 88D Pro 三代
                    </button>
                    。
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F6F7F5] border border-slate-200 space-y-3">
                  <h3 className="text-base font-extrabold text-[#16382B]">2. 中桿軟硬與世代差異</h3>
                  <p className="text-slate-600">
                    中桿越軟越容易借力甩出球速（如入門首選{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[8])} className="font-bold text-[#16382B] underline">
                      Arcsaber 7 Play
                    </button>
                    ）；中桿越硬則回彈越快、連貫越精準（如{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[3])} className="font-bold text-[#16382B] underline">
                      Astrox 100ZZ
                    </button>
                    ）。
                  </p>
                  <p className="text-slate-600">
                    購買前務必確認「世代版本」，例如二代與三代在拍框厚度與平衡點上都有明顯調校差異。
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F6F7F5] border border-slate-200 space-y-3">
                  <h3 className="text-base font-extrabold text-[#16382B]">3. 拍框結構決定揮速</h3>
                  <p className="text-slate-600">
                    <b>破風框：</b>揮拍風阻小、平抽封網極快，代表如{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[4])} className="font-bold text-[#16382B] underline">
                      Nanoflare 800 Pro
                    </button>{' '}
                    與{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[10])} className="font-bold text-[#16382B] underline">
                      神速 100X
                    </button>
                    。
                  </p>
                  <p className="text-slate-600">
                    <b>複合框：</b>結合破風揮速與盒框穩定度，代表如{' '}
                    <button onClick={() => openRacketDetail(RACKETS_DB[0])} className="font-bold text-[#16382B] underline">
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
                    <IconSliders className="w-5 h-5 text-[#16382B]" />
                    <span className="text-xs font-bold text-slate-700">套用資料庫球拍參數：</span>
                    <select
                      value={matrixRacketId}
                      onChange={(e) => {
                        const found = RACKETS_DB.find((r) => r.id === e.target.value);
                        if (found) {
                          setMatrixRacketId(found.id);
                          setMatrixStiffness(found.stiffnessScore);
                        }
                      }}
                      className="p-2 border border-slate-300 rounded-lg text-xs font-bold bg-white"
                    >
                      {RACKETS_DB.map((r) => (
                        <option key={r.id} value={r.id}>
                          [{r.brand}] {r.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    教學參考工具：觀察磅數與中桿剛性交互帶來的出球傾向
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6">
                    <div className="relative w-full aspect-square max-w-[380px] mx-auto bg-[#F6F7F5] border-2 border-slate-300 rounded-2xl overflow-hidden select-none">
                      <div className="absolute top-3 left-3 text-[10px] font-bold text-slate-400">低磅借力 × 硬桿</div>
                      <div className="absolute top-3 right-3 text-[10px] font-bold text-amber-700">高張力精準 × 硬桿</div>
                      <div className="absolute bottom-3 left-3 text-[10px] font-bold text-emerald-700">低磅高彈 × 軟桿省力</div>
                      <div className="absolute bottom-3 right-3 text-[10px] font-bold text-blue-700">高張力快彈 × 彈性桿</div>

                      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-slate-300" />
                      <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-slate-300" />

                      <div
                        style={{
                          left: `${((matrixTension - 18) / 12) * 86 + 7}%`,
                          top: `${100 - (matrixStiffness * 8.6 + 7)}%`,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-150 flex flex-col items-center"
                      >
                        <div className="w-4 h-4 rounded-full bg-[#16382B] border-2 border-[#D4AF37] shadow" />
                        <span className="mt-1 px-2 py-0.5 bg-[#16382B] text-white text-[10px] font-bold rounded whitespace-nowrap">
                          {matrixTension} lbs · 硬度 {matrixStiffness}/10
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span>穿線磅數 (X 軸)</span>
                        <span className="font-mono text-[#16382B]">{matrixTension} lbs</span>
                      </div>
                      <input
                        type="range"
                        min={18}
                        max={30}
                        value={matrixTension}
                        onChange={(e) => setMatrixTension(Number(e.target.value))}
                        className="w-full accent-[#16382B]"
                      />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span>中桿硬度等級 (Y 軸)</span>
                        <span className="font-mono text-[#16382B]">{matrixStiffness} / 10</span>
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
                      <div className="font-extrabold text-sm text-[#16382B]">目前配置擊球物理傾向</div>
                      <p className="text-slate-600 leading-relaxed">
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
                  <div key={i} className="p-5 rounded-2xl bg-[#F6F7F5] border border-slate-200 space-y-2">
                    <span className="text-[11px] font-mono font-bold text-amber-700">{article.date}</span>
                    <h3 className="text-base font-extrabold text-[#16382B]">{article.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{article.body}</p>
                    <button
                      onClick={() => {
                        const r = RACKETS_DB.find((item) => item.id === article.racketId);
                        if (r) openRacketDetail(r);
                      }}
                      className="text-xs font-bold text-[#16382B] hover:underline pt-1 inline-flex items-center space-x-1"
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

      {/* ==================== 全站底部浮動比較列（加入 1–3 支後浮出，停留在原頁繼續瀏覽） ==================== */}
      {compareIds.length > 0 && activeTab !== 'compare' && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-3xl bg-[#16382B] text-white rounded-2xl px-4 py-3 shadow-2xl border border-emerald-700/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <span className="text-xs font-bold text-[#D4AF37] mr-1">比較清單 ({compareIds.length}/3)：</span>
            {comparedRackets.map((r) => (
              <span
                key={r.id}
                className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-white/15 rounded-lg text-xs font-semibold"
              >
                <span>{r.name}</span>
                <button
                  onClick={() => toggleCompare(r.id)}
                  className="text-slate-300 hover:text-white ml-1 font-bold"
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
              className="text-xs text-slate-300 hover:text-white px-2 py-1"
            >
              清空
            </button>
            <button
              onClick={() => setActiveTab('compare')}
              className="px-4 py-2 bg-[#D4AF37] text-slate-950 text-xs font-extrabold rounded-xl hover:opacity-95 transition flex items-center space-x-1.5"
            >
              <IconScale className="w-3.5 h-3.5" />
              <span>開始比較</span>
            </button>
          </div>
        </div>
      )}

      {/* ==================== 第二層：單品詳情視窗（可切換 3U/4U/5U、2-3組配線、同定位替代拍） ==================== */}
      {detailRacket && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 bg-[#16382B] text-white text-xs font-bold rounded">
                    {detailRacket.brand} · {detailRacket.levelTag}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{detailRacket.generation}</span>
                </div>
                <h3 className="text-2xl font-extrabold text-[#16382B] mt-2">{detailRacket.name}</h3>
                <p className="text-sm font-bold text-slate-700 mt-0.5">
                  台灣參考空拍價：{detailRacket.priceRange}
                </p>
              </div>
              <button
                onClick={() => setDetailRacket(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-600"
              >
                ✕
              </button>
            </div>

            {/* 圖片與量化能力刻度 */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <RacketBlueprint accentColor={detailRacket.accentColor} brand={detailRacket.brand} />
              </div>
              <div className="sm:col-span-7 space-y-3">
                <SegmentedMeter label="中桿硬度" value={detailRacket.stiffnessScore} lowText="偏軟" highText="特硬" />
                <SegmentedMeter label="頭重感" value={detailRacket.headHeavyScore} lowText="頭輕" highText="極頭重" accentClass="bg-amber-600" />
                <SegmentedMeter label="上手門檻" value={detailRacket.entryDifficulty} max={5} lowText="新手友善" highText="職業級難度" accentClass="bg-slate-700" />
              </div>
            </div>

            {/* 依 3U / 4U / 5U 切換獨立規格 */}
            <div className="bg-[#F6F7F5] p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#16382B]">選擇重量版本檢視對應參數：</span>
                <div className="flex space-x-1.5">
                  {detailRacket.availableWeights.map((w) => (
                    <button
                      key={w.weight}
                      onClick={() => setSelectedDetailWeight(w.weight)}
                      className={`px-3 py-1 rounded-lg font-mono text-xs font-extrabold transition ${
                        selectedDetailWeight === w.weight
                          ? 'bg-[#16382B] text-white'
                          : 'bg-white text-slate-700 border border-slate-300'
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
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs bg-white p-3 rounded-lg border border-slate-200/80">
                    <div>
                      <span className="text-slate-400 block text-[10px]">空拍平衡點</span>
                      <span className="font-bold text-slate-800">{activeSpec.balancePoint}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">原廠建議最高磅數</span>
                      <span className="font-bold text-slate-800">{activeSpec.maxTension}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">版本揮感定位</span>
                      <span className="font-bold text-[#16382B]">{activeSpec.swingNote}</span>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* 適合與不建議族群 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="font-extrabold text-emerald-950">適合族群</div>
                <p className="text-emerald-900 leading-relaxed">{detailRacket.suitableFor}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-red-50/60 border border-red-200 space-y-1">
                <div className="font-extrabold text-red-950">較不建議族群</div>
                <p className="text-red-900 leading-relaxed">{detailRacket.notRecommendedFor}</p>
              </div>
            </div>

            {/* 多組推薦配線與磅數 */}
            <div className="space-y-2 text-xs">
              <div className="font-extrabold text-[#16382B]">推薦羽球線與磅數搭配（{detailRacket.stringPairings.length} 組實戰方案）：</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {detailRacket.stringPairings.map((sp, i) => (
                  <div key={i} className="p-3 rounded-xl border border-slate-200 bg-white space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900">{sp.stringName}</span>
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-900 rounded font-bold text-[10px]">
                        {sp.tag}
                      </span>
                    </div>
                    <div className="font-mono font-bold text-[#16382B]">{sp.tension}</div>
                    <p className="text-slate-500 text-[11px]">{sp.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 跨品牌同定位替代拍 */}
            {detailRacket.alternatives.length > 0 && (
              <div className="space-y-2 text-xs">
                <div className="font-extrabold text-[#16382B]">跨品牌同定位替代拍（平替 / 競品參考）：</div>
                <div className="flex flex-wrap gap-2">
                  {detailRacket.alternatives.map((altId) => {
                    const alt = RACKETS_DB.find((r) => r.id === altId);
                    if (!alt) return null;
                    return (
                      <button
                        key={alt.id}
                        onClick={() => openRacketDetail(alt)}
                        className="px-3 py-2 rounded-xl border border-slate-200 hover:border-[#16382B] bg-slate-50 text-left transition"
                      >
                        <div className="font-bold text-[#16382B]">{alt.brand} {alt.name}</div>
                        <div className="text-[10px] text-slate-500">{alt.priceRange}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 購買通路與資料更新日 */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
              <div className="font-bold text-slate-800">台灣實體經銷與穿線參考：</div>
              <p>大台北地區（大翔羽球、一線花羽球）、中台灣（無差別體育）等認證經銷門市皆提供現場試揮與專業電腦穿線服務。</p>
              <div className="text-[10px] text-slate-400 pt-1">資料最後檢核更新：{detailRacket.updatedAt}</div>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                onClick={() => {
                  toggleCompare(detailRacket.id);
                  setDetailRacket(null);
                }}
                className="flex-1 py-3 bg-[#16382B] text-white text-xs font-bold rounded-xl hover:bg-[#1e4a39]"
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
                className="px-4 py-3 border border-slate-300 text-slate-600 text-xs font-bold rounded-xl hover:bg-slate-50"
              >
                規格勘誤回報
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 規格勘誤 / 許願新增型號表單 Modal ==================== */}
      {showFeedbackModal && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-[#16382B]">規格勘誤 ＆ 許願新增型號</h3>
              <button
                onClick={() => {
                  setShowFeedbackModal(false);
                  setFeedbackSubmitted(false);
                }}
                className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>

            {feedbackSubmitted ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                  <IconCheck className="w-5 h-5" />
                </div>
                <div className="font-bold text-[#16382B]">已收到你的回報與許願！</div>
                <p className="text-xs text-slate-500">我們會在下一次資料庫例行更新時進行查核與收錄。</p>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <div className="flex gap-2">
                  <button
                    onClick={() => setFeedbackType('wish')}
                    className={`flex-1 py-2 rounded-lg font-bold border ${
                      feedbackType === 'wish' ? 'bg-[#16382B] text-white border-[#16382B]' : 'border-slate-300 text-slate-600'
                    }`}
                  >
                    許願新增球拍/球線
                  </button>
                  <button
                    onClick={() => setFeedbackType('fix')}
                    className={`flex-1 py-2 rounded-lg font-bold border ${
                      feedbackType === 'fix' ? 'bg-[#16382B] text-white border-[#16382B]' : 'border-slate-300 text-slate-600'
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
                  className="w-full p-3 border border-slate-300 rounded-xl text-xs"
                />

                <button
                  onClick={() => {
                    if (feedbackContent.trim()) {
                      setFeedbackSubmitted(true);
                      setFeedbackContent('');
                    }
                  }}
                  className="w-full py-3 bg-[#16382B] text-white font-bold rounded-xl hover:bg-[#1e4a39]"
                >
                  送出回報
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== 頁尾（含資料最後更新日與勘誤/許願入口） ==================== */}
      <footer className="bg-[#16382B] text-slate-300 py-8 text-xs border-t border-emerald-950 mt-16">
        <div className="max-w-6xl mx-auto px-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="font-extrabold text-white">拍面 PaiMian | 台灣羽球裝備探索與智慧選拍</div>
            <div className="text-slate-400">
              資料最後更新日期：2026 年 12 月 2 日 · 台灣參考空拍價僅供預算評估，實際成交價依各實體門市為準。
            </div>
          </div>

          <button
            onClick={() => {
              setFeedbackSubmitted(false);
              setShowFeedbackModal(true);
            }}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/15 transition shrink-0"
          >
            規格勘誤 / 許願新增型號
          </button>
        </div>
      </footer>
    </div>
  );
}
EOF