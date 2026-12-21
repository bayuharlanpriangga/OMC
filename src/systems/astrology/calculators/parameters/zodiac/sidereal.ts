import { normalizeAngle } from '../../core/math';

/**
 * Sidereal zodiac (Chitrapaksha / Lahiri ayanamsa, Swiss Ephemeris SE_SIDM_LAHIRI standard)
 * computed from continuous Terrestrial Time Julian Day (JD_TT).
 * At J2000.0 (JD 2451545.0): 23° 51' 25.53" (23.85709233°).
 */
export function lahiriAyanamsa(jdTT: number): number {
  const T = (jdTT - 2451545.0) / 36525.0;
  const yearsSinceJ2000 = (jdTT - 2451545.0) / 365.24219878;
  return 23.85709233 + 0.013969713 * yearsSinceJ2000 + 0.0003086 * T * T;
}

export function toSiderealLongitude(tropicalDeg: number, jdTT: number): number {
  return normalizeAngle(tropicalDeg - lahiriAyanamsa(jdTT));
}
