import {
  BaZiCalculationResult,
  BaZiPillar,
  BaZiTenGodGroupStat,
  BaZiTenGodStat,
  HeavenlyStem,
  PillarKey,
  TenGodGroup,
  TenGodId,
  WuXingElement,
} from '../types';
import {
  BranchDef,
  CONTROLLER_OF,
  CONTROLLING_MAP,
  GENERATING_MAP,
  HIDDEN_WEIGHTS,
  RESOURCE_OF,
  TEN_GOD_GROUP_META,
  TEN_GOD_META,
  TEN_GOD_ORDER,
} from '../data/constants';
import { FourPillarsPack } from './pillars';

export interface ElementsAndTenGodsResult {
  elementDistribution: Record<WuXingElement, number>;
  elementPercentages: Record<WuXingElement, number>;
  dayMasterStrength: BaZiCalculationResult['dayMasterStrength'];
  supportRatioPercent: number;
  deLingStatus: string;
  favorableElements: WuXingElement[];
  unfavorableElements: WuXingElement[];
  tenGodsDistribution: BaZiTenGodStat[];
  tenGodsGroupSummary: BaZiTenGodGroupStat[];
  dominantTenGod: BaZiTenGodStat;
}

function largestRemainderRecord<K extends string>(
  keys: readonly K[],
  weights: Record<K, number>
): Record<K, number> {
  const total = keys.reduce((acc, k) => acc + weights[k], 0);
  if (total <= 0) {
    return Object.fromEntries(keys.map((k) => [k, 0])) as Record<K, number>;
  }
  const exact = keys.map((k) => {
    const pct = (weights[k] / total) * 100;
    return { k, floor: Math.floor(pct), rem: pct - Math.floor(pct) };
  });
  const remaining = 100 - exact.reduce((acc, x) => acc + x.floor, 0);
  const byRem = [...exact].sort((a, b) => b.rem - a.rem);
  for (let i = 0; i < remaining; i++) {
    byRem[i % byRem.length].floor += 1;
  }
  return Object.fromEntries(exact.map((x) => [x.k, x.floor])) as Record<K, number>;
}

function getGroupElement(dayMasterElement: WuXingElement, group: TenGodGroup): WuXingElement {
  switch (group) {
    case 'Companion':
      return dayMasterElement;
    case 'Output':
      return GENERATING_MAP[dayMasterElement];
    case 'Wealth':
      return CONTROLLING_MAP[dayMasterElement];
    case 'Power':
      return CONTROLLER_OF[dayMasterElement];
    case 'Resource':
      return RESOURCE_OF[dayMasterElement];
  }
}

/**
 * Classical Wang-Xiang-Xiu-Qiu-Si (旺相休囚死) seasonal strength multipliers
 * relative to the Month Branch (Yue Ling / Seasonal Commander).
 */
function getSeasonalMultiplier(
  element: WuXingElement,
  commanderElement: WuXingElement
): number {
  if (element === commanderElement) return 1.3; // 旺 Wang (Prosperous)
  if (GENERATING_MAP[commanderElement] === element) return 1.2; // 相 Xiang (Rising)
  if (RESOURCE_OF[commanderElement] === element) return 0.9; // 休 Xiu (Resting)
  if (CONTROLLER_OF[commanderElement] === element) return 0.75; // 囚 Qiu (Imprisoned)
  return 0.65; // 死 Si (Weakened / Controlled by Commander)
}

function getFavorableElements(
  elem: WuXingElement,
  strength: BaZiCalculationResult['dayMasterStrength'],
  supportRatio: number,
  dominantElement: WuXingElement
): WuXingElement[] {
  const output = GENERATING_MAP[elem];
  const wealth = CONTROLLING_MAP[elem];
  const power = CONTROLLER_OF[elem];
  const resource = RESOURCE_OF[elem];

  if (strength === 'Strong') {
    return [output, power, wealth];
  }
  if (strength === 'Balanced') {
    // If Resource/Self is the dominant imbalance source or support >= 50%, channel Qi via Output & Wealth
    if (dominantElement === resource || dominantElement === elem || supportRatio >= 0.5) {
      return [output, wealth];
    }
    return [resource, elem];
  }
  return [resource, elem];
}

function getUnfavorableElements(
  elem: WuXingElement,
  strength: BaZiCalculationResult['dayMasterStrength'],
  supportRatio: number,
  dominantElement: WuXingElement
): WuXingElement[] {
  const output = GENERATING_MAP[elem];
  const power = CONTROLLER_OF[elem];
  const resource = RESOURCE_OF[elem];

  if (strength === 'Strong') {
    return [elem, resource];
  }
  if (strength === 'Balanced') {
    if (dominantElement === resource || dominantElement === elem || supportRatio >= 0.5) {
      return dominantElement === resource ? [resource, elem] : [elem, resource];
    }
    return [power, output];
  }
  return [power, output];
}

