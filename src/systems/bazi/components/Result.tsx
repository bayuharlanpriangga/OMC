import React, { useMemo, useState } from 'react';
import {
  BAZI_ELEMENT_META,
  OriasBaziArtwork,
  OriasCard,
  OriasTabPanel,
  OriasTabs,
  type OriasBaziElement,
  type OriasBaziHanzi,
  type OriasTabOption,
} from '@bayuharlanpriangga/orias-ui';
import {
  BaZiCalculationResult,
  BaZiInteractionEntry,
  BaZiInteractionProximity,
  BaZiPillar,
  BaZiShenShaEntry,
  BaZiShenShaTier,
  PillarKey,
  TenGodGroup,
  WuXingElement,
} from '../types';
import { calculateBaZi } from '../calculators';
import { ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';

type BaZiTabId = 'elements' | 'shensha' | 'interactions';
type ShenShaFilter = 'all' | BaZiShenShaTier;
type TenGodSortMode = 'percentage' | 'group';

const WU_XING_ORDER: WuXingElement[] = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];

const ELEMENT_TO_ORIAS: Record<WuXingElement, OriasBaziElement> = {
  Wood: 'wood',
  Fire: 'fire',
  Earth: 'earth',
  Metal: 'metal',
  Water: 'water',
};

const ELEMENT_BAR_COLOR: Record<WuXingElement, string> = {
  Wood: '#10B981',
  Fire: '#F43F5E',
  Earth: '#D97706',
  Metal: '#64748B',
  Water: '#0284C7',
};

const ELEMENT_TEXT_COLOR: Record<WuXingElement, string> = {
  Wood: 'text-emerald-700',
  Fire: 'text-rose-700',
  Earth: 'text-amber-700',
  Metal: 'text-slate-600',
  Water: 'text-sky-700',
};

const PILLAR_META: Record<
  BaZiPillar['title'],
  { key: PillarKey; chinese: string; label: string }
> = {
  'Year Pillar': { key: 'Year', chinese: '年柱', label: 'Tahun' },
  'Month Pillar': { key: 'Month', chinese: '月柱', label: 'Bulan' },
  'Day Pillar': { key: 'Day', chinese: '日柱', label: 'Hari' },
  'Hour Pillar': { key: 'Hour', chinese: '时柱', label: 'Jam' },
};

const PILLAR_SHORT_ID: Record<PillarKey, string> = {
  Year: 'Tahun',
  Month: 'Bulan',
  Day: 'Hari',
  Hour: 'Jam',
};

const GROUP_BAR_COLOR: Record<TenGodGroup, string> = {
  Companion: '#5227CC',
  Output: '#0EA5E9',
  Wealth: '#D97706',
  Power: '#E11D48',
  Resource: '#10B981',
};

const STRENGTH_SHORT: Record<BaZiCalculationResult['dayMasterStrength'], string> = {
  Strong: 'Kuat',
  Balanced: 'Seimbang',
  Weak: 'Lemah',
};

