import { normalizeAngle } from '../../core/math';

/**
 * Tropical zodiac (Western / seasonal) — aligned directly with the Vernal Equinox of date (ayanamsa = 0).
 */
export function tropicalAyanamsa(_jd: number): number {
  return 0;
}

export function toTropicalLongitude(tropicalDeg: number): number {
  return normalizeAngle(tropicalDeg);
}
