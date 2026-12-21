import { cosD, normalizeAngle, sinD, tanD, toDeg } from './math';

export function computeMcAndAscTropical(
  ramc: number,
  latitude: number,
  obliquity: number
): { mc: number; asc: number; polarFlipped: boolean } {
  const mc = normalizeAngle(toDeg(Math.atan2(sinD(ramc), cosD(ramc) * cosD(obliquity))));
  let asc = normalizeAngle(
    toDeg(Math.atan2(cosD(ramc), -(sinD(ramc) * cosD(obliquity) + tanD(latitude) * sinD(obliquity))))
  );

  // Inside the polar circles (|lat| > 90° - obliquity), the standard horizon formula can
  // flip by 180° when MC falls below the horizon. Follow Swiss Ephemeris polar convention
  // to keep Ascendant strictly in the eastern semicircle ahead of MC (0° < Asc - MC < 180°).
  let polarFlipped = false;
  if (Math.abs(latitude) > 90 - obliquity && normalizeAngle(asc - mc) >= 180) {
    asc = normalizeAngle(asc + 180);
    polarFlipped = true;
  }

  return { mc, asc, polarFlipped };
}

export function raToEclipticLon(raDeg: number, obliquity: number): number {
  return normalizeAngle(toDeg(Math.atan2(sinD(raDeg), cosD(raDeg) * cosD(obliquity))));
}

export function eclipticLonToDeclinationDeg(lonDeg: number, obliquity: number): number {
  return toDeg(Math.asin(Math.max(-1, Math.min(1, sinD(obliquity) * sinD(lonDeg)))));
}