export function computeElementsAndTenGods(
  pillars: FourPillarsPack,
  dayStem: HeavenlyStem,
  monthBranchRaw: BranchDef
): ElementsAndTenGodsResult {
  // Unified Wu Xing & Ten Gods scoring (7-character chart excluding Day Master self-axis):
  // - Non-Day Heavenly Stems = 1.0
  // - Earthly Branches = Hidden Stems weighted ([1.0], [0.7, 0.3], [0.6, 0.3, 0.1])
  //   with Month Command (Yue Ling) x1.5 and Day Seat (root) x1.2
  // - All weights scaled by seasonal Wang-Xiang-Xiu-Qiu-Si (旺相休囚死)
  const rawElementWeights: Record<WuXingElement, number> = {
    Wood: 0,
    Fire: 0,
    Earth: 0,
    Metal: 0,
    Water: 0,
  };

  const rawTenGodWeights = Object.fromEntries(
    TEN_GOD_ORDER.map((id) => [id, 0])
  ) as Record<TenGodId, number>;
  const tenGodStemCounts = Object.fromEntries(
    TEN_GOD_ORDER.map((id) => [id, 0])
  ) as Record<TenGodId, number>;
  const tenGodHiddenCounts = Object.fromEntries(
    TEN_GOD_ORDER.map((id) => [id, 0])
  ) as Record<TenGodId, number>;
  const tenGodPillars = Object.fromEntries(
    TEN_GOD_ORDER.map((id) => [id, new Set<PillarKey>()])
  ) as Record<TenGodId, Set<PillarKey>>;

  const commanderElement = monthBranchRaw.element;

  const activeEntries: Array<{
    key: PillarKey;
    pillar: BaZiPillar;
    isMonth: boolean;
    isDay: boolean;
  }> = [
    { key: 'Year', pillar: pillars.year, isMonth: false, isDay: false },
    { key: 'Month', pillar: pillars.month, isMonth: true, isDay: false },
    { key: 'Day', pillar: pillars.day, isMonth: false, isDay: true },
  ];
  if (!pillars.hour.isUnknown) {
    activeEntries.push({ key: 'Hour', pillar: pillars.hour, isMonth: false, isDay: false });
  }

  for (const { key, pillar, isMonth, isDay } of activeEntries) {
    // Day Master is the reference axis (Self); exclude it from external Qi & Ten Gods so both share one basis
    if (
      pillar.heavenlyStem &&
      !isDay &&
      pillar.heavenlyStem.tenGodId &&
      pillar.heavenlyStem.tenGodId !== 'day-master'
    ) {
      const seasonal = getSeasonalMultiplier(pillar.heavenlyStem.element, commanderElement);
      const w = 1.0 * seasonal;
      rawElementWeights[pillar.heavenlyStem.element] += w;

      const tgId = pillar.heavenlyStem.tenGodId;
      rawTenGodWeights[tgId] += w;
      tenGodStemCounts[tgId] += 1;
      tenGodPillars[tgId].add(key);
    }

    if (pillar.earthlyBranch) {
      const hidden = pillar.earthlyBranch.hiddenStems;
      const wTable = HIDDEN_WEIGHTS[hidden.length] || [1.0];
      const branchMultiplier = isMonth ? 1.5 : isDay ? 1.2 : 1.0;
      hidden.forEach((hs, hIdx) => {
        const seasonal = getSeasonalMultiplier(hs.element, commanderElement);
        const w = (wTable[hIdx] ?? 0) * branchMultiplier * seasonal;
        rawElementWeights[hs.element] += w;
        if (hs.tenGodId && hs.tenGodId !== 'day-master') {
          const tgId = hs.tenGodId;
          rawTenGodWeights[tgId] += w;
          tenGodHiddenCounts[tgId] += 1;
          tenGodPillars[tgId].add(key);
        }
      });
    }
  }

  const elementDistribution: Record<WuXingElement, number> = {
    Wood: Math.round(rawElementWeights.Wood * 10) / 10,
    Fire: Math.round(rawElementWeights.Fire * 10) / 10,
    Earth: Math.round(rawElementWeights.Earth * 10) / 10,
    Metal: Math.round(rawElementWeights.Metal * 10) / 10,
    Water: Math.round(rawElementWeights.Water * 10) / 10,
  };

  const elementPercentages = largestRemainderRecord(
    ['Wood', 'Fire', 'Earth', 'Metal', 'Water'] as const,
    rawElementWeights
  );

  // Ten Gods Exact Percentages (sum to 100%)
  const tenGodPercentages = largestRemainderRecord(TEN_GOD_ORDER, rawTenGodWeights);
  const oppositePolarity = dayStem.yinYang === 'Yang' ? 'Yin' : 'Yang';
  const samePolarityIds = new Set<TenGodId>([
    'bi-jian',
    'shi-shen',
    'pian-cai',
    'qi-sha',
    'pian-yin',
  ]);

  const tenGodsDistribution: BaZiTenGodStat[] = TEN_GOD_ORDER.map((id) => {
    const meta = TEN_GOD_META[id];
    return {
      id,
      name: meta.name,
      pinyin: meta.pinyin,
      chinese: meta.chinese,
      indonesian: meta.indonesian,
      group: meta.group,
      element: getGroupElement(dayStem.element, meta.group),
      polarity: samePolarityIds.has(id) ? dayStem.yinYang : oppositePolarity,
      weight: Math.round(rawTenGodWeights[id] * 100) / 100,
      percentage: tenGodPercentages[id],
      stemCount: tenGodStemCounts[id],
      hiddenCount: tenGodHiddenCounts[id],
      pillars: (['Year', 'Month', 'Day', 'Hour'] as PillarKey[]).filter((pk) =>
        tenGodPillars[id].has(pk)
      ),
    };
  });

  // 5 Ten-God Group Summary (Companion, Output, Wealth, Power, Resource)
  const groupKeys: TenGodGroup[] = ['Companion', 'Output', 'Wealth', 'Power', 'Resource'];
  const rawGroupWeights = Object.fromEntries(
    groupKeys.map((g) => [
      g,
      tenGodsDistribution
        .filter((t) => t.group === g)
        .reduce((acc, t) => acc + rawTenGodWeights[t.id], 0),
    ])
  ) as Record<TenGodGroup, number>;
  const groupPercentages = largestRemainderRecord(groupKeys, rawGroupWeights);

  const tenGodsGroupSummary: BaZiTenGodGroupStat[] = groupKeys.map((group) => ({
    group,
    label: TEN_GOD_GROUP_META[group].label,
    indonesian: TEN_GOD_GROUP_META[group].indonesian,
    chinese: TEN_GOD_GROUP_META[group].chinese,
    element: getGroupElement(dayStem.element, group),
    weight: Math.round(rawGroupWeights[group] * 100) / 100,
    percentage: groupPercentages[group],
  }));

  const dominantTenGod = [...tenGodsDistribution].sort(
    (a, b) => b.weight - a.weight || b.percentage - a.percentage
  )[0];

  // Classical Day Master Strength: Supporting Qi (Same element + Producing/Resource element) vs Total Qi
  const dayMasterElement = dayStem.element;
  const resourceElement = RESOURCE_OF[dayMasterElement];
  const totalWeight = Object.values(rawElementWeights).reduce((a, b) => a + b, 0) || 1;
  const supportingWeight = rawElementWeights[dayMasterElement] + rawElementWeights[resourceElement];
  const supportRatio = supportingWeight / totalWeight;

  const dayMasterStrength: BaZiCalculationResult['dayMasterStrength'] =
    supportRatio >= 0.56 ? 'Strong' : supportRatio >= 0.42 ? 'Balanced' : 'Weak';

  const dominantElement = (['Wood', 'Fire', 'Earth', 'Metal', 'Water'] as WuXingElement[]).sort(
    (a, b) => rawElementWeights[b] - rawElementWeights[a]
  )[0];

  const monthSupportsDm =
    monthBranchRaw.element === dayMasterElement || monthBranchRaw.element === resourceElement;
  const deLingStatus = monthSupportsDm
    ? `De Ling — Didukung Musim (${monthBranchRaw.name} ${monthBranchRaw.chinese}, ${monthBranchRaw.element})`
    : `Shi Ling — Tidak Didukung Musim (${monthBranchRaw.name} ${monthBranchRaw.chinese}, ${monthBranchRaw.element})`;

  return {
    elementDistribution,
    elementPercentages,
    dayMasterStrength,
    supportRatioPercent: Math.round(supportRatio * 100),
    deLingStatus,
    favorableElements: getFavorableElements(
      dayMasterElement,
      dayMasterStrength,
      supportRatio,
      dominantElement
    ),
    unfavorableElements: getUnfavorableElements(
      dayMasterElement,
      dayMasterStrength,
      supportRatio,
      dominantElement
    ),
    tenGodsDistribution,
    tenGodsGroupSummary,
    dominantTenGod,
  };
}
