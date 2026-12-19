import { TransformationType, ZiWeiPalace } from '../types';
import { SI_HUA_BY_YEAR_STEM, SI_HUA_ORDER } from '../data/constants';

export interface SiHuaSummaryItem {
  star: string;
  type: TransformationType;
  palace: string;
}

/** Returns the 4 Four Transformations (四化) triggered by the Birth Lunar Year's Heavenly Stem. */
export function getSiHuaForYearStem(
  yearStemIdx: number,
): Array<{ star: string; type: TransformationType }> {
  return SI_HUA_BY_YEAR_STEM[yearStemIdx] || SI_HUA_BY_YEAR_STEM[0];
}

/** Matches a star name against active Si Hua transformations. */
export function findSiHuaForStar(
  starName: string,
  activeTransforms: Array<{ star: string; type: TransformationType }>,
): TransformationType | undefined {
  return activeTransforms.find((t) => starName.includes(t.star))?.type;
}

/** Collects and sorts all 4 Si Hua items across Major and Lucky stars in canonical Lu -> Quan -> Ke -> Ji order. */
export function summarizeSiHua(palaces: ZiWeiPalace[]): SiHuaSummaryItem[] {
  const summary: SiHuaSummaryItem[] = [];
  for (const palace of palaces) {
    for (const s of [...palace.majorStars, ...palace.luckyStars]) {
      if (s.transformation) {
        summary.push({
          star: s.name.split('(')[0].trim(),
          type: s.transformation,
          palace: palace.name,
        });
      }
    }
  }
  summary.sort((a, b) => SI_HUA_ORDER.indexOf(a.type) - SI_HUA_ORDER.indexOf(b.type));
  return summary;
}
