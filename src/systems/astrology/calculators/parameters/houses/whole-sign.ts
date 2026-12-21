import { normalizeAngle } from '../../core/math';

/**
 * Whole Sign (Hellenistic / Traditional) house system:
 * House 1 starts at 0° of the Ascendant's zodiac sign, each subsequent house spans one full sign.
 */
export function wholeSignCusps(ascendant: number): number[] {
  const signStart = Math.floor(normalizeAngle(ascendant) / 30) * 30;
  return Array.from({ length: 12 }, (_, i) => normalizeAngle(signStart + i * 30));
}
