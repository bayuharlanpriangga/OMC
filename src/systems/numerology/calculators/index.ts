import { BirthProfile } from '../../../types/birth-data';
import { NumerologyCalculationResult } from '../types';
import { resolveNumerologyTradition } from './parameters';
import { splitNameParts } from './reduction';
import { calculateBirthNumerology } from './birth';
import { calculateNameNumerology } from './name';
import { calculatePlanesOfExpression } from './planes-of-expression';
import { calculateHybridNumerology } from './hybrid';
import { calculatePersentation } from './persentation';

export * from './reduction';
export * from './parameters';
export { calculateBirthNumerology } from './birth';
export { calculateNameNumerology } from './name';
export { calculatePlanesOfExpression } from './planes-of-expression';
export { calculateHybridNumerology } from './hybrid';
export { calculatePersentation } from './persentation';

export function calculateNumerology(
  profile: BirthProfile,
  settings: Record<string, any> = {}
): NumerologyCalculationResult {
  const tradition = resolveNumerologyTradition(settings.method);
  const birthResult = calculateBirthNumerology(profile.birthDate);
  const parts = splitNameParts(profile.name || '');
  const nameResult = calculateNameNumerology(parts, tradition);
  const planesOfExpression = calculatePlanesOfExpression(parts, tradition);
  const hybridResult = calculateHybridNumerology(birthResult.birth, nameResult.name, tradition);
  const persentation = calculatePersentation(
    birthResult.birth,
    nameResult.name,
    planesOfExpression,
    hybridResult.hybrid,
    tradition
  );

  return {
    lifePathNumber: birthResult.lifePathNumber,
    birthdayNumber: birthResult.birthdayNumber,
    destinyNumber: nameResult.destinyNumber,
    soulUrgeNumber: nameResult.soulUrgeNumber,
    personalityNumber: nameResult.personalityNumber,
    maturityNumber: hybridResult.maturityNumber,
    personalYearNumber: birthResult.personalYearNumber,
    currentYear: birthResult.currentYear,
    currentAge: birthResult.currentAge,
    calculationMethod: tradition.label,
    birth: birthResult.birth,
    numberDistribution: persentation.numberDistribution,
    dominantNumbers: persentation.dominantNumbers,
    name: nameResult.name,
    planesOfExpression,
    hybrid: hybridResult.hybrid,
    digitBreakdown: {
      lifePathSteps: birthResult.lifePathSteps,
      destinySteps: nameResult.destinySteps,
    },
  };
}
