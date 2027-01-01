import { BaZiCalculationResult, BaZiTenGodStat, TenGodId } from '../../../types';
import { TEN_GOD_COMBO_RULES } from './data';

export function findActiveTenGodCombos(
  tenGod: BaZiTenGodStat,
  calc: BaZiCalculationResult
): Array<{ title: string; description: string }> {
  if (tenGod.percentage <= 0) return [];

  const activeMap = new Map<TenGodId, BaZiTenGodStat>();
  for (const tg of calc.tenGodsDistribution) {
    if (tg.percentage >= 10 || tg.stemCount > 0) {
      activeMap.set(tg.id, tg);
    }
  }

  const rules = TEN_GOD_COMBO_RULES[tenGod.id] || [];
  const hits: Array<{ title: string; description: string }> = [];

  for (const rule of rules) {
    if (rule.partnerIds.some((pid) => activeMap.has(pid))) {
      hits.push({ title: rule.title, description: rule.description });
      if (hits.length >= 2) break;
    }
  }

  return hits;
}
