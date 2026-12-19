import { normalizeAngle } from '../../astrology/calculators/natal/calculator';
import {
  BaZiLifeStage,
  BaZiPillar,
  HeavenlyStem,
  PillarKey,
  TenGodId,
} from '../types';
import {
  BRANCHES,
  BranchDef,
  CHANG_SHENG_START,
  CONTROLLING_MAP,
  GENERATING_MAP,
  HIDDEN_MAP,
  HIDDEN_ROLES,
  HIDDEN_WEIGHTS,
  LIFE_STAGES,
  NA_YIN_TABLE,
  STEMS,
  TEN_GOD_META,
} from '../data/constants';
import { gregorianToJdn, ResolvedSolarBirth } from './solar-time';

export interface ActivePillarRef {
  key: PillarKey;
  stem: string;
  stemHanzi: string;
  branch: string;
  branchHanzi: string;
  branchIdx: number;
}

export interface FourPillarsPack {
  year: BaZiPillar;
  month: BaZiPillar;
  day: BaZiPillar;
  hour: BaZiPillar;
}

export interface BuiltFourPillars {
  pillars: FourPillarsPack;
  dayMaster: HeavenlyStem;
  monthBranchRaw: BranchDef;
  dayBranchRaw: BranchDef;
  solarMonthIdx: number;
  voidBranchNames: [string, string];
  voidBranchLabels: [string, string];
  voidBranchHanzi: [string, string];
}

const PILLAR_ORDER: PillarKey[] = ['Year', 'Month', 'Day', 'Hour'];

export function sortPillars(keys: Iterable<PillarKey>): PillarKey[] {
  const set = new Set(keys);
  return PILLAR_ORDER.filter((k) => set.has(k));
}

export function toActiveRefs(pillars: FourPillarsPack): ActivePillarRef[] {
  const entries: Array<[PillarKey, BaZiPillar]> = [
    ['Year', pillars.year],
    ['Month', pillars.month],
    ['Day', pillars.day],
    ['Hour', pillars.hour],
  ];

  const refs: ActivePillarRef[] = [];
  for (const [key, p] of entries) {
    if (p.isUnknown || !p.heavenlyStem || !p.earthlyBranch) continue;
    const branchIdx = BRANCHES.findIndex((b) => b.name === p.earthlyBranch!.name);
    refs.push({
      key,
      stem: p.heavenlyStem.name,
      stemHanzi: p.heavenlyStem.chinese,
      branch: p.earthlyBranch.name,
      branchHanzi: p.earthlyBranch.chinese,
      branchIdx: branchIdx >= 0 ? branchIdx : 0,
    });
  }
  return refs;
}

function getJiaZiIndex(stemIdx: number, branchIdx: number): number {
  for (let i = 0; i < 60; i++) {
    if (i % 10 === stemIdx && i % 12 === branchIdx) return i;
  }
  return 0;
}

function getNaYin(stemIdx: number, branchIdx: number) {
  const jiaZiIdx = getJiaZiIndex(stemIdx, branchIdx);
  return NA_YIN_TABLE[Math.floor(jiaZiIdx / 2)];
}

function getLifeStage(dayMasterName: string, branchIdx: number): BaZiLifeStage {
  const rule = CHANG_SHENG_START[dayMasterName] || { startBranchIdx: 0, direction: 1 };
  const stageIdx =
    rule.direction === 1
      ? (((branchIdx - rule.startBranchIdx) % 12) + 12) % 12
      : (((rule.startBranchIdx - branchIdx) % 12) + 12) % 12;
  return LIFE_STAGES[stageIdx];
}

function getVoidBranches(stemIdx: number, branchIdx: number): [number, number] {
  const xunStartBranch = (((branchIdx - stemIdx) % 12) + 12) % 12;
  return [(xunStartBranch + 10) % 12, (xunStartBranch + 11) % 12];
}

export function getTenGodId(dayMaster: HeavenlyStem, target: HeavenlyStem): TenGodId {
  if (dayMaster.name === target.name) return 'bi-jian';
  if (dayMaster.element === target.element) return 'jie-cai';

  const samePolarity = dayMaster.yinYang === target.yinYang;

  if (GENERATING_MAP[dayMaster.element] === target.element) {
    return samePolarity ? 'shi-shen' : 'shang-guan';
  }
  if (CONTROLLING_MAP[dayMaster.element] === target.element) {
    return samePolarity ? 'pian-cai' : 'zheng-cai';
  }
  if (CONTROLLING_MAP[target.element] === dayMaster.element) {
    return samePolarity ? 'qi-sha' : 'zheng-guan';
  }
  return samePolarity ? 'pian-yin' : 'zheng-yin';
}

function enrichStem(
  dayMaster: HeavenlyStem,
  target: HeavenlyStem,
  isDayMaster = false
): HeavenlyStem {
  if (isDayMaster) {
    return {
      ...target,
      tenGod: 'Day Master',
      tenGodId: 'day-master',
      tenGodChinese: '日主',
      tenGodShort: 'Day Master',
    };
  }
  const tgId = getTenGodId(dayMaster, target);
  const meta = TEN_GOD_META[tgId];
  return {
    ...target,
    tenGod: meta.fullLabel,
    tenGodId: tgId,
    tenGodChinese: meta.chinese,
    tenGodShort: meta.pinyin,
  };
}

