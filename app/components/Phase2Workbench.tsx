'use client';

import React, { useMemo, useState } from 'react';
import {
  PHASE2_NAV_ITEMS,
  PHASE2_RACKET_OVERRIDES,
  STRING_GEAR_DB,
  type Phase2NavKey,
  type WeightTierSpec,
} from '../data/phase2Specs';

export interface Phase2RacketLike {
  id: string;
  image?: string;
  brand: string;
  series: string;
  name: string;
  generation: string;
  stiffnessScore: number;
  headHeavyScore: number;
  priceMin: number;
  priceMax: number;
  priceRange: string;
}

function buildFallbackTiers(racket: Phase2RacketLike): WeightTierSpec[] {
  const headLabel =
    racket.headHeavyScore >= 8
      ? '極頭重'
      : racket.headHeavyScore >= 6
        ? '偏頭重'
        : racket.headHeavyScore <= 4
          ? '平衡偏輕'
          : '平衡';
  return [
    {
      tier: '4U',
      avgWeight: '約 83g',
      grip: 'G5',
      recommendedTension: '20–28 lbs',
      balanceLabel: headLabel,
      bareFramePriceMin: racket.priceMin,
      bareFramePriceMax: racket.priceMax,
    },
    {
      tier: '3U',
      avgWeight: '約 88g',
      grip: 'G5',
      recommendedTension: '21–29 lbs',
      balanceLabel: `${headLabel}（揮重較高）`,
      bareFramePriceMin: racket.priceMin + 100,
      bareFramePriceMax: racket.priceMax + 100,
    },
  ];
}

