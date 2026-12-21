import { BirthProfile } from '../../../types/birth-data';
import { TzolkinCalculationResult } from '../types';
import { calculateCastle } from './castle';
import { calculateDestinyKin, dreamspellElapsedDays, getKin, getSealByNumber } from './kin';
import { calculateOracle } from './oracle';
import { calculateWavespell } from './wavespell';

export {
  calculateDestinyKin,
  dreamspellElapsedDays,
  getKin,
  getSealByNumber,
  calculateOracle,
  calculateWavespell,
  calculateCastle,
};

export function calculateTzolkin(
  profile: BirthProfile,
  _settings: Record<string, any> = {}
): TzolkinCalculationResult {
  const destinyKin = calculateDestinyKin(profile.birthDate);
  const oracle = calculateOracle(destinyKin);
  const { wavespellSeal, wavespellDay } = calculateWavespell(destinyKin);
  const { castle, colorDirection } = calculateCastle(destinyKin);

  return {
    destinyKin,
    wavespellSeal,
    wavespellDay,
    oracle,
    castle,
    colorDirection,
  };
}
