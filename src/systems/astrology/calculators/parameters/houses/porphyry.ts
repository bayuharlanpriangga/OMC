import { normalizeAngle } from '../../core/math';

/**
 * Porphyry house system (quadrant trisection).
 * Also used as a graceful fallback when Placidus/Koch fail at circumpolar latitudes.
 * Guards against polar-flip inversions so the 12 cusps always span exactly 360°.
 */
export function porphyryCusps(ascendant: number, midheaven: number): number[] {
  const safeAsc =
    normalizeAngle(ascendant - midheaven) >= 180
      ? normalizeAngle(ascendant + 180)
      : normalizeAngle(ascendant);
  const safeMc = normalizeAngle(midheaven);
  const ic = normalizeAngle(safeMc + 180);
  const desc = normalizeAngle(safeAsc + 180);

  const q1 = normalizeAngle(ic - safeAsc); // Asc -> IC
  const q2 = normalizeAngle(desc - ic); // IC -> Desc
  const q3 = normalizeAngle(safeMc - desc); // Desc -> MC
  const q4 = normalizeAngle(safeAsc - safeMc); // MC -> Asc

  return [
    safeAsc,
    normalizeAngle(safeAsc + q1 / 3),
    normalizeAngle(safeAsc + (2 * q1) / 3),
    ic,
    normalizeAngle(ic + q2 / 3),
    normalizeAngle(ic + (2 * q2) / 3),
    desc,
    normalizeAngle(desc + q3 / 3),
    normalizeAngle(desc + (2 * q3) / 3),
    safeMc,
    normalizeAngle(safeMc + q4 / 3),
    normalizeAngle(safeMc + (2 * q4) / 3),
  ];
}
