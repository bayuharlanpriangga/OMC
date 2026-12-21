import { NumerologyPlaneEntry, NumerologyPlanesOfExpression } from '../types';
import { PLANE_LETTERS, ZERO_FIGURE } from '../data/constants';
import { NumerologyTradition, PYTHAGOREAN_TRADITION } from './parameters';
import { toFigure } from './reduction';

function buildPlaneEntry(
  allLetters: string[],
  planeSet: Set<string>,
  tradition: NumerologyTradition
): NumerologyPlaneEntry {
  const matched = allLetters.filter((ch) => planeSet.has(ch));
  const raw = matched.reduce((acc, ch) => acc + tradition.letterValue(ch), 0);
  return {
    figure: raw > 0 ? toFigure(raw) : ZERO_FIGURE,
    count: matched.length,
    letters: matched,
  };
}

export function calculatePlanesOfExpression(
  parts: string[],
  tradition: NumerologyTradition = PYTHAGOREAN_TRADITION
): NumerologyPlanesOfExpression | null {
  if (parts.length === 0) return null;

  const allLetters = parts.join('').split('');
  return {
    physical: buildPlaneEntry(allLetters, PLANE_LETTERS.physical, tradition),
    mental: buildPlaneEntry(allLetters, PLANE_LETTERS.mental, tradition),
    emotional: buildPlaneEntry(allLetters, PLANE_LETTERS.emotional, tradition),
    intuitive: buildPlaneEntry(allLetters, PLANE_LETTERS.intuitive, tradition),
  };
}
