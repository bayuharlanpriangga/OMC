import * as Astronomy from 'astronomy-engine';
import { BirthProfile } from '../../types/birth-data';
import { normalizeAngle, zonedCivilTimeToUtc } from '../astrology/calculators/natal/calculator';
import { BaZiCalculationResult, BaZiPillar, EarthlyBranch, HeavenlyStem, WuXingElement, YinYang } from './types';

const STEMS: Array<{ name: string; chinese: string; element: WuXingElement; yinYang: YinYang }> = [
  { name: 'Jia', chinese: '甲', element: 'Wood', yinYang: 'Yang' },
  { name: 'Yi', chinese: '乙', element: 'Wood', yinYang: 'Yin' },
  { name: 'Bing', chinese: '丙', element: 'Fire', yinYang: 'Yang' },
  { name: 'Ding', chinese: '丁', element: 'Fire', yinYang: 'Yin' },
  { name: 'Wu', chinese: '戊', element: 'Earth', yinYang: 'Yang' },
  { name: 'Ji', chinese: '己', element: 'Earth', yinYang: 'Yin' },
  { name: 'Geng', chinese: '庚', element: 'Metal', yinYang: 'Yang' },
  { name: 'Xin', chinese: '辛', element: 'Metal', yinYang: 'Yin' },
  { name: 'Ren', chinese: '壬', element: 'Water', yinYang: 'Yang' },
  { name: 'Gui', chinese: '癸', element: 'Water', yinYang: 'Yin' },
];

const BRANCHES: Array<{ name: string; chinese: string; zodiacAnimal: string; element: WuXingElement }> = [
  { name: 'Zi', chinese: '子', zodiacAnimal: 'Rat', element: 'Water' },
  { name: 'Chou', chinese: '丑', zodiacAnimal: 'Ox', element: 'Earth' },
  { name: 'Yin', chinese: '寅', zodiacAnimal: 'Tiger', element: 'Wood' },
  { name: 'Mao', chinese: '卯', zodiacAnimal: 'Rabbit', element: 'Wood' },
  { name: 'Chen', chinese: '辰', zodiacAnimal: 'Dragon', element: 'Earth' },
  { name: 'Si', chinese: '巳', zodiacAnimal: 'Snake', element: 'Fire' },
  { name: 'Wu', chinese: '午', zodiacAnimal: 'Horse', element: 'Fire' },
  { name: 'Wei', chinese: '未', zodiacAnimal: 'Goat', element: 'Earth' },
  { name: 'Shen', chinese: '申', zodiacAnimal: 'Monkey', element: 'Metal' },
  { name: 'You', chinese: '酉', zodiacAnimal: 'Rooster', element: 'Metal' },
  { name: 'Xu', chinese: '戌', zodiacAnimal: 'Dog', element: 'Earth' },
  { name: 'Hai', chinese: '亥', zodiacAnimal: 'Pig', element: 'Water' },
];

const HIDDEN_MAP: Record<string, string[]> = {
  Zi: ['Gui'],
  Chou: ['Ji', 'Gui', 'Xin'],
  Yin: ['Jia', 'Bing', 'Wu'],
  Mao: ['Yi'],
  Chen: ['Wu', 'Yi', 'Gui'],
  Si: ['Bing', 'Geng', 'Wu'],
  Wu: ['Ding', 'Ji'],
  Wei: ['Ji', 'Ding', 'Yi'],
  Shen: ['Geng', 'Ren', 'Wu'],
  You: ['Xin'],
  Xu: ['Wu', 'Xin', 'Ding'],
  Hai: ['Ren', 'Jia'],
};

const HIDDEN_WEIGHTS: Record<number, number[]> = {
  1: [1.0],
  2: [0.7, 0.3],
  3: [0.6, 0.3, 0.1],
};

