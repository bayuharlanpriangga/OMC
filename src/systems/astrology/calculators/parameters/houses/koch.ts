import { eclipticLonToDeclinationDeg } from '../../core/angles';
import { cosD, normalizeAngle, sinD, tanD, toDeg } from '../../core/math';
import { porphyryCusps } from './porphyry';

/**
 * Standard Koch (Birthplace) house system:
 * Trisects the Midheaven's diurnal semi-arc (`90° + AD_MC`) into thirds along the horizon.
 */
export function kochCuspsTropical(
  ramc: number,
  ascendant: number,
  midheaven: number,
  latitude: number,
  obliquity: number
): number[] {
  const decMC = eclipticLonToDeclinationDeg(midheaven, obliquity);
  const x = tanD(latitude) * tanD(decMC);
  if (Math.abs(x) >= 0.99999) {
    return porphyryCusps(ascendant, midheaven);
  }
  const adMC = toDeg(Math.asin(x));
  const dsa = 90 + adMC;
  const k = dsa / 3;

  const horizonLon = (lst: number) =>
    normalizeAngle(
      toDeg(Math.atan2(cosD(lst), -(sinD(lst) * cosD(obliquity) + tanD(latitude) * sinD(obliquity))))
    );

  const h11 = horizonLon(ramc - 2 * k);
  const h12 = horizonLon(ramc - k);
  const h2 = horizonLon(ramc + k);
  const h3 = horizonLon(ramc + 2 * k);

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
