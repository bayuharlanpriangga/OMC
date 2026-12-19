import { TransformationType, ZiWeiStar } from '../types';
import { BRIGHTNESS_MAP, MAJOR_STAR_DEFS } from '../data/constants';
import { findSiHuaForStar } from './si-hua';

/** Classical An Zi Wei Xing (安紫微星): Purple Emperor branch index from Lunar Day (1..30) & Bureau (2..6). */
export function getZiWeiBranchIndex(lunarDay: number, ju: number): number {
  const r = lunarDay % ju;
  const x = r === 0 ? 0 : ju - r;
  const q = (lunarDay + x) / ju;
  const base = (2 + q - 1) % 12; // Start at Yin (2)
  return x % 2 === 1 ? (((base - x) % 12) + 12) % 12 : (base + x) % 12;
}

/** Places all 14 Major Imperial Stars (Zi Wei 6-star + Tian Fu 8-star groups) on Earthly Branches (0..11). */
export function computeMajorStarBranches(lunarDay: number, ju: number): Record<string, number> {
  const ziWeiBranch = getZiWeiBranchIndex(lunarDay, ju);
  const tianFuBranch = (((4 - ziWeiBranch) % 12) + 12) % 12; // Mirror across Yin-Shen axis

  return {
    ziwei: ziWeiBranch,
    tianji: (ziWeiBranch - 1 + 12) % 12,
    taiyang: (ziWeiBranch - 3 + 12) % 12,
    wuqu: (ziWeiBranch - 4 + 12) % 12,
    tiantong: (ziWeiBranch - 5 + 12) % 12,
    lianzhen: (ziWeiBranch - 8 + 12) % 12,
    tianfu: tianFuBranch,
    taiyin: (tianFuBranch + 1) % 12,
    tanlang: (tianFuBranch + 2) % 12,
    jumen: (tianFuBranch + 3) % 12,
    tianxiang: (tianFuBranch + 4) % 12,
    tianliang: (tianFuBranch + 5) % 12,
    qisha: (tianFuBranch + 6) % 12,
    pojun: (tianFuBranch + 10) % 12,
  };
}

/** Builds Major Stars residing in a given Earthly Branch with classical brightness and Si Hua tags. */
export function buildMajorStarsForBranch(
  branchIdx: number,
  majorStarBranches: Record<string, number>,
  activeTransforms: Array<{ star: string; type: TransformationType }>,
): ZiWeiStar[] {
  const result: ZiWeiStar[] = [];
  for (const def of MAJOR_STAR_DEFS) {
    if (majorStarBranches[def.id] !== branchIdx) continue;
    const code = def.brightnessByBranch[branchIdx] || 'L';
    const brightness = BRIGHTNESS_MAP[code] || 'Li (Average)';
    result.push({
      name: def.name,
      chinese: def.chinese,
      brightness,
      category: 'Major Imperial',
      transformation: findSiHuaForStar(def.name, activeTransforms),
    });
  }
  return result;
}
