import { NumerologyPlaneEntry, NumerologyPlanesOfExpression } from '../types';
import { PLANE_LETTERS, ZERO_FIGURE } from '../data/constants';
import { letterValue, toFigure } from './reduction';

function buildPlaneEntry(allLetters: string[], planeSet: Set<string>): NumerologyPlaneEntry {
  const matched = allLetters.filter((ch) => planeSet.has(ch));
  const raw = matched.reduce((acc, ch) => acc + letterValue(ch), 0);
  return {
    figure: raw > 0 ? toFigure(raw) : ZERO_FIGURE,
    count: matched.length,
    letters: matched,
  };
}

export function calculatePlanesOfExpression(parts: string[]): NumerologyPlanesOfExpression | null {
  if (parts.length === 0) return null;

  const allLetters = parts.join('').split('');
  return {
    physical: buildPlaneEntry(allLetters, PLANE_LETTERS.physical),
    mental: buildPlaneEntry(allLetters, PLANE_LETTERS.mental),
    emotional: buildPlaneEntry(allLetters, PLANE_LETTERS.emotional),
    intuitive: buildPlaneEntry(allLetters, PLANE_LETTERS.intuitive),
  };
}
