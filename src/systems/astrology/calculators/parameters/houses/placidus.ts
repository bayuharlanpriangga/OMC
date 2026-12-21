import { eclipticLonToDeclinationDeg, raToEclipticLon } from '../../core/angles';
import { normalizeAngle, shortestSignedAngleDiff, tanD, toDeg } from '../../core/math';
import { porphyryCusps } from './porphyry';

/**
 * Standard Placidus house system (true iterative semi-arc trisection).
 * Falls back gracefully to Porphyry if a cusp becomes circumpolar (|lat| > ~66.5°).
 */
export function placidusCuspsTropical(
  ramc: number,
  ascendant: number,
  midheaven: number,
  latitude: number,
  obliquity: number
): number[] {
  const solveCusp = (baseOffsetDeg: number, fraction: number): number | null => {
    const baseRa = normalizeAngle(ramc + baseOffsetDeg);
    let ra = baseRa;
    for (let i = 0; i < 40; i++) {
      const lon = raToEclipticLon(ra, obliquity);
      const dec = eclipticLonToDeclinationDeg(lon, obliquity);
      const x = tanD(latitude) * tanD(dec);
      if (Math.abs(x) >= 0.99999) return null; // Circumpolar failure
      const ad = toDeg(Math.asin(x));
      const nextRa = normalizeAngle(baseRa + fraction * ad);
      if (Math.abs(shortestSignedAngleDiff(nextRa, ra)) < 1e-6) {
        return raToEclipticLon(nextRa, obliquity);
      }
      ra = nextRa;
    }
    return raToEclipticLon(ra, obliquity);
  };

  const h11 = solveCusp(30, 1 / 3);
  const h12 = solveCusp(60, 2 / 3);
  const h2 = solveCusp(120, 2 / 3);
  const h3 = solveCusp(150, 1 / 3);

  if (h11 === null || h12 === null || h2 === null || h3 === null) {
    return porphyryCusps(ascendant, midheaven);
  }

  const ic = normalizeAngle(midheaven + 180);
  const desc = normalizeAngle(ascendant + 180);

  return [
    ascendant,
    h2,
    h3,
    ic,
    normalizeAngle(h11 + 180),
    normalizeAngle(h12 + 180),
    desc,
    normalizeAngle(h2 + 180),
    normalizeAngle(h3 + 180),
    midheaven,
    h11,
    h12,
  ];
}
