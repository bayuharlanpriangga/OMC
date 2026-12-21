import { normalizeAngle } from '../../core/math';
import { lahiriAyanamsa, toSiderealLongitude } from './sidereal';
import { toTropicalLongitude, tropicalAyanamsa } from './tropical';

export type ZodiacSystemId = 'tropical' | 'sidereal';

export { tropicalAyanamsa, toTropicalLongitude, lahiriAyanamsa, toSiderealLongitude };

export function normalizeZodiacSystem(zodiac?: string): ZodiacSystemId {
  return zodiac === 'sidereal' ? 'sidereal' : 'tropical';
}

export function getZodiacAyanamsa(zodiac: ZodiacSystemId, jd: number): number {
  return zodiac === 'sidereal' ? lahiriAyanamsa(jd) : tropicalAyanamsa(jd);
}

export function convertLongitudeToZodiac(
  tropicalDeg: number,
  zodiac: ZodiacSystemId,
  jd: number
): number {
  return zodiac === 'sidereal'
    ? toSiderealLongitude(tropicalDeg, jd)
    : toTropicalLongitude(tropicalDeg);
}

export function shiftLongitudeByAyanamsa(tropicalDeg: number, ayanamsa: number): number {
  return normalizeAngle(tropicalDeg - ayanamsa);
}
