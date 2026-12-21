import { BirthProfile } from '../../../types/birth-data';
import { AstrologyCalculationResult } from '../types';
import { AstrologyCalculationSettings, calculateAstrologyAtUtc } from './core/engine';
import { resolveProfileBirthUtc } from './core/time';

export type { AstrologyCalculationSettings };

export function calculateNatalChart(
  profile: BirthProfile,
  settings: AstrologyCalculationSettings = {}
): AstrologyCalculationResult {
  const { utcDate, hasExactTime } = resolveProfileBirthUtc(profile);
  return calculateAstrologyAtUtc(
    utcDate,
    { latitude: profile.latitude, longitude: profile.longitude },
    hasExactTime,
    settings,
    'natal'
  );
}