export const BaZiResult: React.FC<SystemResultPageProps<BaZiCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const data = useMemo<BaZiCalculationResult>(() => {
    if (
      result.data?.tenGodsDistribution &&
      result.data?.shenSha &&
      result.data?.calculationMeta
    ) {
      return result.data;
    }
    if (result.profiles?.[0]) {
      return calculateBaZi(result.profiles[0]);
    }
    return result.data;
  }, [result]);

  const [activeTab, setActiveTab] = useState<BaZiTabId>('elements');
  const [tabDirection, setTabDirection] = useState<1 | -1>(1);
  const [shenShaFilter, setShenShaFilter] = useState<ShenShaFilter>('all');
  const [tenGodSort, setTenGodSort] = useState<TenGodSortMode>('percentage');

  const {
    pillars,
    dayMaster,
    dayMasterStrength,
    elementPercentages,
    favorableElements,
    unfavorableElements,
    tenGodsDistribution = [],
    tenGodsGroupSummary = [],
    dominantTenGod,
    shenSha = [],
    interactions = [],
    calculationMeta,
  } = data;

  const tabs = useMemo<readonly OriasTabOption<BaZiTabId>[]>(
    () => [
      { id: 'elements', label: 'Elemen & Ten Gods' },
      { id: 'shensha', label: `Shen Sha (${shenSha.length})` },
      { id: 'interactions', label: `Interaksi (${interactions.length})` },
    ],
    [shenSha.length, interactions.length]
  );

  const shenShaTierCounts = useMemo(
    () => ({
      all: shenSha.length,
      Core: shenSha.filter((s) => (s.tier || 'Support') === 'Core').length,
      Key: shenSha.filter((s) => (s.tier || 'Support') === 'Key').length,
      Support: shenSha.filter((s) => (s.tier || 'Support') === 'Support').length,
      Reference: shenSha.filter((s) => (s.tier || 'Support') === 'Reference').length,
    }),
    [shenSha]
  );

  const filteredShenSha = useMemo(() => {
    if (shenShaFilter === 'all') return shenSha;
    return shenSha.filter((s) => (s.tier || 'Support') === shenShaFilter);
  }, [shenSha, shenShaFilter]);

  const sortedTenGods = useMemo(() => {
    if (tenGodSort === 'group') return tenGodsDistribution;
    return [...tenGodsDistribution].sort(
      (a, b) => b.percentage - a.percentage || b.weight - a.weight
    );
  }, [tenGodsDistribution, tenGodSort]);

  const renderPillarCard = (pillar: BaZiPillar, isDayMasterPillar = false) => {
    const meta = PILLAR_META[pillar.title];

    if (pillar.isUnknown || !pillar.heavenlyStem || !pillar.earthlyBranch) {
      return (
        <OriasCard
          key={pillar.title}
          className="flex flex-col justify-between p-3 sm:p-4"
        >
          <div className="flex items-center justify-between border-b border-[#EEF1F6] pb-2">
            <span className="text-xs font-bold text-[#545A6E]">{meta.label}</span>
            <span className="font-display text-xs font-semibold text-[#9BA2B5]">
              {meta.chinese}
            </span>
          </div>

          <div className="my-auto py-6 text-center">
            <p className="text-xs font-semibold text-[#1A1429]">Jam tidak diketahui</p>
          </div>
        </OriasCard>
      );
    }

    const stem = pillar.heavenlyStem;
    const branch = pillar.earthlyBranch;

    return (
      <OriasCard
        key={pillar.title}
        selected={isDayMasterPillar}
        className="flex flex-col p-3 sm:p-4"
      >
        {/* Pillar Header */}
        <div className="flex items-center justify-between border-b border-[#EEF1F6] pb-2">
          <div className="flex items-center gap-1">
            <span
              className={`text-xs font-bold ${
                isDayMasterPillar ? 'text-[#5227CC]' : 'text-[#1A1429]'
              }`}
            >
              {meta.label}
            </span>
            {isDayMasterPillar && (
              <span className="text-[11px] font-medium text-[#5227CC]">· Diri</span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {pillar.isVoid && (
              <span className="text-[10px] font-semibold text-amber-700">空亡</span>
            )}
            <span className="font-display text-xs font-semibold text-[#7A8196]">
              {meta.chinese}
            </span>
          </div>
        </div>

        {/* Ten God */}
        <p
          className={`truncate py-1.5 text-[11px] font-semibold ${
            isDayMasterPillar ? 'text-[#5227CC]' : 'text-[#545A6E]'
          }`}
        >
          {isDayMasterPillar
            ? 'Day Master · 日主'
            : `${stem.tenGodShort || stem.tenGod} · ${stem.tenGodChinese || ''}`}
        </p>

        {/* Heavenly Stem */}
        <div className="flex items-center gap-2 py-1.5 sm:gap-2.5 sm:py-2">
          <div className="h-9 w-9 shrink-0 sm:h-11 sm:w-11">
            <OriasBaziArtwork
              symbol={stem.chinese as OriasBaziHanzi}
              showAura
              showSparkles={isDayMasterPillar}
              animated={isDayMasterPillar}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-bold text-[#1A1429] sm:text-base">
              {stem.name} <span className="font-normal text-[#545A6E]">{stem.chinese}</span>
            </p>
            <p className={`truncate text-[11px] font-medium ${ELEMENT_TEXT_COLOR[stem.element]}`}>
              {stem.yinYang} {stem.element}
            </p>
          </div>
        </div>

        {/* Earthly Branch */}
        <div className="flex items-center gap-2 border-t border-[#EEF1F6] py-1.5 sm:gap-2.5 sm:py-2">
          <div className="h-9 w-9 shrink-0 sm:h-11 sm:w-11">
            <OriasBaziArtwork
              symbol={branch.chinese as OriasBaziHanzi}
              showAura
              showSparkles={false}
              animated={false}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-bold text-[#1A1429] sm:text-base">
              {branch.name} <span className="font-normal text-[#545A6E]">{branch.chinese}</span>
            </p>
            <p className={`truncate text-[11px] font-medium ${ELEMENT_TEXT_COLOR[branch.element]}`}>
              {branch.zodiacAnimal} · {branch.element}
            </p>
          </div>
        </div>

        {/* Hidden Stems */}
        <div className="mt-2.5 space-y-1 border-t border-[#EEF1F6] pt-2">
          {branch.hiddenStems.map((hs, idx) => (
            <div
              key={`${hs.name}-${idx}`}
              className="flex items-center justify-between gap-1 text-[11px]"
            >
              <div className="flex min-w-0 items-center gap-1">
                <div className="h-4 w-4 shrink-0 sm:h-5 sm:w-5">
                  <OriasBaziArtwork
                    symbol={hs.chinese as OriasBaziHanzi}
                    showAura={false}
                    showSparkles={false}
                    animated={false}
                  />
                </div>
                <span className="truncate font-semibold text-[#1A1429]">
                  {hs.name} {hs.chinese}
                </span>
              </div>
              <span className="shrink-0 text-[#7A8196]">{hs.tenGodChinese || hs.tenGodShort}</span>
            </div>
          ))}
        </div>

        {/* Na Yin & Life Stage */}
        {(pillar.naYin || pillar.lifeStage) && (
          <div className="mt-2 space-y-0.5 border-t border-[#EEF1F6] pt-2 text-[11px] text-[#7A8196]">
            {pillar.naYin && (
              <p className="truncate">
                <span className="font-medium text-[#1A1429]">{pillar.naYin}</span>{' '}
                {pillar.naYinChinese}
              </p>
            )}
            {pillar.lifeStage && (
              <p className="truncate">
                {pillar.lifeStage.name} · {pillar.lifeStage.chinese}
              </p>
            )}
          </div>
        )}
      </OriasCard>
    );
  };

  const renderTierLabel = (tier: BaZiShenShaTier = 'Support') => {
    if (tier === 'Core') {
      return <span className="text-[11px] font-bold text-[#5227CC]">Inti</span>;
    }
    if (tier === 'Key') {
      return <span className="text-[11px] font-semibold text-emerald-700">Kunci</span>;
    }
    if (tier === 'Reference') {
      return <span className="text-[11px] font-medium text-[#7A8196]">Referensi</span>;
    }
    return <span className="text-[11px] font-semibold text-[#545A6E]">Pendukung</span>;
  };

  const renderNatureLabel = (nature: BaZiShenShaEntry['nature']) => {
    if (nature === 'Auspicious') {
      return <span className="text-[11px] font-semibold text-emerald-700">Baik</span>;
    }
    if (nature === 'Challenging') {
      return <span className="text-[11px] font-semibold text-amber-700">Tantangan</span>;
    }
    return <span className="text-[11px] font-semibold text-[#5227CC]">Netral</span>;
  };

  const renderInteractionNature = (nature: BaZiInteractionEntry['nature']) => {
    if (nature === 'Harmonious') {
      return <span className="text-[11px] font-semibold text-emerald-700">Harmonis</span>;
    }
    if (nature === 'Transformative') {
      return <span className="text-[11px] font-semibold text-[#5227CC]">Transformatif</span>;
    }
    return <span className="text-[11px] font-semibold text-rose-700">Benturan</span>;
  };

  const proximityLabel = (proximity?: BaZiInteractionProximity) => {
    if (proximity === 'Direct') return 'Langsung';
    if (proximity === 'Formation') return 'Formasi';
    if (proximity === 'Distant') return 'Berjarak';
    return null;
  };

  return (
    <ResultLayout
      systemId="bazi"
      result={result}
      backdropSrc="/backgrounds/bazi-bg.webp"
      libraryTitle="Library BaZi"
      libraryDescription="Pelajari Batang Langit, Cabang Bumi, Ten Gods, dan Shen Sha."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Four Pillars First — 2x2 Grid on Mobile, 4 Columns on Desktop */}
      <section aria-label="Empat Pilar">
        <div className="mb-2.5 flex items-baseline justify-between gap-2">
          <h2 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
            Empat Pilar
          </h2>
          {calculationMeta && (
            <span className="text-[11px] text-[#7A8196]">
              {calculationMeta.solarTermName.split(' (')[0]} · {calculationMeta.solarTermChinese}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4">
          {renderPillarCard(pillars.year)}
          {renderPillarCard(pillars.month)}
          {renderPillarCard(pillars.day, true)}
          {renderPillarCard(pillars.hour)}
        </div>
      </section>

      {/* Compact Day Master Balance Strip */}
      <OriasCard className="p-3.5 sm:p-4">
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4 sm:gap-4">
          <div>
            <p className="text-[11px] text-[#7A8196]">Konstitusi {dayMaster.name}</p>
            <p className="mt-0.5 font-semibold text-[#1A1429]">
              {STRENGTH_SHORT[dayMasterStrength]}
              {calculationMeta && (
                <span className="tabular-nums text-[#5227CC]">
                  {' '}
                  ({calculationMeta.supportRatioPercent}%)
                </span>
              )}
            </p>
          </div>

          <div>
            <p className="text-[11px] text-[#7A8196]">Ten God Dominan</p>
            <p className="mt-0.5 truncate font-semibold text-[#1A1429]">
              {dominantTenGod
                ? `${dominantTenGod.name} (${dominantTenGod.percentage}%)`
                : '—'}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium text-emerald-700">Mendukung</p>
            <p className="mt-0.5 font-semibold text-[#1A1429]">
              {favorableElements.join(', ')}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium text-rose-700">Kurang Cocok</p>
            <p className="mt-0.5 font-semibold text-[#1A1429]">
              {unfavorableElements.join(', ')}
            </p>
          </div>
        </div>
      </OriasCard>

      {/* Horizontally Slidable Analytical Tabs */}
      <section aria-label="Analisis BaZi" className="space-y-3.5 sm:space-y-4">
        <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <OriasTabs
            tabs={tabs}
            value={activeTab}
            onChange={(next, dir) => {
              setTabDirection(dir);
              setActiveTab(next);
            }}
            ariaLabel="Tab Analisis BaZi"
            size="sm"
            wrap={false}
            className="w-max"
          />
        </div>

        <OriasTabPanel panelKey={activeTab} direction={tabDirection}>
          {/* TAB 1: Wu Xing & Ten Gods Percentages */}
          {activeTab === 'elements' && (
            <div className="space-y-4">
              {/* Wu Xing Compact Card */}
              <OriasCard className="p-3.5 sm:p-5">
                <h3 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
                  Lima Elemen (Wu Xing)
                </h3>

                <div className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-[#ECEFF5]">
                  {WU_XING_ORDER.map((elem) => {
                    const pct = elementPercentages[elem];
                    if (pct <= 0) return null;
                    return (
                      <div
                        key={elem}
                        style={{
                          width: `${pct}%`,
                          backgroundColor: ELEMENT_BAR_COLOR[elem],
                        }}
                        className="h-full"
                      />
                    );
                  })}
                </div>

                <div className="mt-3.5 space-y-2.5">
                  {WU_XING_ORDER.map((elem) => {
                    const pct = elementPercentages[elem];
                    const meta = BAZI_ELEMENT_META[ELEMENT_TO_ORIAS[elem]];
                    return (
                      <div key={elem} className="flex items-center gap-3 text-xs sm:text-sm">
                        <div className="flex w-20 shrink-0 items-center gap-2 sm:w-24">
                          <span
                            className="font-display text-base font-bold"
                            style={{ color: meta.palette.text }}
                          >
                            {meta.hanzi}
                          </span>
                          <span className="font-medium text-[#1A1429]">{elem}</span>
                        </div>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#ECEFF5]">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: ELEMENT_BAR_COLOR[elem],
                            }}
                          />
                        </div>
                        <span className="w-10 shrink-0 text-right tabular-nums font-bold text-[#1A1429]">
                          {pct}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </OriasCard>

              {/* Ten Gods Percentage Breakdown */}
              <OriasCard className="p-3.5 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
                    Ten Gods (十神)
                  </h3>

                  <div className="inline-flex rounded-lg border border-[#DCE2EC] bg-[#F4F5F8] p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setTenGodSort('percentage')}
                      className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                        tenGodSort === 'percentage'
                          ? 'bg-white text-[#1A1429] shadow-xs'
                          : 'text-[#545A6E]'
                      }`}
                    >
                      Tertinggi
                    </button>
                    <button
                      type="button"
                      onClick={() => setTenGodSort('group')}
                      className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                        tenGodSort === 'group'
                          ? 'bg-white text-[#1A1429] shadow-xs'
                          : 'text-[#545A6E]'
                      }`}
                    >
                      5 Grup
                    </button>
                  </div>
                </div>

                {tenGodsGroupSummary.length > 0 && (
                  <div className="mt-3">
                    <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#ECEFF5]">
                      {tenGodsGroupSummary.map((g) =>
                        g.percentage > 0 ? (
                          <div
                            key={g.group}
                            style={{
                              width: `${g.percentage}%`,
                              backgroundColor: GROUP_BAR_COLOR[g.group],
                            }}
                            className="h-full"
                          />
                        ) : null
                      )}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#545A6E]">
                      {tenGodsGroupSummary.map((g) => (
                        <span key={g.group} className="inline-flex items-center gap-1">
                          <span
                            className="h-2 w-2 rounded-xs"
                            style={{ backgroundColor: GROUP_BAR_COLOR[g.group] }}
                          />
                          {g.group}{' '}
                          <strong className="tabular-nums text-[#1A1429]">{g.percentage}%</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-3.5 divide-y divide-[#EEF1F6]">
                  {sortedTenGods.map((tg) => {
                    const isActive = tg.percentage > 0;
                    return (
                      <div key={tg.id} className={`py-2.5 ${isActive ? '' : 'opacity-45'}`}>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-baseline gap-1.5">
                            <span className="font-display text-sm font-bold text-[#1A1429]">
                              {tg.chinese}
                            </span>
                            <span className="truncate text-xs font-semibold text-[#1A1429] sm:text-sm">
                              {tg.name}
                            </span>
                            <span className="hidden text-xs text-[#7A8196] sm:inline">
                              · {tg.indonesian}
                            </span>
                          </div>
                          <span className="shrink-0 tabular-nums text-xs font-bold text-[#1A1429] sm:text-sm">
                            {tg.percentage}%
                          </span>
                        </div>

                        <div className="mt-1.5 flex items-center gap-3">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#ECEFF5]">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${Math.min(100, tg.percentage)}%`,
                                backgroundColor: GROUP_BAR_COLOR[tg.group],
                              }}
                            />
                          </div>
                          <span className="shrink-0 text-[11px] text-[#7A8196]">
                            {tg.pillars.length > 0
                              ? tg.pillars.map((p) => PILLAR_SHORT_ID[p]).join(', ')
                              : '—'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </OriasCard>
            </div>
          )}

          {/* TAB 2: Shen Sha */}
          {activeTab === 'shensha' && (
            <OriasCard className="p-3.5 sm:p-5">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
                  Shen Sha (神煞)
                </h3>

                <div className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {(
                    [
                      { id: 'all', label: `Semua (${shenShaTierCounts.all})` },
                      { id: 'Core', label: `Inti (${shenShaTierCounts.Core})` },
                      { id: 'Key', label: `Kunci (${shenShaTierCounts.Key})` },
                      { id: 'Support', label: `Pendukung (${shenShaTierCounts.Support})` },
                      { id: 'Reference', label: `Referensi (${shenShaTierCounts.Reference})` },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setShenShaFilter(btn.id)}
                      className={`shrink-0 whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        shenShaFilter === btn.id
                          ? 'border-[#5227CC] bg-[#5227CC] text-white'
                          : 'border-[#DCE2EC] bg-white text-[#545A6E] hover:text-[#1A1429]'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredShenSha.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#7A8196]">
                  Tidak ada bintang pada kategori ini.
                </p>
              ) : (
                <div className="mt-3 divide-y divide-[#EEF1F6]">
                  {filteredShenSha.map((star) => (
                    <div key={star.id} className="py-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex flex-wrap items-baseline gap-1.5">
                          <span className="font-display text-base font-bold text-[#1A1429]">
                            {star.chinese}
                          </span>
                          <span className="text-xs font-bold text-[#1A1429] sm:text-sm">
                            {star.name}
                          </span>
                          <span className="text-[11px] text-[#7A8196]">· {star.pinyin}</span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          {renderTierLabel(star.tier)}
                          <span className="text-[#DCE2EC]">·</span>
                          {renderNatureLabel(star.nature)}
                        </div>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#545A6E]">{star.summary}</p>
                      <p className="mt-1 text-[11px] text-[#7A8196]">
                        Pilar:{' '}
                        <span className="font-medium text-[#1A1429]">
                          {star.pillars.map((p) => PILLAR_SHORT_ID[p]).join(', ')}
                        </span>{' '}
                        · {star.triggerBasis}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </OriasCard>
          )}

          {/* TAB 3: Stem & Branch Interactions */}
          {activeTab === 'interactions' && (
            <OriasCard className="p-3.5 sm:p-5">
              <h3 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
                Interaksi Pilar
              </h3>

              {interactions.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#7A8196]">
                  Tidak ada kombinasi atau benturan mayor antar pilar.
                </p>
              ) : (
                <div className="mt-3 divide-y divide-[#EEF1F6]">
                  {interactions.map((item) => {
                    const prox = proximityLabel(item.proximity);
                    return (
                      <div key={item.id} className="flex items-start gap-3 py-3">
                        <div className="flex shrink-0 items-center gap-1 pt-0.5">
                          {item.symbols.map((sym, idx) => (
                            <div key={`${item.id}-${sym}-${idx}`} className="h-8 w-8">
                              <OriasBaziArtwork
                                symbol={sym as OriasBaziHanzi}
                                showAura={false}
                                showSparkles={false}
                                animated={false}
                              />
                            </div>
                          ))}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-xs font-bold text-[#1A1429] sm:text-sm">
                              {item.pairLabel ? (
                                <>
                                  <span>{item.pairLabel}</span>{' '}
                                  <span className="font-normal text-[#9BA2B5]">·</span>{' '}
                                </>
                              ) : null}
                              {item.type}{' '}
                              <span className="font-normal text-[#7A8196]">{item.chinese}</span>
                            </p>
                            {renderInteractionNature(item.nature)}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#545A6E]">
                            {item.summary}
                          </p>
                          <p className="mt-1 text-[11px] text-[#7A8196]">
                            {item.pillars.map((p) => PILLAR_SHORT_ID[p]).join(' ↔ ')}
                            {prox ? ` · ${prox}` : ''}
                            {item.resultElement ? ` · ${item.resultElement}` : ''}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </OriasCard>
          )}
        </OriasTabPanel>
      </section>
    </ResultLayout>
  );
};
