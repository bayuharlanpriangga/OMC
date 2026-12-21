import {
  NumerologyBirthSection,
  NumerologyDistributionEntry,
  NumerologyHybridSection,
  NumerologyNameSection,
  NumerologyPlanesOfExpression,
} from '../types';
import { NumerologyTradition, PYTHAGOREAN_TRADITION } from './parameters';
import { reduceNumber } from './reduction';

export interface PersentationNumerologyResult {
  numberDistribution: NumerologyDistributionEntry[];
  dominantNumbers: number[];
}

/**
 * Distribusi angka berbobot (Persentation Numbers):
 * Bobot total 100% mengikuti skala numerologi (angka inti berbobot lebih besar daripada angka pendukung).
 */
export function calculatePersentation(
  birth: NumerologyBirthSection,
  name: NumerologyNameSection | null,
  planesOfExpression: NumerologyPlanesOfExpression | null,
  hybrid: NumerologyHybridSection | null,
  tradition: NumerologyTradition = PYTHAGOREAN_TRADITION
): PersentationNumerologyResult {
  const weightedItems: Array<{ num: number; weight: number }> = [
    { num: birth.lifePath.base, weight: 17.5 },
    { num: birth.birthDay.base, weight: 8.0 },
    ...birth.pinnacles.map((p) => ({ num: reduceNumber(p.value, false).value, weight: 2.0 })),
    ...birth.cycles.map((c) => ({ num: reduceNumber(c.value, false).value, weight: 1.5 })),
  ];

  if (name && planesOfExpression && hybrid) {
    weightedItems.push(
      { num: name.expression.base, weight: 11.5 },
      { num: name.minorExpression.base, weight: 3.0 },
      { num: name.heartsDesire.base, weight: 7.0 },
      { num: name.minorHeartsDesire.base, weight: 2.5 },
      { num: name.personality.base, weight: 6.0 },
      { num: name.heartPersonalityBridge, weight: 2.0 },
      { num: name.balance.base, weight: 2.5 },
      { num: tradition.letterValue(name.cornerstone), weight: 2.0 },
      { num: name.subconsciousSelf, weight: 2.0 },
      { num: planesOfExpression.physical.figure.base, weight: 3.0 },
      { num: planesOfExpression.mental.figure.base, weight: 3.0 },
      { num: planesOfExpression.emotional.figure.base, weight: 3.0 },
      { num: planesOfExpression.intuitive.figure.base, weight: 3.0 },
      { num: hybrid.maturity.base, weight: 4.0 },
      { num: hybrid.lifePathExpressionBridge, weight: 2.0 },
      { num: hybrid.rationalThought.base, weight: 5.5 }
    );
  }

  const tallyCounts = new Map<number, number>();
  const tallyWeights = new Map<number, number>();
  let totalWeight = 0;

  for (const item of weightedItems) {
    if (item.num >= 1 && item.num <= 9) {
      tallyCounts.set(item.num, (tallyCounts.get(item.num) || 0) + 1);
      tallyWeights.set(item.num, (tallyWeights.get(item.num) || 0) + item.weight);
      totalWeight += item.weight;
    }
  }

  const numberDistribution = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
    const count = tallyCounts.get(n) || 0;
    const weight = tallyWeights.get(n) || 0;
    return {
      number: n,
      count,
      percent: totalWeight > 0 ? Math.round((weight / totalWeight) * 1000) / 10 : 0,
    };
  });

  const maxPercent = Math.max(...numberDistribution.map((e) => e.percent));
  const dominantNumbers =
    maxPercent > 0
      ? numberDistribution.filter((e) => e.percent === maxPercent).map((e) => e.number)
      : [];

  return {
    numberDistribution,
    dominantNumbers,
  };
}
