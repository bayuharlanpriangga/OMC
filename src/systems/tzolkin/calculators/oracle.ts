import { SolarSeal, TzolkinKin } from '../types';
import { getSealByNumber } from './kin';

export interface TzolkinOracle {
  guide: SolarSeal;
  antipode: SolarSeal;
  analog: SolarSeal;
  occult: SolarSeal;
}

// Antipode (challenge): opposite seal on the 20-seal wheel (+10).
export function antipodeSealNumber(n: number): number {
  return ((n - 1 + 10) % 20) + 1;
}

// Occult (hidden power): seal pair sums to 21.
export function occultSealNumber(n: number): number {
  return 21 - n;
}

// Analog (support): pairs sum to 19 for 1..18, and Storm (19) <-> Sun (20) sum to 39.
export function analogSealNumber(n: number): number {
  return n <= 18 ? 19 - n : 39 - n;
}

/**
 * Dreamspell Guide Seal: MUST always share the same color family as the Destiny Seal
 * (offsets are multiples of 4 around the 20-seal wheel):
 * - Tones 1, 6, 11 (group 1): +0 (same seal)
 * - Tones 2, 7, 12 (group 2): +12
 * - Tones 3, 8, 13 (group 3): +4
 * - Tones 4, 9     (group 4): +16 (-4)
 * - Tones 5, 10    (group 0): +8
 */
export function guideSealNumber(sealNumber: number, toneNumber: number): number {
  const group = toneNumber % 5;
  let offset = 0;
  if (group === 2) offset = 12;
  else if (group === 3) offset = 4;
  else if (group === 4) offset = 16;
  else if (group === 0) offset = 8;
  return ((sealNumber - 1 + offset) % 20) + 1;
}

export function calculateOracle(destinyKin: TzolkinKin): TzolkinOracle {
  const sealNum = destinyKin.seal.number;
  const toneNum = destinyKin.tone.number;

  return {
    guide: getSealByNumber(guideSealNumber(sealNum, toneNum)),
    antipode: getSealByNumber(antipodeSealNumber(sealNum)),
    analog: getSealByNumber(analogSealNumber(sealNum)),
    occult: getSealByNumber(occultSealNumber(sealNum)),
  };
}
