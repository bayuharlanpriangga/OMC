import React, { useMemo, useState } from 'react';
import {
  getBaziSymbolByHanzi,
  OriasBanner,
  OriasBaziFourPillarsBoard,
  OriasBaziInteractionsBoard,
  OriasBaziProfileBanner,
  OriasBaziShenShaPanel,
  OriasBaziTenGodsCard,
  OriasBaziWuXingCard,
  OriasTabPanel,
  OriasTabs,
  type OriasBaziBranchId,
  type OriasBaziElement,
  type OriasBaziId,
  type OriasBaziInteractionRow,
  type OriasBaziPillarEntry,
  type OriasBaziShenShaEntry,
  type OriasBaziShenShaPolarity,
  type OriasBaziShenShaTier,
  type OriasBaziStemId,
  type OriasBaziTenGodEntry,
  type OriasBaziTenGodGroupKey,
  type OriasBaziWuXingItem,
  type OriasTabOption,
} from '@bayuharlanpriangga/orias-ui';
import {
  BaZiCalculationResult,
  BaZiPillar,
  BaZiShenShaEntry,
  BaZiShenShaTier,
  PillarKey,
  TenGodId,
  WuXingElement,
} from '../types';
import { calculateBaZi } from '../calculators';
import { extractBannerProfile, ResultBannerActions } from '../../shared/Result/HeaderBanner';
import { ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';
import {
  buildInteractionInterpretation,
  buildPillarInterpretation,
  buildShenShaInterpretation,
  buildTenGodInterpretation,
  buildWuXingInterpretation,
} from '../interpretations';

type BaZiTabId = 'elements' | 'shensha' | 'interactions';

const WU_XING_ORDER: WuXingElement[] = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];

const ELEMENT_TO_ORIAS: Record<WuXingElement, OriasBaziElement> = {
  Wood: 'wood',
  Fire: 'fire',
  Earth: 'earth',
  Metal: 'metal',
  Water: 'water',
};

const PILLAR_SHORT_ID: Record<PillarKey, string> = {
  Year: 'Tahun',
  Month: 'Bulan',
  Day: 'Hari',
  Hour: 'Jam',
};

const PILLAR_CONFIG: Record<
  BaZiPillar['title'],
  { id: OriasBaziPillarEntry['id']; label: string; hanziLabel: string }
> = {
  'Year Pillar': { id: 'year', label: 'Tahun', hanziLabel: '年柱' },
  'Month Pillar': { id: 'month', label: 'Bulan', hanziLabel: '月柱' },
  'Day Pillar': { id: 'day', label: 'Hari · Diri', hanziLabel: '日柱' },
  'Hour Pillar': { id: 'hour', label: 'Jam', hanziLabel: '时柱' },
};

const STRENGTH_SHORT: Record<BaZiCalculationResult['dayMasterStrength'], string> = {
  Strong: 'Kuat',
  Balanced: 'Seimbang',
  Weak: 'Lemah',
};

const DIRECT_TEN_GODS: ReadonlySet<TenGodId> = new Set([
  'bi-jian',
  'shi-shen',
  'zheng-cai',
  'zheng-guan',
  'zheng-yin',
]);

const SHEN_SHA_TIER_MAP: Record<BaZiShenShaTier, OriasBaziShenShaTier> = {
  Core: 'Inti',
  Key: 'Kunci',
  Support: 'Pendukung',
  Reference: 'Referensi',
};

