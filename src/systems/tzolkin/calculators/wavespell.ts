import { SolarSeal, TzolkinKin } from '../types';
import { getKin } from './kin';

export interface TzolkinWavespellResult {
  wavespellSeal: SolarSeal;
  wavespellDay: number;
}

/**
 * Menghitung Wavespell 13-hari (Seal pembuka Tone 1 & hari ke-1..13 dalam Wavespell).
 */
export function calculateWavespell(destinyKin: TzolkinKin): TzolkinWavespellResult {
  const wavespellDay = ((destinyKin.tone.number - 1) % 13) + 1;
  const wavespellOriginKin = (((destinyKin.kinNumber - wavespellDay) % 260) + 260) % 260 + 1;
  const wavespellOrigin = getKin(wavespellOriginKin);

  return {
    wavespellSeal: wavespellOrigin.seal,
    wavespellDay,
  };
}
