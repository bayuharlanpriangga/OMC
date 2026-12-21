import {
  NumerologyBirthSection,
  NumerologyHybridSection,
  NumerologyNameSection,
  NumerologyNumber,
} from '../types';
import { NumerologyTradition, PYTHAGOREAN_TRADITION } from './parameters';
import { getNumberDetails, reduceNumber, toFigure } from './reduction';

export interface HybridNumerologyResult {
  hybrid: NumerologyHybridSection | null;
  maturityNumber: NumerologyNumber | null;
}

export function calculateHybridNumerology(
  birth: NumerologyBirthSection,
  name: NumerologyNameSection | null,
  tradition: NumerologyTradition = PYTHAGOREAN_TRADITION
): HybridNumerologyResult {
  if (!name || name.nameParts.length === 0) {
    return { hybrid: null, maturityNumber: null };
  }

  // Maturity = Life Path + Expression (Master Number dipertahankan)
  const maturityRaw = birth.lifePath.value + name.expression.value;
  const maturityFigure = toFigure(maturityRaw);

  // Rational Thought = First Name (reduced, master kept) + Birth Day (reduced, master kept)
  const firstNameRaw = name.nameParts[0]
    .split('')
    .reduce((acc, ch) => acc + tradition.letterValue(ch), 0);
  const rationalThoughtRaw = reduceNumber(firstNameRaw, true).value + birth.birthDay.value;

  return {
    hybrid: {
      maturity: maturityFigure,
      lifePathExpressionBridge: Math.abs(birth.lifePath.base - name.expression.base),
      rationalThought: toFigure(rationalThoughtRaw),
    },
    maturityNumber: getNumberDetails(maturityRaw),
  };
}