const SHEN_SHA_NATURE_MAP: Record<BaZiShenShaEntry['nature'], OriasBaziShenShaPolarity> = {
  Auspicious: 'Baik',
  Neutral: 'Netral',
  Challenging: 'Hati-hati',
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

  const profileMeta = useMemo(() => extractBannerProfile(result), [result]);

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

  const solarTermCaption = calculationMeta
    ? `${calculationMeta.solarTermName.split(' (')[0]} · ${calculationMeta.solarTermChinese}`
    : undefined;

  const oriasPillars = useMemo<OriasBaziPillarEntry[]>(() => {
    const ordered: Array<{ key: PillarKey; pillar: BaZiPillar; isDayMaster: boolean }> = [
      { key: 'Year', pillar: pillars.year, isDayMaster: false },
      { key: 'Month', pillar: pillars.month, isDayMaster: false },
      { key: 'Day', pillar: pillars.day, isDayMaster: true },
      { key: 'Hour', pillar: pillars.hour, isDayMaster: false },
    ];

    const out: OriasBaziPillarEntry[] = [];
    for (const { key, pillar, isDayMaster } of ordered) {
      if (pillar.isUnknown || !pillar.heavenlyStem || !pillar.earthlyBranch) continue;
      const cfg = PILLAR_CONFIG[pillar.title];
      const stemSym = getBaziSymbolByHanzi(pillar.heavenlyStem.chinese);
      const branchSym = getBaziSymbolByHanzi(pillar.earthlyBranch.chinese);
      if (!stemSym || !branchSym) continue;

      const hiddenStems = pillar.earthlyBranch.hiddenStems
        .map((hs) => {
          const sym = getBaziSymbolByHanzi(hs.chinese);
          if (!sym) return null;
          return {
            stemId: sym.id as OriasBaziStemId,
            tenGodHanzi: hs.tenGodChinese || hs.tenGodShort || '',
            tenGodLabel: hs.tenGod || hs.tenGodShort,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const tenGodHeader = isDayMaster
        ? 'Day Master · 日主'
        : [pillar.heavenlyStem.tenGodShort || pillar.heavenlyStem.tenGod, pillar.heavenlyStem.tenGodChinese]
            .filter(Boolean)
            .join(' · ');

      out.push({
        id: cfg.id,
        label: cfg.label,
        hanziLabel: pillar.isVoid ? `${cfg.hanziLabel} · 空亡` : cfg.hanziLabel,
        tenGodHeader,
        stemId: stemSym.id as OriasBaziStemId,
        branchId: branchSym.id as OriasBaziBranchId,
        hiddenStems,
        naYin: pillar.naYin
          ? `${pillar.naYin}${pillar.naYinChinese ? ` ${pillar.naYinChinese}` : ''}`
          : undefined,
        lifeStage: pillar.lifeStage
          ? `${pillar.lifeStage.name} · ${pillar.lifeStage.chinese}`
          : undefined,
        isDayMaster,
        interpretation: buildPillarInterpretation(key, pillar, data),
      });
    }
    return out;
  }, [data, pillars]);

  const constitution = useMemo(
    () => ({
      dayMasterLabel: `${dayMaster.name} ${dayMaster.chinese}`,
      strengthLabel: `${STRENGTH_SHORT[dayMasterStrength]}${
        calculationMeta ? ` (${calculationMeta.supportRatioPercent}%)` : ''
      }`,
      dominantTenGod: dominantTenGod
        ? `${dominantTenGod.name} (${dominantTenGod.percentage}%)`
        : '—',
      favorableElements: favorableElements.map((e) => ELEMENT_TO_ORIAS[e]),
      unfavorableElements: unfavorableElements.map((e) => ELEMENT_TO_ORIAS[e]),
    }),
    [
      calculationMeta,
      dayMaster.chinese,
      dayMaster.name,
      dayMasterStrength,
      dominantTenGod,
      favorableElements,
      unfavorableElements,
    ]
  );

  const wuXingItems = useMemo<OriasBaziWuXingItem[]>(() => {
    const groupByElement = new Map<WuXingElement, string>();
    for (const g of tenGodsGroupSummary) {
      groupByElement.set(g.element, g.group);
    }

    return WU_XING_ORDER.map((elem) => ({
      element: ELEMENT_TO_ORIAS[elem],
      percent: elementPercentages[elem],
      tenGodGroup: groupByElement.get(elem),
      status: favorableElements.includes(elem)
        ? 'favorable'
        : unfavorableElements.includes(elem)
          ? 'unfavorable'
          : 'neutral',
      interpretation: buildWuXingInterpretation(elem, data),
    }));
  }, [data, elementPercentages, favorableElements, tenGodsGroupSummary, unfavorableElements]);

  const tenGodEntries = useMemo<OriasBaziTenGodEntry[]>(
    () =>
      tenGodsDistribution.map((tg) => ({
        id: tg.id,
        hanzi: tg.chinese,
        name: tg.name,
        motto: tg.indonesian,
        group: tg.group.toLowerCase() as OriasBaziTenGodGroupKey,
        element: ELEMENT_TO_ORIAS[tg.element],
        polarity: DIRECT_TEN_GODS.has(tg.id) ? 'Direct' : 'Indirect',
        percent: tg.percentage,
        pillars: tg.pillars.map((p) => PILLAR_SHORT_ID[p]),
        interpretation: buildTenGodInterpretation(tg, data),
      })),
    [data, tenGodsDistribution]
  );

  const shenShaEntries = useMemo<OriasBaziShenShaEntry[]>(
    () =>
      shenSha.map((star) => ({
        id: star.id,
        hanzi: star.chinese,
        name: star.name,
        pinyin: star.pinyin,
        description: star.summary,
        source: `Pilar: ${star.pillars.map((p) => PILLAR_SHORT_ID[p]).join(', ')} · ${star.triggerBasis}`,
        tier: SHEN_SHA_TIER_MAP[star.tier || 'Support'],
        polarity: SHEN_SHA_NATURE_MAP[star.nature],
        interpretation: buildShenShaInterpretation(star, data),
      })),
    [data, shenSha]
  );

  const interactionRows = useMemo<OriasBaziInteractionRow[]>(() => {
    const out: OriasBaziInteractionRow[] = [];
    for (const item of interactions) {
      const symA = item.symbols[0] ? getBaziSymbolByHanzi(item.symbols[0]) : undefined;
      const symB = item.symbols[1] ? getBaziSymbolByHanzi(item.symbols[1]) : symA;
      if (!symA || !symB) continue;

      const pillarA = item.pillars[0] ? PILLAR_SHORT_ID[item.pillars[0]] : 'Pilar';
      const pillarB =
        item.pillars.length > 1
          ? item.pillars
              .slice(1)
              .map((p) => PILLAR_SHORT_ID[p])
              .join(' · ')
          : pillarA;

      out.push({
        id: item.id,
        symbolA: symA.id as OriasBaziId,
        pillarA,
        symbolB: symB.id as OriasBaziId,
        pillarB,
        typeLabel: item.pairLabel ? `${item.pairLabel} · ${item.type}` : item.type,
        hanzi: item.chinese,
        nature: item.nature === 'Challenging' ? 'challenging' : 'harmonious',
        resultElement: item.resultElement ? ELEMENT_TO_ORIAS[item.resultElement] : undefined,
        summary: item.summary,
        interpretation: buildInteractionInterpretation(item, data),
      });
    }
    return out;
  }, [data, interactions]);

  const tabs = useMemo<readonly OriasTabOption<BaZiTabId>[]>(
    () => [
      { id: 'elements', label: 'Elemen & Ten Gods' },
      { id: 'shensha', label: `Shen Sha (${shenShaEntries.length})` },
      { id: 'interactions', label: `Interaksi (${interactionRows.length})` },
    ],
    [shenShaEntries.length, interactionRows.length]
  );

  const banner = (
    <OriasBaziProfileBanner
      title="BaZi (Four Pillars)"
      badgeLabel={`${dayMaster.name} ${dayMaster.chinese} · ${dayMaster.yinYang} ${dayMaster.element}`}
      name={profileMeta.name}
      birthDate={profileMeta.birthDate}
      birthTime={profileMeta.birthTime}
      location={profileMeta.location}
      solarTerm={solarTermCaption}
      action={<ResultBannerActions result={result} />}
    />
  );

  return (
    <ResultLayout
      systemId="bazi"
      result={result}
      backdropSrc="/backgrounds/bazi-bg.webp"
      banner={banner}
      libraryTitle="Library BaZi"
      libraryDescription="Pelajari Batang Langit, Cabang Bumi, Ten Gods, dan Shen Sha."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Dedicated Four Pillars of Destiny Board (includes Constitution Strip) */}
      <OriasBaziFourPillarsBoard
        title="Empat Pilar (四柱)"
        solarTerm={solarTermCaption}
        pillars={oriasPillars}
        constitution={constitution}
      />

      {pillars.hour.isUnknown && (
        <OriasBanner
          tone="info"
          title="Pilar Jam Tidak Diketahui"
          message="Jam lahir belum diisi, sehingga kalkulasi menampilkan 3 Pilar (Tahun, Bulan, Hari)."
        />
      )}

      {/* Horizontally Slidable Analytical Tabs with Dedicated BaZi Components */}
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
          {activeTab === 'elements' && (
            <div className="space-y-4">
              <OriasBaziWuXingCard
                title="Lima Elemen (Wu Xing)"
                elements={wuXingItems}
                dayMasterElement={ELEMENT_TO_ORIAS[dayMaster.element]}
              />

              <OriasBaziTenGodsCard
                title="Ten Gods (十神)"
                gods={tenGodEntries}
                defaultView="groups"
              />
            </div>
          )}

          {activeTab === 'shensha' && (
            <OriasBaziShenShaPanel
              title="Shen Sha (神煞)"
              stars={shenShaEntries}
              searchable
              filterable
            />
          )}

          {activeTab === 'interactions' && (
            <OriasBaziInteractionsBoard
              title="Interaksi Pilar"
              interactions={interactionRows}
              filterable
            />
          )}
        </OriasTabPanel>
      </section>
    </ResultLayout>
  );
};