/** Exact Gregorian calendar date -> Julian Day Number (immune to browser timezone/DST). */
function gregorianToJdn(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

/**
 * Computes True Solar Time (year, month, day, hour) at birthplace longitude
 * using astronomical Greenwich Apparent Sidereal Time and apparent Sun RA.
 */
function toTrueSolarCivil(
  utcDate: Date,
  longitudeDeg: number
): { year: number; month: number; day: number; hour: number } {
  const lmtMs = utcDate.getTime() + (longitudeDeg / 15) * 3600000;
  const lmtDate = new Date(lmtMs);
  const lmtHours =
    lmtDate.getUTCHours() +
    lmtDate.getUTCMinutes() / 60 +
    lmtDate.getUTCSeconds() / 3600 +
    lmtDate.getUTCMilliseconds() / 3600000;

  const gastHours = Astronomy.SiderealTime(utcDate);
  const sunVec = Astronomy.GeoVector(Astronomy.Body.Sun, utcDate, true);
  const sunRaHours = Astronomy.EquatorFromVector(sunVec).ra;

  // Sun hour angle in hours (0 = true solar noon, +-12 = true solar midnight)
  let hourAngle = ((gastHours + longitudeDeg / 15 - sunRaHours) % 24 + 24) % 24;
  if (hourAngle >= 12) hourAngle -= 24;
  const trueSolarHours = ((hourAngle + 12) % 24 + 24) % 24;

  // Difference (TST - LMT) wrapped to [-12h, +12h] equals the Equation of Time
  let eotHours = trueSolarHours - lmtHours;
  if (eotHours > 12) eotHours -= 24;
  if (eotHours < -12) eotHours += 24;

  const tstDate = new Date(lmtMs + eotHours * 3600000);
  return {
    year: tstDate.getUTCFullYear(),
    month: tstDate.getUTCMonth() + 1,
    day: tstDate.getUTCDate(),
    hour: tstDate.getUTCHours(),
  };
}

/** Finds exact UTC instant of Li Chun (Start of Spring, Sun ecliptic longitude = 315°) in `year`. */
function findLiChunUtc(year: number): Date {
  const searchStart = new Date(Date.UTC(year, 0, 20, 0, 0, 0));
  const hit = Astronomy.SearchSunLongitude(315, searchStart, 35);
  return hit ? hit.date : new Date(Date.UTC(year, 1, 4, 0, 0, 0));
}

export function calculateBaZi(
  profile: BirthProfile,
  _settings: Record<string, any> = {}
): BaZiCalculationResult {
  const [year, month, day] = profile.birthDate.split('-').map(Number);
  const hasTime = !profile.isTimeUnknown && Boolean(profile.birthTime);
  const [rawHour, rawMin] = hasTime && profile.birthTime
    ? profile.birthTime.split(':').map(Number)
    : [12, 0];

  const birthUtc = profile.timezone
    ? zonedCivilTimeToUtc(year, month, day, rawHour || 0, rawMin || 0, profile.timezone)
    : new Date(Date.UTC(year, month - 1, day, rawHour || 0, rawMin || 0, 0));

  // True Solar Time if birth time & longitude are available
  const solarCivil = hasTime
    ? toTrueSolarCivil(birthUtc, profile.longitude || 0)
    : { year, month, day, hour: 12 };

  // 1. Year Pillar: boundary at astronomical Li Chun (Sun = 315°)
  const liChunUtc = findLiChunUtc(year);
  const baziYear = birthUtc.getTime() < liChunUtc.getTime() ? year - 1 : year;
  const yearOffset = ((baziYear - 1984) % 60 + 60) % 60;
  const yearStem = STEMS[yearOffset % 10];
  const yearBranchRaw = BRANCHES[yearOffset % 12];

  // 2. Month Pillar: 12 Jie Qi (30° solar longitude sectors starting at 315° Li Chun)
  const sunLon = Astronomy.SunPosition(birthUtc).elon;
  let solarMonthIdx = Math.floor(normalizeAngle(sunLon - 315) / 30);
  // Consistency guard right on the Li Chun boundary
  if (birthUtc.getTime() >= liChunUtc.getTime() && solarMonthIdx === 11) solarMonthIdx = 0;
  if (birthUtc.getTime() < liChunUtc.getTime() && solarMonthIdx === 0) solarMonthIdx = 11;

  // Five Tigers (Wu Hu Dun): Jia/Ji year -> Month 1 (Yin) begins on Bing (2)
  const monthBranchIndex = (2 + solarMonthIdx) % 12;
  const monthStemIndex = (((yearOffset % 5) * 2 + 2) + solarMonthIdx) % 10;
  const monthStem = STEMS[monthStemIndex];
  const monthBranchRaw = BRANCHES[monthBranchIndex];

  // 3. Day Pillar: exact JDN formula ((JDN + 49) % 60), advancing at 23:00 TST (Zi hour start)
  let dayJdn = gregorianToJdn(solarCivil.year, solarCivil.month, solarCivil.day);
  if (hasTime && solarCivil.hour >= 23) {
    dayJdn += 1;
  }
  const dayOffset = ((dayJdn + 49) % 60 + 60) % 60;
  const dayStem = STEMS[dayOffset % 10];
  const dayBranchRaw = BRANCHES[dayOffset % 12];

  // 4. Hour Pillar: True Solar Hour branch & Five Rats (Wu Shu Dun)
  let hourPillar: BaZiPillar = { title: 'Hour Pillar', isUnknown: true };
  if (hasTime) {
    const hourBranchIndex = Math.floor(((solarCivil.hour + 1) % 24) / 2);
    const hourStemIndex = ((dayOffset % 5) * 2 + hourBranchIndex) % 10;
    const hourStem = STEMS[hourStemIndex];
    const hourBranchRaw = BRANCHES[hourBranchIndex];

    hourPillar = {
      title: 'Hour Pillar',
      isUnknown: false,
      heavenlyStem: { ...hourStem, tenGod: getTenGod(dayStem, hourStem) },
      earthlyBranch: {
        ...hourBranchRaw,
        hiddenStems: getHiddenStems(hourBranchRaw.name, dayStem),
      },
    };
  }

  const yearPillar: BaZiPillar = {
    title: 'Year Pillar',
    heavenlyStem: { ...yearStem, tenGod: getTenGod(dayStem, yearStem) },
    earthlyBranch: {
      ...yearBranchRaw,
      hiddenStems: getHiddenStems(yearBranchRaw.name, dayStem),
    },
  };

  const monthPillar: BaZiPillar = {
    title: 'Month Pillar',
    heavenlyStem: { ...monthStem, tenGod: getTenGod(dayStem, monthStem) },
    earthlyBranch: {
      ...monthBranchRaw,
      hiddenStems: getHiddenStems(monthBranchRaw.name, dayStem),
    },
  };

  const dayPillar: BaZiPillar = {
    title: 'Day Pillar',
    heavenlyStem: { ...dayStem, tenGod: 'Day Master' },
    earthlyBranch: {
      ...dayBranchRaw,
      hiddenStems: getHiddenStems(dayBranchRaw.name, dayStem),
    },
  };

  // Weighted Wu Xing scoring: Stems = 1.0, Branches = Hidden Stems weighted (Month Branch x1.5 De Ling)
  const rawWeights: Record<WuXingElement, number> = {
    Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0,
  };

  const activePillars = [yearPillar, monthPillar, dayPillar, ...(hourPillar.isUnknown ? [] : [hourPillar])];
  activePillars.forEach((p, idx) => {
    const isMonthPillar = idx === 1;
    if (p.heavenlyStem) {
      rawWeights[p.heavenlyStem.element] += 1.0;
    }
    if (p.earthlyBranch) {
      const hidden = p.earthlyBranch.hiddenStems;
      const wTable = HIDDEN_WEIGHTS[hidden.length] || [1.0];
      const branchMultiplier = isMonthPillar ? 1.5 : 1.0;
      hidden.forEach((hs, hIdx) => {
        rawWeights[hs.element] += (wTable[hIdx] ?? 0) * branchMultiplier;
      });
    }
  });

  const elementDistribution: Record<WuXingElement, number> = {
    Wood: Math.round(rawWeights.Wood * 10) / 10,
    Fire: Math.round(rawWeights.Fire * 10) / 10,
    Earth: Math.round(rawWeights.Earth * 10) / 10,
    Metal: Math.round(rawWeights.Metal * 10) / 10,
    Water: Math.round(rawWeights.Water * 10) / 10,
  };

  const elementPercentages = largestRemainderPercentages(rawWeights);

  // Classical Day Master Strength: Supporting Qi (Same element + Producing/Resource element) vs Total Qi
  const dayMasterElement = dayStem.element;
  const resourceElement = RESOURCE_OF[dayMasterElement];
  const totalWeight = Object.values(rawWeights).reduce((a, b) => a + b, 0) || 1;
  const supportingWeight = rawWeights[dayMasterElement] + rawWeights[resourceElement];
  const supportRatio = supportingWeight / totalWeight;

  const dayMasterStrength: BaZiCalculationResult['dayMasterStrength'] =
    supportRatio >= 0.48 ? 'Strong' : supportRatio >= 0.36 ? 'Balanced' : 'Weak';

  return {
    hasHourPillar: hasTime,
    dayMaster: dayStem,
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar,
    },
    elementDistribution,
    elementPercentages,
    dayMasterStrength,
    favorableElements: getFavorableElements(dayMasterElement, dayMasterStrength),
    unfavorableElements: getUnfavorableElements(dayMasterElement, dayMasterStrength),
  };
}