function getHiddenStems(branchName: string, dayMaster: HeavenlyStem): HeavenlyStem[] {
  const names = HIDDEN_MAP[branchName] || [];
  const weights = HIDDEN_WEIGHTS[names.length] || [1.0];
  const roles = HIDDEN_ROLES[names.length] || ['Main'];

  return names.map((n, idx) => {
    const found = STEMS.find((s) => s.name === n)!;
    const enriched = enrichStem(dayMaster, found, false);
    return {
      ...enriched,
      hiddenRole: roles[idx] || 'Residual',
      hiddenWeight: weights[idx] ?? 0.1,
    };
  });
}

function createPillar(
  title: BaZiPillar['title'],
  stemIdx: number,
  branchIdx: number,
  dayStem: HeavenlyStem,
  isDayMaster: boolean,
  isVoid: boolean
): BaZiPillar {
  const stem = STEMS[stemIdx];
  const branchRaw = BRANCHES[branchIdx];
  const naYin = getNaYin(stemIdx, branchIdx);

  return {
    title,
    isUnknown: false,
    heavenlyStem: enrichStem(dayStem, stem, isDayMaster),
    earthlyBranch: {
      name: branchRaw.name,
      chinese: branchRaw.chinese,
      zodiacAnimal: branchRaw.zodiacAnimal,
      element: branchRaw.element,
      hiddenStems: getHiddenStems(branchRaw.name, dayStem),
    },
    naYin: naYin.name,
    naYinChinese: naYin.chinese,
    naYinIndonesian: naYin.indonesian,
    naYinElement: naYin.element,
    lifeStage: getLifeStage(dayStem.name, branchIdx),
    isVoid,
  };
}

export function buildFourPillars(solar: ResolvedSolarBirth): BuiltFourPillars {
  const { year, hasTime, birthUtc, solarCivil, liChunUtc, sunLon } = solar;

  // 1. Year Pillar: boundary at astronomical Li Chun (Sun = 315°)
  const baziYear = birthUtc.getTime() < liChunUtc.getTime() ? year - 1 : year;
  const yearOffset = (((baziYear - 1984) % 60) + 60) % 60;
  const yearStemIdx = yearOffset % 10;
  const yearBranchIdx = yearOffset % 12;

  // 2. Month Pillar: 12 Jie Qi (30° solar longitude sectors starting at 315° Li Chun)
  let solarMonthIdx = Math.floor(normalizeAngle(sunLon - 315) / 30);
  if (birthUtc.getTime() >= liChunUtc.getTime() && solarMonthIdx === 11) solarMonthIdx = 0;
  if (birthUtc.getTime() < liChunUtc.getTime() && solarMonthIdx === 0) solarMonthIdx = 11;

  // Five Tigers (Wu Hu Dun)
  const monthBranchIdx = (2 + solarMonthIdx) % 12;
  const monthStemIdx = ((yearOffset % 5) * 2 + 2 + solarMonthIdx) % 10;
  const monthBranchRaw = BRANCHES[monthBranchIdx];

  // 3. Day Pillar: exact JDN formula ((JDN + 49) % 60), advancing at 23:00 TST (Late Zi -> next day)
  let dayJdn = gregorianToJdn(solarCivil.year, solarCivil.month, solarCivil.day);
  if (hasTime && solarCivil.hour >= 23) {
    dayJdn += 1;
  }
  const dayOffset = (((dayJdn + 49) % 60) + 60) % 60;
  const dayStemIdx = dayOffset % 10;
  const dayBranchIdx = dayOffset % 12;
  const dayStem = STEMS[dayStemIdx];
  const dayBranchRaw = BRANCHES[dayBranchIdx];

  // Void Emptiness (Kong Wang) from Day Pillar Xun
  const [voidIdx1, voidIdx2] = getVoidBranches(dayStemIdx, dayBranchIdx);
  const voidBranchNames: [string, string] = [BRANCHES[voidIdx1].name, BRANCHES[voidIdx2].name];
  const voidBranchLabels: [string, string] = [
    `${BRANCHES[voidIdx1].name} (${BRANCHES[voidIdx1].chinese})`,
    `${BRANCHES[voidIdx2].name} (${BRANCHES[voidIdx2].chinese})`,
  ];
  const voidBranchHanzi: [string, string] = [
    BRANCHES[voidIdx1].chinese,
    BRANCHES[voidIdx2].chinese,
  ];
  const isBranchVoid = (branchIdx: number) => branchIdx === voidIdx1 || branchIdx === voidIdx2;

  // 4. Hour Pillar: True Solar Hour branch & Five Rats (Wu Shu Dun)
  let hourPillar: BaZiPillar = { title: 'Hour Pillar', isUnknown: true };
  if (hasTime) {
    const hourBranchIdx = Math.floor(((solarCivil.hour + 1) % 24) / 2);
    const hourStemIdx = ((dayOffset % 5) * 2 + hourBranchIdx) % 10;
    hourPillar = createPillar(
      'Hour Pillar',
      hourStemIdx,
      hourBranchIdx,
      dayStem,
      false,
      isBranchVoid(hourBranchIdx)
    );
  }

  const yearPillar = createPillar(
    'Year Pillar',
    yearStemIdx,
    yearBranchIdx,
    dayStem,
    false,
    isBranchVoid(yearBranchIdx)
  );
  const monthPillar = createPillar(
    'Month Pillar',
    monthStemIdx,
    monthBranchIdx,
    dayStem,
    false,
    isBranchVoid(monthBranchIdx)
  );
  const dayPillar = createPillar('Day Pillar', dayStemIdx, dayBranchIdx, dayStem, true, false);

  return {
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar,
    },
    dayMaster: dayStem,
    monthBranchRaw,
    dayBranchRaw,
    solarMonthIdx,
    voidBranchNames,
    voidBranchLabels,
    voidBranchHanzi,
  };
}
