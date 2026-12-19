import { BirthProfile } from '../../../types/birth-data';
import { NumerologyCalculationResult } from '../types';
import { splitNameParts } from './reduction';
import { calculateBirthNumerology } from './birth';
import { calculateNameNumerology } from './name';
import { calculatePlanesOfExpression } from './planes-of-expression';
import { calculateHybridNumerology } from './hybrid';
import { calculatePersentation } from './persentation';

export * from './reduction';
export { calculateBirthNumerology } from './birth';
export { calculateNameNumerology } from './name';
export { calculatePlanesOfExpression } from './planes-of-expression';
export { calculateHybridNumerology } from './hybrid';
export { calculatePersentation } from './persentation';

export function calculateNumerology(
  profile: BirthProfile,
  _settings: Record<string, any> = {}
): NumerologyCalculationResult {
  const birthResult = calculateBirthNumerology(profile.birthDate);
  const parts = splitNameParts(profile.name || '');
  const nameResult = calculateNameNumerology(parts);
  const planesOfExpression = calculatePlanesOfExpression(parts);
  const hybridResult = calculateHybridNumerology(birthResult.birth, nameResult.name);
  const persentation = calculatePersentation(
    birthResult.birth,
    nameResult.name,
    planesOfExpression,
    hybridResult.hybrid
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
    calculationMethod: 'Pythagorean',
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