const RESOURCE_OF: Record<WuXingElement, WuXingElement> = {
  Wood: 'Water',
  Fire: 'Wood',
  Earth: 'Fire',
  Metal: 'Earth',
  Water: 'Metal',
};

function largestRemainderPercentages(weights: Record<WuXingElement, number>): Record<WuXingElement, number> {
  const elems: WuXingElement[] = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
  const total = elems.reduce((acc, el) => acc + weights[el], 0) || 1;
  const exact = elems.map((el) => {
    const pct = (weights[el] / total) * 100;
    return { el, floor: Math.floor(pct), rem: pct - Math.floor(pct) };
  });
  let remaining = 100 - exact.reduce((acc, x) => acc + x.floor, 0);
  const byRem = [...exact].sort((a, b) => b.rem - a.rem);
  for (let i = 0; i < remaining; i++) {
    byRem[i % byRem.length].floor += 1;
  }
  return Object.fromEntries(exact.map((x) => [x.el, x.floor])) as Record<WuXingElement, number>;
}

function getTenGod(dayMaster: HeavenlyStem, target: HeavenlyStem): string {
  if (dayMaster.name === target.name) return 'Friend (Bi Jian)';
  if (dayMaster.element === target.element) return 'Rob Wealth (Jie Cai)';

  const generatingMap: Record<WuXingElement, WuXingElement> = {
    Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood',
  };
  const controllingMap: Record<WuXingElement, WuXingElement> = {
    Wood: 'Earth', Earth: 'Water', Water: 'Fire', Fire: 'Metal', Metal: 'Wood',
  };

  const samePolarity = dayMaster.yinYang === target.yinYang;

  if (generatingMap[dayMaster.element] === target.element) {
    return samePolarity ? 'Eating God (Shi Shen)' : 'Hurting Officer (Shang Guan)';
  }
  if (controllingMap[dayMaster.element] === target.element) {
    return samePolarity ? 'Indirect Wealth (Pian Cai)' : 'Direct Wealth (Zheng Cai)';
  }
  if (controllingMap[target.element] === dayMaster.element) {
    return samePolarity ? 'Seven Killings (Qi Sha)' : 'Direct Officer (Zheng Guan)';
  }
  if (generatingMap[target.element] === dayMaster.element) {
    return samePolarity ? 'Indirect Resource (Pian Yin)' : 'Direct Resource (Zheng Yin)';
  }

  return 'Harmonizing Element';
}

