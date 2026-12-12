import React from 'react';
import { OriasCard, OriasProgress, OriasBadge } from '@bayuharlanpriangga/orias-ui';
import { BaZiCalculationResult, BaZiPillar, WuXingElement } from './types';
import { ResultLayout, SystemResultPageProps } from '../shared/ResultLayout';

const WU_XING_THEME: Record<
  WuXingElement,
  {
    box: string;
    hanzi: string;
    label: string;
    progressTone: 'prism' | 'royal' | 'ice' | 'citrine';
  }
> = {
  Wood: {
    box: 'border-emerald-200/90 bg-emerald-50/85',
    hanzi: 'text-emerald-800',
    label: 'text-emerald-700',
    progressTone: 'ice',
  },
  Fire: {
    box: 'border-rose-200/90 bg-rose-50/85',
    hanzi: 'text-rose-800',
    label: 'text-rose-700',
    progressTone: 'prism',
  },
  Earth: {
    box: 'border-[#FFE678] bg-[#FFF8D4]/85',
    hanzi: 'text-[#92400E]',
    label: 'text-[#B45309]',
    progressTone: 'citrine',
  },
  Metal: {
    box: 'border-[#D4DBE6] bg-[#F4F5F8]',
    hanzi: 'text-[#1A1429]',
    label: 'text-[#545A6E]',
    progressTone: 'royal',
  },
  Water: {
    box: 'border-[#93D2FF] bg-[#E5F4FF]/85',
    hanzi: 'text-[#0A549E]',
    label: 'text-[#0A549E]',
    progressTone: 'ice',
  },
};

export const BaZiResult: React.FC<SystemResultPageProps<BaZiCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const { data } = result;
  const {
    pillars,
    dayMaster,
    dayMasterStrength,
    elementPercentages,
    favorableElements,
    unfavorableElements,
  } = data;

  const renderPillarCard = (pillar: BaZiPillar, isDayMasterPillar = false) => {
    if (pillar.isUnknown) {
      return (
        <OriasCard className="flex flex-col items-center justify-center p-5 text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#545A6E]">
            {pillar.title}
          </p>
          <p className="mt-6 text-sm font-semibold italic text-[#B45309]">Birth Time Unknown</p>
          <p className="mt-1 text-xs text-[#545A6E]">Hour pillar requires precise time</p>
        </OriasCard>
      );
    }

    const stem = pillar.heavenlyStem!;
    const branch = pillar.earthlyBranch!;
    const stemStyle = WU_XING_THEME[stem.element];
    const branchStyle = WU_XING_THEME[branch.element];

    return (
      <OriasCard
        selected={isDayMasterPillar}
        sparkle={isDayMasterPillar}
        className="flex flex-col gap-3 p-5 text-center"
      >
        <div className="flex items-center justify-center gap-1.5">
          <p
            className={`text-[11px] font-bold uppercase tracking-wider ${
              isDayMasterPillar ? 'text-[#5227CC]' : 'text-[#545A6E]'
            }`}
          >
            {pillar.title}
          </p>
          {isDayMasterPillar && (
            <OriasBadge tone="amethyst" size="sm">
              Self
            </OriasBadge>
          )}
        </div>

        {/* Heavenly Stem */}
        <div className={`rounded-2xl border p-4 ${stemStyle.box}`}>
          <p className="text-[11px] font-semibold text-[#545A6E]">{stem.tenGod}</p>
          <p className={`my-1.5 font-display text-4xl font-bold leading-none ${stemStyle.hanzi}`}>
            {stem.chinese}
          </p>
          <p className="text-xs font-bold text-[#1A1429]">
            {stem.name} ({stem.yinYang} {stem.element})
          </p>
        </div>

        {/* Earthly Branch */}
        <div className={`rounded-2xl border p-4 ${branchStyle.box}`}>
          <p className={`my-1.5 font-display text-4xl font-bold leading-none ${branchStyle.hanzi}`}>
            {branch.chinese}
          </p>
          <p className="text-xs font-bold text-[#1A1429]">
            {branch.name} ({branch.zodiacAnimal})
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-[#545A6E]">{branch.element} Branch</p>
        </div>
      </OriasCard>
    );
  };

  return (
    <ResultLayout
      systemId="bazi"
      result={result}
      backdropSrc="/backgrounds/bazi-bg.webp"
      libraryTitle="Pelajari Lebih Lanjut di Library BaZi"
      libraryDescription="Pelajari Empat Pilar Takdir (Four Pillars), 10 Batang Langit, 12 Cabang Bumi, dan Keseimbangan Lima Elemen (Wu Xing)."
      libraryButtonLabel="Buka Library BaZi"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Day Master Sovereign Spirit Highlight */}
      <OriasCard selected sparkle className="p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
              Day Master Sovereign Spirit (Ri Zhu)
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#1A1429]">
              {dayMaster.name} ({dayMaster.chinese}) — {dayMaster.yinYang} {dayMaster.element}
            </h2>
            <p className="mt-1.5 text-sm text-[#545A6E]">
              Elemental Constitution:{' '}
              <strong className="font-semibold text-[#5227CC]">{dayMasterStrength}</strong> Day
              Master
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#D4DBE6] bg-[#F4F5F8]/85 p-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Favorable
              </p>
              <p className="mt-1 text-sm font-semibold text-[#1A1429]">
                {favorableElements.join(', ')}
              </p>
            </div>
            <div className="border-l border-[#D4DBE6] pl-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-rose-700">
                Unfavorable
              </p>
              <p className="mt-1 text-sm font-semibold text-[#1A1429]">
                {unfavorableElements.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </OriasCard>

      {/* Four Pillars Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {renderPillarCard(pillars.year)}
        {renderPillarCard(pillars.month)}
        {renderPillarCard(pillars.day, true)}
        {renderPillarCard(pillars.hour)}
      </div>

      {/* Five Elements (Wu Xing) Balance */}
      <OriasCard className="p-6">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">Wu Xing</p>
        <h2 className="mt-0.5 font-display text-lg font-bold text-[#1A1429]">
          Five Elements Balance
        </h2>

        <div className="mt-5 space-y-4">
          {(['Wood', 'Fire', 'Earth', 'Metal', 'Water'] as WuXingElement[]).map((elem) => {
            const pct = elementPercentages[elem];
            const theme = WU_XING_THEME[elem];
            return (
              <OriasProgress
                key={elem}
                value={pct}
                label={`${elem} Element`}
                statusText={`${pct}%`}
                tone={theme.progressTone}
                size="md"
              />
            );
          })}
        </div>
      </OriasCard>

      {/* Interpretations */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1A1429]">Classical BaZi Readings</h2>
        <div className="grid grid-cols-1 gap-4">
          {result.interpretations.map((sec, idx) => (
            <OriasCard key={idx} className="p-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
                {sec.category}
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-[#1A1429]">{sec.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#545A6E]">{sec.content}</p>
            </OriasCard>
          ))}
        </div>
      </div>
    </ResultLayout>
  );
};
