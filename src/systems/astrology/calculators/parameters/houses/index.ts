import { HouseCusp } from '../../../types';
import { normalizeAngle } from '../../core/math';
import { shiftLongitudeByAyanamsa } from '../zodiac';
import { equalHouseCusps } from './equal';
import { kochCuspsTropical } from './koch';
import { placidusCuspsTropical } from './placidus';
import { porphyryCusps } from './porphyry';
import { wholeSignCusps } from './whole-sign';

export type HouseSystemId = 'placidus' | 'whole-sign' | 'koch' | 'equal';

export {
  placidusCuspsTropical,
  kochCuspsTropical,
  wholeSignCusps,
  equalHouseCusps,
  porphyryCusps,
};

/**
 * Computes 12 house cusps for the selected house system.
 * Quadrant systems (Placidus, Koch) are computed strictly in Tropical frame first,
 * then shifted by ayanamsa if Sidereal.
 */
export function computeHouseCusps(
  ramc: number,
  ascTropical: number,
  mcTropical: number,
  latitude: number,
  obliquity: number,
  houseSystem: string,
  ayanamsa: number
): number[] {
  const shift = (deg: number) => shiftLongitudeByAyanamsa(deg, ayanamsa);
  const ascTarget = shift(ascTropical);

  let tropicalCusps: number[];
  switch (houseSystem) {
    case 'whole-sign':
      return wholeSignCusps(ascTarget);
    case 'equal':
      return equalHouseCusps(ascTarget);
    case 'koch':
      tropicalCusps = kochCuspsTropical(ramc, ascTropical, mcTropical, latitude, obliquity);
      return tropicalCusps.map(shift);
    case 'placidus':
    default:
      tropicalCusps = placidusCuspsTropical(ramc, ascTropical, mcTropical, latitude, obliquity);
      return tropicalCusps.map(shift);
  }
}

export function getHouseForDegree(degree: number, houses: HouseCusp[]): number {
  const norm = normalizeAngle(degree);
  for (let i = 0; i < 12; i++) {
    const current = houses[i].absoluteDegree;
    const next = houses[(i + 1) % 12].absoluteDegree;
    if (next > current) {
      if (norm >= current && norm < next) return i + 1;
    } else {
      if (norm >= current || norm < next) return i + 1;
    }
  }
  return 1;
}