function ScaleBar({
  label,
  value,
  max = 10,
  tone,
}: {
  label: string;
  value: number;
  max?: number;
  tone: 'emerald' | 'amber';
}) {
  const filled = Math.max(0, Math.min(max, Math.round(value)));
  const activeColor = tone === 'emerald' ? 'bg-[#16382B]' : 'bg-amber-500';
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
        <span>{label}</span>
        <span className="tabular-nums font-semibold text-slate-900">
          {value} / {max}
        </span>
      </div>
      <div className="grid grid-cols-10 gap-1" role="meter" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
        {Array.from({ length: max }).map((_, idx) => (
          <span
            key={idx}
            className={`h-2 rounded-xs ${idx < filled ? activeColor : 'bg-slate-200'}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Phase2Workbench({ rackets }: { rackets: Phase2RacketLike[] }) {
  const [activeNav, setActiveNav] = useState<Phase2NavKey>('home');
  const [gearTab, setGearTab] = useState<'rackets' | 'strings'>('rackets');
  const [tierById, setTierById] = useState<Record<string, '3U' | '4U'>>({});
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [brandFilter, setBrandFilter] = useState<string>('ALL');

  const gen2Racket = useMemo(
    () =>
      rackets.find((r) => r.id === 'yonex-astrox-88d-pro-ii') ||
      rackets.find((r) => r.name.includes('88D Pro II')) ||
      rackets[0],
    [rackets]
  );

  const brands = useMemo(
    () => ['ALL', ...Array.from(new Set(rackets.map((r) => r.brand)))],
    [rackets]
  );

  const filteredRackets = useMemo(() => {
    const list =
      brandFilter === 'ALL'
        ? rackets
        : rackets.filter((r) => r.brand === brandFilter);
    return list.slice(0, 12);
  }, [rackets, brandFilter]);

  const compareList = useMemo(
    () => compareIds.map((id) => rackets.find((r) => r.id === id)).filter(Boolean) as Phase2RacketLike[],
    [compareIds, rackets]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const getTierSpec = (racket: Phase2RacketLike): WeightTierSpec => {
    const meta = PHASE2_RACKET_OVERRIDES[racket.id];
    const tiers = meta?.tiers ?? buildFallbackTiers(racket);
    const chosen = tierById[racket.id] ?? '4U';
    return tiers.find((t) => t.tier === chosen) ?? tiers[0];
  };

  const getGenLabel = (racket: Phase2RacketLike): string =>
    PHASE2_RACKET_OVERRIDES[racket.id]?.generationLabel ?? racket.generation;

  const maxStiff = compareList.length > 1 ? Math.max(...compareList.map((r) => r.stiffnessScore)) : null;
  const maxHead = compareList.length > 1 ? Math.max(...compareList.map((r) => r.headHeavyScore)) : null;
  const minPrice = compareList.length > 1 ? Math.min(...compareList.map((r) => r.priceMin)) : null;
  const maxPrice = compareList.length > 1 ? Math.max(...compareList.map((r) => r.priceMin)) : null;

  return (
    <section
      id="phase2-workbench"
      className="mx-auto my-6 max-w-7xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
    >
      <nav
        aria-label="第二階段精簡導覽"
        className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4"
      >
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#16382B]" />
          <span className="text-sm font-bold tracking-tight text-slate-900">
            拍面 PaiMian 升級工作台
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PHASE2_NAV_ITEMS.map((nav) => {
            const active = activeNav === nav.key;
            return (
              <button
                key={nav.key}
                type="button"
                onClick={() => setActiveNav(nav.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#16382B] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {nav.label}
              </button>
            );
          })}
        </div>
      </nav>

      {activeNav === 'home' && gen2Racket && (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <p className="inline-block rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-[#16382B]">
              世代／3U／4U 分層檢索
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              3 秒快篩羽球拍硬度、頭重與參考空拍價
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              列表只保留品牌、世代、重量切換、硬度與頭重刻度條及空拍價區間；勾選卡片右下角「+加入比較」，即可在底部浮動條一鍵檢視差異。
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveNav('database')}
                className="rounded-lg bg-[#16382B] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                瀏覽裝備資料庫（球拍／球線）
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleCompare(gen2Racket.id);
                  setActiveNav('compare');
                }}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                +加入比較：88D Pro 二代
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-5">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-[#16382B]">
                {gen2Racket.brand} · {getGenLabel(gen2Racket)}
              </span>
              <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600">
                {PHASE2_RACKET_OVERRIDES[gen2Racket.id]?.itemCode ?? 'PRO'}
              </span>
            </div>
            {gen2Racket.image && (
              <div className="racket-stage-box mb-3 flex h-44 w-full items-center justify-center p-2">
                <img
                  src={gen2Racket.image}
                  alt={gen2Racket.name}
                  className="racket-stage-photo h-full w-full object-contain mix-blend-multiply"
                />
              </div>
            )}
            <h3 className="text-base font-bold text-slate-900">{gen2Racket.name}</h3>
            <p className="mb-3 text-xs text-slate-600">
              參考空拍價：{getTierSpec(gen2Racket).bareFramePriceMin.toLocaleString()}–
              {getTierSpec(gen2Racket).bareFramePriceMax.toLocaleString()} 元（{getTierSpec(gen2Racket).tier}）
            </p>
            <div className="space-y-2">
              <ScaleBar label="中桿硬度" value={gen2Racket.stiffnessScore} tone="emerald" />
              <ScaleBar label="頭重感" value={gen2Racket.headHeavyScore} tone="amber" />
            </div>
          </div>
        </div>
      )}

      {(activeNav === 'database' || activeNav === 'finder') && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setGearTab('rackets')}
                className={`rounded-md px-3 py-1 text-xs font-semibold ${
                  gearTab === 'rackets' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                球拍（{rackets.length}）
              </button>
              <button
                type="button"
                onClick={() => setGearTab('strings')}
                className={`rounded-md px-3 py-1 text-xs font-semibold ${
                  gearTab === 'strings' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                球線（{STRING_GEAR_DB.length}）
              </button>
            </div>
            {gearTab === 'rackets' && (
              <div className="flex flex-wrap gap-1.5">
                {brands.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBrandFilter(b)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                      brandFilter === b
                        ? 'bg-[#16382B] text-white'
                        : 'border border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {b === 'ALL' ? '全部品牌' : b}
                  </button>
                ))}
              </div>
            )}
          </div>

          {gearTab === 'rackets' ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filteredRackets.map((racket) => {
                const tierSpec = getTierSpec(racket);
                const selected = compareIds.includes(racket.id);
                return (
                  <article
                    key={racket.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5"
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[#16382B]">{racket.brand}</span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">
                          {getGenLabel(racket)}
                        </span>
                      </div>
                      {racket.image && (
                        <div className="racket-stage-box mb-2 flex h-36 w-full items-center justify-center p-1.5">
                          <img
                            src={racket.image}
                            alt={racket.name}
                            className="racket-stage-photo h-full w-full object-contain mix-blend-multiply"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <h3 className="mb-2 line-clamp-2 min-h-[2.4rem] text-sm font-bold leading-snug text-slate-900">
                        {racket.name}
                      </h3>
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex rounded border border-slate-200 p-0.5 text-[11px]">
                          {(['4U', '3U'] as const).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setTierById((prev) => ({ ...prev, [racket.id]: t }))}
                              className={`rounded px-2 py-0.5 font-semibold ${
                                tierSpec.tier === t ? 'bg-[#16382B] text-white' : 'text-slate-600'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                        <span className="text-[11px] font-semibold tabular-nums text-slate-700">
                          NT$ {tierSpec.bareFramePriceMin.toLocaleString()}–
                          {tierSpec.bareFramePriceMax.toLocaleString()}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <ScaleBar label="中桿硬度" value={racket.stiffnessScore} tone="emerald" />
                        <ScaleBar label="頭重感" value={racket.headHeavyScore} tone="amber" />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCompare(racket.id)}
                      className={`mt-3 w-full rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                        selected
                          ? 'bg-emerald-50 text-[#16382B] ring-1 ring-[#16382B]'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {selected ? '已加入比較' : '+加入比較'}
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3 font-semibold">品牌</th>
                    <th className="py-2 pr-3 font-semibold">球線型號</th>
                    <th className="py-2 pr-3 font-semibold">線徑</th>
                    <th className="py-2 pr-3 font-semibold">特性</th>
                    <th className="py-2 pr-3 font-semibold">配色（色名＋色塊）</th>
                    <th className="py-2 pr-3 font-semibold">反彈 / 耐打</th>
                    <th className="py-2 font-semibold">參考含穿價</th>
                  </tr>
                </thead>
                <tbody>
                  {STRING_GEAR_DB.map((st) => (
                    <tr key={st.id} className="border-b border-slate-100 text-slate-800">
                      <td className="py-2.5 pr-3 font-semibold">{st.brand}</td>
                      <td className="py-2.5 pr-3 font-bold">{st.name}</td>
                      <td className="py-2.5 pr-3 tabular-nums">{st.gaugeMm}</td>
                      <td className="py-2.5 pr-3">{st.category}</td>
                      <td className="py-2.5 pr-3">
                        <div className="flex flex-wrap gap-1.5">
                          {st.colors.map((c) => (
                            <span key={c.name} className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-800">
                              <span>{c.name}</span>
                              <span className="inline-block h-3.5 w-3.5 shrink-0 rounded-[3px] border border-slate-400/80" style={{ backgroundColor: c.hex }} />
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-2.5 pr-3 tabular-nums">
                        {st.repulsionScore} / {st.durabilityScore}
                      </td>
                      <td className="py-2.5 tabular-nums">{st.priceRange}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeNav === 'compare' && (
        <div className="space-y-3">
          {compareList.length < 2 ? (
            <p className="rounded-lg bg-slate-50 p-4 text-xs text-slate-600">
              請先在「裝備資料庫」點擊至少 2 支球拍的「+加入比較」，系統會自動標亮更硬、更頭重與價差。
            </p>
          ) : (
            <div className="space-y-2">
              {minPrice !== null && maxPrice !== null && (
                <p className="text-xs font-semibold text-[#16382B]">
                  目前比較最低起始空拍價差：NT$ {(maxPrice - minPrice).toLocaleString()}
                </p>
              )}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-3 font-semibold">項目</th>
                      {compareList.map((r) => (
                        <th key={r.id} className="py-2 pr-3 font-bold text-slate-900">
                          {r.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <td className="py-2 pr-3 font-medium text-slate-600">世代</td>
                      {compareList.map((r) => (
                        <td key={r.id} className="py-2 pr-3">
                          {getGenLabel(r)}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2 pr-3 font-medium text-slate-600">硬度（滿分 10）</td>
                      {compareList.map((r) => (
                        <td
                          key={r.id}
                          className={`py-2 pr-3 tabular-nums ${
                            r.stiffnessScore === maxStiff
                              ? 'bg-emerald-50 font-bold text-[#16382B]'
                              : ''
                          }`}
                        >
                          {r.stiffnessScore}
                          {r.stiffnessScore === maxStiff ? '（更硬）' : ''}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2 pr-3 font-medium text-slate-600">頭重（滿分 10）</td>
                      {compareList.map((r) => (
                        <td
                          key={r.id}
                          className={`py-2 pr-3 tabular-nums ${
                            r.headHeavyScore === maxHead
                              ? 'bg-amber-50 font-bold text-amber-800'
                              : ''
                          }`}
                        >
                          {r.headHeavyScore}
                          {r.headHeavyScore === maxHead ? '（更頭重）' : ''}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2 pr-3 font-medium text-slate-600">參考空拍價區間</td>
                      {compareList.map((r) => {
                        const sp = getTierSpec(r);
                        return (
                          <td key={r.id} className="py-2 pr-3 tabular-nums">
                            NT$ {sp.bareFramePriceMin.toLocaleString()}–
                            {sp.bareFramePriceMax.toLocaleString()}（{sp.tier}）
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {activeNav === 'guides' && (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="mb-1 text-sm font-bold text-slate-900">
              Astrox 88D Pro 二代與三代怎麼分
            </h3>
            <p className="text-xs leading-relaxed text-slate-600">
              二代（2021，型號 AX88D-P）採用 Namd 中桿與駱駝金塗裝；三代（2024，型號 3AX88D-P）改為 2G-Namd FLEX FORCE 與黑銀塗裝。台灣常見規格皆為 3U G5（21–29 lbs）與 4U G5（20–28 lbs）。
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="mb-1 text-sm font-bold text-slate-900">
              3U 與 4U 重量切換原則
            </h3>
            <p className="text-xs leading-relaxed text-slate-600">
              雙打後場連貫與防守反抽優先選 4U（約 83g）；單打或追求單拍重壓終結再上 3U（約 88g）。
            </p>
          </div>
        </div>
      )}

      {compareList.length > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-50 mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-white shadow-lg">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold">已選比較（{compareList.length}/3）：</span>
            {compareList.map((r) => (
              <span key={r.id} className="rounded bg-slate-800 px-2 py-0.5">
                {r.name}
              </span>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="rounded px-2 py-1 text-xs text-slate-300 hover:text-white"
            >
              清空
            </button>
            <button
              type="button"
              onClick={() => setActiveNav('compare')}
              className="rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              前往比較
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
