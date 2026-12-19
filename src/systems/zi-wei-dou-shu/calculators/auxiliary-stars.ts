import { TransformationType, ZiWeiStar } from '../types';
import {
  HUO_START_BY_YEAR_BRANCH,
  LING_START_BY_YEAR_BRANCH,
  LU_CUN_BY_YEAR_STEM,
  TIAN_KUI_BY_YEAR_STEM,
  TIAN_MA_BY_YEAR_BRANCH,
  TIAN_YUE_BY_YEAR_STEM,
} from '../data/constants';
import { findSiHuaForStar } from './si-hua';

export interface AuxiliaryPlacementMaps {
  luckyByBranch: Map<number, ZiWeiStar[]>;
  shaByBranch: Map<number, ZiWeiStar[]>;
  helperByBranch: Map<number, ZiWeiStar[]>;
}

function pushStar(map: Map<number, ZiWeiStar[]>, branchIdx: number, star: ZiWeiStar) {
  const arr = map.get(branchIdx) || [];
  arr.push(star);
  map.set(branchIdx, arr);
}

/**
 * Places ALL Six Lucky Stars (六吉), ALL Six Sha Stars (六煞),
 * plus Lu Cun (祿存), Tian Ma (天馬), Hong Luan (紅鸞), and Tian Xi (天喜).
 */
export function computeAuxiliaryStars(
  yearStemIdx: number,
  yearBranchIdx: number,
  effectiveMonth: number,
  hourBranchIdx: number,
  activeTransforms: Array<{ star: string; type: TransformationType }>,
): AuxiliaryPlacementMaps {
  const luckyByBranch = new Map<number, ZiWeiStar[]>();
  const shaByBranch = new Map<number, ZiWeiStar[]>();
  const helperByBranch = new Map<number, ZiWeiStar[]>();

  // --- 1. Six Lucky Stars (六吉星) ---
  const zuoFuBranch = (4 + (effectiveMonth - 1)) % 12;
  const youBiBranch = (((10 - (effectiveMonth - 1)) % 12) + 12) % 12;
  const wenChangBranch = (((10 - hourBranchIdx) % 12) + 12) % 12;
  const wenQuBranch = (4 + hourBranchIdx) % 12;

  pushStar(luckyByBranch, zuoFuBranch, {
    name: 'Zuo Fu',
    chinese: '左輔',
    category: 'Minor Lucky',
    transformation: findSiHuaForStar('Zuo Fu', activeTransforms),
  });
  pushStar(luckyByBranch, youBiBranch, {
    name: 'You Bi',
    chinese: '右弼',
    category: 'Minor Lucky',
    transformation: findSiHuaForStar('You Bi', activeTransforms),
  });
  pushStar(luckyByBranch, wenChangBranch, {
    name: 'Wen Chang',
    chinese: '文昌',
    category: 'Minor Lucky',
    transformation: findSiHuaForStar('Wen Chang', activeTransforms),
  });
  pushStar(luckyByBranch, wenQuBranch, {
    name: 'Wen Qu',
    chinese: '文曲',
    category: 'Minor Lucky',
    transformation: findSiHuaForStar('Wen Qu', activeTransforms),
  });
  pushStar(luckyByBranch, TIAN_KUI_BY_YEAR_STEM[yearStemIdx], {
    name: 'Tian Kui',
    chinese: '天魁',
    category: 'Minor Lucky',
  });
  pushStar(luckyByBranch, TIAN_YUE_BY_YEAR_STEM[yearStemIdx], {
    name: 'Tian Yue',
    chinese: '天鉞',
    category: 'Minor Lucky',
  });

  // --- 2. Lu Cun (祿存) & Tian Ma (天馬) ---
  const luCunBranch = LU_CUN_BY_YEAR_STEM[yearStemIdx];
  const tianMaBranch = TIAN_MA_BY_YEAR_BRANCH[yearBranchIdx];

  pushStar(helperByBranch, luCunBranch, {
    name: 'Lu Cun',
    chinese: '祿存',
    category: 'Helper',
  });
  pushStar(helperByBranch, tianMaBranch, {
    name: 'Tian Ma',
    chinese: '天馬',
    category: 'Helper',
  });

  // --- 3. ALL Six Sha Stars (六煞星) ---
  pushStar(shaByBranch, (luCunBranch + 1) % 12, {
    name: 'Qing Yang',
    chinese: '擎羊',
    category: 'Sha / Malevolent',
  });
  pushStar(shaByBranch, (luCunBranch - 1 + 12) % 12, {
    name: 'Tuo Luo',
    chinese: '陀羅',
    category: 'Sha / Malevolent',
  });

  const huoXingBranch = (HUO_START_BY_YEAR_BRANCH[yearBranchIdx] + hourBranchIdx) % 12;
  const lingXingBranch = (LING_START_BY_YEAR_BRANCH[yearBranchIdx] + hourBranchIdx) % 12;

  pushStar(shaByBranch, huoXingBranch, {
    name: 'Huo Xing',
    chinese: '火星',
    category: 'Sha / Malevolent',
  });
  pushStar(shaByBranch, lingXingBranch, {
    name: 'Ling Xing',
    chinese: '鈴星',
    category: 'Sha / Malevolent',
  });

  const diKongBranch = (((11 - hourBranchIdx) % 12) + 12) % 12;
  const diJieBranch = (11 + hourBranchIdx) % 12;

  pushStar(shaByBranch, diKongBranch, {
    name: 'Di Kong',
    chinese: '地空',
    category: 'Sha / Malevolent',
  });
  pushStar(shaByBranch, diJieBranch, {
    name: 'Di Jie',
    chinese: '地劫',
    category: 'Sha / Malevolent',
  });

  // --- 4. Hong Luan (紅鸞) & Tian Xi (天喜) ---
  const hongLuanBranch = (((3 - yearBranchIdx) % 12) + 12) % 12;
  const tianXiBranch = (hongLuanBranch + 6) % 12;

  pushStar(helperByBranch, hongLuanBranch, {
    name: 'Hong Luan',
    chinese: '紅鸞',
    category: 'Helper',
  });
  pushStar(helperByBranch, tianXiBranch, {
    name: 'Tian Xi',
    chinese: '天喜',
    category: 'Helper',
  });

  return { luckyByBranch, shaByBranch, helperByBranch };
}
