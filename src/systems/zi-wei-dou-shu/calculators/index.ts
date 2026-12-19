import { BirthProfile } from '../../../types/birth-data';
import { ZiWeiCalculationResult, ZiWeiGender, ZiWeiPalace } from '../types';
import {
  BRANCH_CHINESE,
  BRANCH_NAMES,
  PALACE_NAMES,
  SHI_CHEN_LABELS,
  STEM_CHINESE,
  STEM_NAMES,
} from '../data/constants';
import { resolveZiWeiLunarDate } from './lunar';
import { computePalaceFoundation, getElementBureau } from './palaces';
import { buildMajorStarsForBranch, computeMajorStarBranches } from './major-stars';
import { computeAuxiliaryStars } from './auxiliary-stars';
import { getSiHuaForYearStem, summarizeSiHua } from './si-hua';
import {
  computeChangShengForBranch,
  computeDaXianForBranch,
  resolveLuckPolarity,
} from './luck-cycles';

export { getElementBureau };

export function calculateZiWeiDouShu(
  profile: BirthProfile,
  settings: Record<string, any> = {},
): ZiWeiCalculationResult {
  const gender: ZiWeiGender = settings.gender === 'female' ? 'female' : 'male';
  const useTrueSolarTime = settings.trueSolarTime !== false;

  // 1. Astronomical Chinese Lunar Date, True Solar Time & Late Zi Shift
  const resolved = resolveZiWeiLunarDate(profile, useTrueSolarTime);

  // 2. Ming Gong, Shen Gong, Wu Hu Dun Palace Stems, Wu Xing Ju, Ming Zhu & Shen Zhu
  const foundation = computePalaceFoundation(
    resolved.effectiveLunarYear,
    resolved.effectiveMonth,
    resolved.hourBranchIdx,
  );

  // 3. Yin/Yang Year Polarity & Gender -> Da Xian & Chang Sheng direction
  const polarity = resolveLuckPolarity(foundation.yearStemIdx, gender);

  // 4. Four Transformations (Si Hua)
  const activeTransforms = getSiHuaForYearStem(foundation.yearStemIdx);

  // 5. 14 Major Imperial Stars & Auxiliary Stars (Six Lucky, Six Sha, Lu Cun, Tian Ma, Hong Luan, Tian Xi)
  const majorStarBranches = computeMajorStarBranches(resolved.lunarDay, foundation.bureauNumber);
  const { luckyByBranch, shaByBranch, helperByBranch } = computeAuxiliaryStars(
    foundation.yearStemIdx,
    foundation.yearBranchIdx,
    resolved.effectiveMonth,
    resolved.hourBranchIdx,
    activeTransforms,
  );

  // 6. Assemble 12 Palaces counter-clockwise starting from Life Palace (Ming Gong)
  const palaces: ZiWeiPalace[] = [];
  for (let i = 0; i < 12; i++) {
    const palaceBranchIdx = (((foundation.lifePalaceBranchIdx - i) % 12) + 12) % 12;
    const palaceStemIdx = foundation.stemForBranch(palaceBranchIdx);
    const palaceDef = PALACE_NAMES[i];

    const majorStars = buildMajorStarsForBranch(
      palaceBranchIdx,
      majorStarBranches,
      activeTransforms,
    );
    const luckyStars = luckyByBranch.get(palaceBranchIdx) || [];
    const shaStars = shaByBranch.get(palaceBranchIdx) || [];
    const helperStars = helperByBranch.get(palaceBranchIdx) || [];

    const daXian = computeDaXianForBranch(
      palaceBranchIdx,
      foundation.lifePalaceBranchIdx,
      foundation.bureauNumber,
      polarity.isClockwise,
    );
    const changSheng = computeChangShengForBranch(
      palaceBranchIdx,
      foundation.bureauNumber,
      polarity.isClockwise,
    );

    palaces.push({
      index: i,
      name: palaceDef.name,
      chinese: palaceDef.chinese,
      earthlyBranch: BRANCH_NAMES[palaceBranchIdx],
      earthlyBranchChinese: BRANCH_CHINESE[palaceBranchIdx],
      heavenlyStem: STEM_NAMES[palaceStemIdx],
      heavenlyStemChinese: STEM_CHINESE[palaceStemIdx],
      isLifePalace: i === 0,
      isBodyPalace: palaceBranchIdx === foundation.bodyPalaceBranchIdx,
      majorStars,
      luckyStars,
      shaStars,
      helperStars,
      minorStars: [...luckyStars, ...shaStars, ...helperStars].map(
        (s) => `${s.name} (${s.chinese})`,
      ),
      daXian,
      changSheng,
    });
  }

  const transformationsSummary = summarizeSiHua(palaces);
  const lunarYearLabel = `${STEM_NAMES[foundation.yearStemIdx]} ${BRANCH_NAMES[foundation.yearBranchIdx]} (${STEM_CHINESE[foundation.yearStemIdx]}${BRANCH_CHINESE[foundation.yearBranchIdx]})`;
  const leapTag = resolved.isLeap ? ' (Leap)' : '';

  return {
    lunarBirthDate: `${lunarYearLabel} · Lunar Month ${resolved.lunarMonth}${leapTag}, Day ${resolved.lunarDay}`,
    lifePalaceBranch: `${BRANCH_NAMES[foundation.lifePalaceBranchIdx]} (${BRANCH_CHINESE[foundation.lifePalaceBranchIdx]})`,
    bodyPalaceBranch: `${BRANCH_NAMES[foundation.bodyPalaceBranchIdx]} (${BRANCH_CHINESE[foundation.bodyPalaceBranchIdx]})`,
    elementBureau: foundation.elementBureau,
    mingZhu: foundation.mingZhu,
    shenZhu: foundation.shenZhu,
    palaces,
    transformationsSummary,
    calculationMeta: {
      gender,
      yinYangGenderLabel: polarity.yinYangGenderLabel,
      daXianDirection: polarity.direction,
      trueSolarTimeApplied: resolved.trueSolarTimeApplied,
      civilTimeFormatted: resolved.civilTimeFormatted,
      trueSolarTimeFormatted: resolved.trueSolarTimeFormatted,
      shiChenLabel: SHI_CHEN_LABELS[resolved.hourBranchIdx],
      lateZiShifted: resolved.lateZiShifted,
      lunarYear: resolved.lunarYear,
      lunarMonth: resolved.lunarMonth,
      lunarDay: resolved.lunarDay,
      isLeapMonth: resolved.isLeap,
      leapMonthSplitApplied: resolved.leapMonthSplitApplied,
      bureauNumber: foundation.bureauNumber,
      siHuaSchool: 'Zhong Zhou / Quan Shu Standard',
    },
  };
}
