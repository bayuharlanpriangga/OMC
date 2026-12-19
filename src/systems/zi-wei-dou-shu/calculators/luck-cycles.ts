import { ZiWeiDaXianRange, ZiWeiGender } from '../types';
import { CHANG_SHENG_STAGES, CHANG_SHENG_START_BY_JU } from '../data/constants';

export interface LuckPolarity {
  isYangYear: boolean;
  isClockwise: boolean;
  step: 1 | -1;
  direction: 'Clockwise' | 'Counter-Clockwise';
  yinYangGenderLabel: string;
}

/**
 * Classical Yin/Yang Year Polarity + Gender rule:
 * Yang Male (陽男) or Yin Female (陰女) -> Clockwise (+1, 順行)
 * Yin Male (陰男) or Yang Female (陽女) -> Counter-Clockwise (-1, 逆行)
 */
export function resolveLuckPolarity(yearStemIdx: number, gender: ZiWeiGender): LuckPolarity {
  const isYangYear = yearStemIdx % 2 === 0;
  const isClockwise = (isYangYear && gender === 'male') || (!isYangYear && gender === 'female');
  const yinYangGenderLabel = isYangYear
    ? gender === 'male'
      ? 'Yang Male (陽男)'
      : 'Yang Female (陽女)'
    : gender === 'male'
      ? 'Yin Male (陰男)'
      : 'Yin Female (陰女)';

  return {
    isYangYear,
    isClockwise,
    step: isClockwise ? 1 : -1,
    direction: isClockwise ? 'Clockwise' : 'Counter-Clockwise',
    yinYangGenderLabel,
  };
}

/** Computes the 10-year Da Xian (大限) age range for a palace branch. */
export function computeDaXianForBranch(
  palaceBranchIdx: number,
  lifePalaceBranchIdx: number,
  bureauNumber: 2 | 3 | 4 | 5 | 6,
  isClockwise: boolean,
): ZiWeiDaXianRange {
  const order = isClockwise
    ? (palaceBranchIdx - lifePalaceBranchIdx + 12) % 12
    : (lifePalaceBranchIdx - palaceBranchIdx + 12) % 12;
  const startAge = bureauNumber + order * 10;
  const endAge = startAge + 9;
  return {
    startAge,
    endAge,
    label: `${startAge}–${endAge}`,
  };
}

/** Computes the Chang Sheng 12 Life Stage (長生十二神) for a palace branch. */
export function computeChangShengForBranch(
  palaceBranchIdx: number,
  bureauNumber: 2 | 3 | 4 | 5 | 6,
  isClockwise: boolean,
): { name: string; chinese: string } {
  const startBranch = CHANG_SHENG_START_BY_JU[bureauNumber];
  const idx = isClockwise
    ? (palaceBranchIdx - startBranch + 12) % 12
    : (startBranch - palaceBranchIdx + 12) % 12;
  return CHANG_SHENG_STAGES[idx];
}
