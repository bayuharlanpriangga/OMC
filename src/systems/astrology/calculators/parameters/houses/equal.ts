import { normalizeAngle } from '../../core/math';

/**
 * Equal House system:
 * Each house spans exactly 30° starting from the exact degree of the Ascendant.
 */
export function equalHouseCusps(ascendant: number): number[] {
  return Array.from({ length: 12 }, (_, i) => normalizeAngle(ascendant + i * 30));
}
