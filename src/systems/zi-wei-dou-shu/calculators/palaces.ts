import {
  BUREAU_LABELS,
  MING_ZHU_BY_BRANCH,
  NA_YIN_JU,
  SHEN_ZHU_BY_BRANCH,
} from '../data/constants';

export interface PalaceFoundation {
  yearStemIdx: number;
  yearBranchIdx: number;
  lifePalaceBranchIdx: number;
  bodyPalaceBranchIdx: number;
  lifePalaceStemIdx: number;
  yinStemIdx: number;
  bureauNumber: 2 | 3 | 4 | 5 | 6;
  elementBureau: string;
  mingZhu: string;
  shenZhu: string;
  stemForBranch: (branchIdx: number) => number;
}

/**
 * 60 Jia-Zi Na Yin -> Wu Xing Ju (Five Element Bureau: 2, 3, 4, 5, 6).
 * Derived from the Life Palace's Heavenly Stem and Earthly Branch.
 */
export function getElementBureau(
  stemIdx: number,
  branchIdx: number,
): { ju: 2 | 3 | 4 | 5 | 6; label: string } {
  let sexagenaryIdx = 0;
  for (let i = 0; i < 60; i++) {
    if (i % 10 === stemIdx && i % 12 === branchIdx) {
      sexagenaryIdx = i;
      break;
    }
  }
  const pairIdx = Math.floor(sexagenaryIdx / 2); // 0..29
  const ju = NA_YIN_JU[pairIdx];
  return { ju, label: BUREAU_LABELS[ju] };
}

/**
 * Computes Ming Gong (Life Palace), Shen Gong (Body Palace), Wu Hu Dun (Five Tigers)
 * Heavenly Stems for all 12 branches, Wu Xing Ju (Element Bureau), Ming Zhu, and Shen Zhu.
 */
export function computePalaceFoundation(
  effectiveLunarYear: number,
  effectiveMonth: number,
  hourBranchIdx: number,
): PalaceFoundation {
  const yearStemIdx = (((effectiveLunarYear - 4) % 10) + 10) % 10;
  const yearBranchIdx = (((effectiveLunarYear - 4) % 12) + 12) % 12;

  // Ming Gong: start at Yin (2), forward by lunar month, backward by Shi Chen hour
  const lifePalaceBranchIdx = (((2 + (effectiveMonth - 1) - hourBranchIdx) % 12) + 12) % 12;
  // Shen Gong: start at Yin (2), forward by lunar month, forward by Shi Chen hour
  const bodyPalaceBranchIdx = (((2 + (effectiveMonth - 1) + hourBranchIdx) % 12) + 12) % 12;

  // Wu Hu Dun (五虎遁): Heavenly Stem at Yin palace -> stems for all 12 branches
  const yinStemIdx = ((yearStemIdx % 5) * 2 + 2) % 10;
  const stemForBranch = (branchIdx: number) => (yinStemIdx + ((branchIdx - 2 + 12) % 12)) % 10;

  const lifePalaceStemIdx = stemForBranch(lifePalaceBranchIdx);
  const { ju: bureauNumber, label: elementBureau } = getElementBureau(
    lifePalaceStemIdx,
    lifePalaceBranchIdx,
  );

  return {
    yearStemIdx,
    yearBranchIdx,
    lifePalaceBranchIdx,
    bodyPalaceBranchIdx,
    lifePalaceStemIdx,
    yinStemIdx,
    bureauNumber,
    elementBureau,
    mingZhu: MING_ZHU_BY_BRANCH[lifePalaceBranchIdx],
    shenZhu: SHEN_ZHU_BY_BRANCH[yearBranchIdx],
    stemForBranch,
  };
}
