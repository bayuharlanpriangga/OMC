import { BirthProfile } from '../../../types/birth-data';
import { normalizeAngle } from '../../astrology/calculators/natal/calculator';
import { BaZiCalculationMeta, BaZiCalculationResult } from '../types';
import { JIE_QI_SOLAR_MONTHS } from '../data/constants';
import { resolveSolarBirthTime } from './solar-time';
import { buildFourPillars } from './pillars';
import { computeElementsAndTenGods } from './elements-ten-gods';
import { detectShenSha } from './shen-sha';
import { detectInteractions } from './interactions';

export { resolveSolarBirthTime, toTrueSolarCivil, findLiChunUtc, gregorianToJdn } from './solar-time';
export { buildFourPillars, getTenGodId, sortPillars, toActiveRefs } from './pillars';
export { computeElementsAndTenGods } from './elements-ten-gods';
export { detectShenSha } from './shen-sha';
export { detectInteractions } from './interactions';

export function calculateBaZi(
  profile: BirthProfile,
  _settings: Record<string, any> = {}
): BaZiCalculationResult {
  const solar = resolveSolarBirthTime(profile);
  const built = buildFourPillars(solar);
  const stats = computeElementsAndTenGods(built.pillars, built.dayMaster, built.monthBranchRaw);

  const { stars: shenSha, byPillar } = detectShenSha(built.pillars, built.voidBranchNames);
  built.pillars.year.pillarShenSha = byPillar.Year;
  built.pillars.month.pillarShenSha = byPillar.Month;
  built.pillars.day.pillarShenSha = byPillar.Day;
  if (!built.pillars.hour.isUnknown) {
    built.pillars.hour.pillarShenSha = byPillar.Hour;
  }

  const interactions = detectInteractions(built.pillars);

  const solarTermInfo = JIE_QI_SOLAR_MONTHS[built.solarMonthIdx] || JIE_QI_SOLAR_MONTHS[0];
  const calculationMeta: BaZiCalculationMeta = {
    method:
      'Zi Ping BaZi (子平八字) — Seasonal Wang-Xiang (旺相休囚死), Month Command (×1.5) & Unified 7-Character Hidden Stems',
    timezone: solar.timezone,
    utcOffsetLabel: solar.utcOffsetLabel,
    civilTimeFormatted: solar.hasTime
      ? `${profile.birthDate} ${profile.birthTime}`
      : `${profile.birthDate} (Waktu tidak diketahui)`,
    trueSolarTimeApplied: solar.hasTime,
    trueSolarTimeFormatted: solar.solarCivil.formatted,
    standardMeridianDeg: solar.standardMeridianDeg,
    longitudeDeg: Math.round(solar.longitudeDeg * 1000) / 1000,
    longitudeCorrectionMin: solar.longitudeCorrectionMin,
    equationOfTimeMin: solar.solarCivil.eotMinutes,
    dayBoundaryRule: '23:00 True Solar Time (Late Zi → berganti ke hari berikutnya)',
    monthPillarBasis: 'Berdasarkan 12 Jie Qi (Solar Term astronomis, bukan bulan lunar)',
    solarTermName: solarTermInfo.name,
    solarTermChinese: solarTermInfo.chinese,
    solarLongitudeDeg: Math.round(normalizeAngle(solar.sunLon) * 100) / 100,
    liChunUtcIso: solar.liChunUtc.toISOString(),
    dayPillarJiaZi: `${built.dayMaster.name} ${built.dayBranchRaw.name} (${built.dayMaster.chinese}${built.dayBranchRaw.chinese})`,
    voidBranches: built.voidBranchLabels,
    voidBranchHanzi: built.voidBranchHanzi,
    supportRatioPercent: stats.supportRatioPercent,
    deLingStatus: stats.deLingStatus,
  };

  return {
    hasHourPillar: solar.hasTime,
    dayMaster: built.dayMaster,
    pillars: built.pillars,
    elementDistribution: stats.elementDistribution,
    elementPercentages: stats.elementPercentages,
    dayMasterStrength: stats.dayMasterStrength,
    favorableElements: stats.favorableElements,
    unfavorableElements: stats.unfavorableElements,
    tenGodsDistribution: stats.tenGodsDistribution,
    tenGodsGroupSummary: stats.tenGodsGroupSummary,
    dominantTenGod: stats.dominantTenGod,
    shenSha,
    interactions,
    calculationMeta,
  };
}