function getHiddenStems(branchName: string, dayMaster: HeavenlyStem): HeavenlyStem[] {
  const names = HIDDEN_MAP[branchName] || [];
  return names.map((n) => {
    const found = STEMS.find((s) => s.name === n)!;
    return { ...found, tenGod: getTenGod(dayMaster, found) };
  });
}

function getFavorableElements(elem: WuXingElement, strength: string): WuXingElement[] {
  if (strength === 'Strong') {
    const drainMap: Record<WuXingElement, WuXingElement[]> = {
      Wood: ['Fire', 'Metal', 'Earth'],
      Fire: ['Earth', 'Water', 'Metal'],
      Earth: ['Metal', 'Wood', 'Water'],
      Metal: ['Water', 'Fire', 'Wood'],
      Water: ['Wood', 'Earth', 'Fire'],
    };
    return drainMap[elem];
  }
  const supportMap: Record<WuXingElement, WuXingElement[]> = {
    Wood: ['Water', 'Wood'],
    Fire: ['Wood', 'Fire'],
    Earth: ['Fire', 'Earth'],
    Metal: ['Earth', 'Metal'],
    Water: ['Metal', 'Water'],
  };
  return supportMap[elem];
}

function getUnfavorableElements(elem: WuXingElement, strength: string): WuXingElement[] {
  if (strength === 'Strong') {
    return [elem, RESOURCE_OF[elem]];
  }
  const weakenMap: Record<WuXingElement, WuXingElement[]> = {
    Wood: ['Metal', 'Fire'],
    Fire: ['Water', 'Earth'],
    Earth: ['Wood', 'Metal'],
    Metal: ['Fire', 'Water'],
    Water: ['Earth', 'Wood'],
  };
  return weakenMap[elem];
}
