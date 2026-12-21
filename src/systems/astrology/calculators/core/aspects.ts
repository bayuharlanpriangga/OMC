import {
  AspectType,
  AstrologicalElement,
  AstrologicalModality,
  ChartAspect,
  PlanetPosition,
} from '../../types';
import { MAJOR_PLANET_IDS } from '../../data/constants';
import { normalizeAngle } from './math';

const LUMINARY_IDS = new Set(['sun', 'moon']);
const POINT_IDS = new Set(['north-node', 'south-node', 'chiron', 'lilith', 'fortune']);
const ANGLE_IDS = new Set(['ascendant', 'midheaven']);

const BASE_ASPECT_DEFS: Array<{ type: AspectType; angle: number; orb: number }> = [
  { type: 'Conjunction', angle: 0, orb: 8 },
  { type: 'Sextile', angle: 60, orb: 5 },
  { type: 'Square', angle: 90, orb: 7 },
  { type: 'Trine', angle: 120, orb: 8 },
  { type: 'Opposition', angle: 180, orb: 8 },
];

/**
 * Astrological orb matrix (aligned with Astro.com / Astro-Seek conventions):
 * - Luminaries (Sun/Moon): full orb (up to 8°–9° on major aspects, 6° sextile)
 * - Major planets (Mercury–Pluto): standard orb (8°/7°/5°)
 * - Angles (Ascendant/Midheaven): tightened orb (6° major, 4° sextile)
 * - Sensitive points & asteroids (Chiron, Nodes, Lilith, Fortune): tighter orb (5°/4°/3°)
 */
function resolveMaxOrb(p1Id: string, p2Id: string, aspectType: AspectType, baseOrb: number): number {
  const isPoint1 = POINT_IDS.has(p1Id);
  const isPoint2 = POINT_IDS.has(p2Id);
  const isAngle1 = ANGLE_IDS.has(p1Id);
  const isAngle2 = ANGLE_IDS.has(p2Id);
  const hasLuminary = LUMINARY_IDS.has(p1Id) || LUMINARY_IDS.has(p2Id);

  if (isPoint1 && isPoint2) {
    return aspectType === 'Sextile' ? 3 : 4;
  }
  if (isPoint1 || isPoint2) {
    if (hasLuminary) return aspectType === 'Sextile' ? 4 : 6;
    return aspectType === 'Sextile' ? 3.5 : 5;
  }
  if (isAngle1 || isAngle2) {
    if (hasLuminary) return aspectType === 'Sextile' ? 5 : 7;
    return aspectType === 'Sextile' ? 4 : 6;
  }
  if (hasLuminary) {
    return aspectType === 'Sextile' ? 6 : Math.min(9, baseOrb + 1);
  }
  return baseOrb;
}

function isTrivialAxisPair(id1: string, id2: string): boolean {
  // North Node & South Node are always 180° opposite by definition
  if ((id1 === 'north-node' && id2 === 'south-node') || (id1 === 'south-node' && id2 === 'north-node')) {
    return true;
  }
  // Ascendant & Midheaven aspect is structural geometry, not a planetary aspect
  if (ANGLE_IDS.has(id1) && ANGLE_IDS.has(id2)) {
    return true;
  }
  return false;
}

export function calculateElementAndModalityBalance(planets: PlanetPosition[]): {
  elementBalance: Record<AstrologicalElement, number>;
  modalityBalance: Record<AstrologicalModality, number>;
} {
  const elementBalance: Record<AstrologicalElement, number> = { Fire: 0, Earth: 0, Air: 0, Water: 0 };
  const modalityBalance: Record<AstrologicalModality, number> = { Cardinal: 0, Fixed: 0, Mutable: 0 };

  const majorPlanets = planets.filter((p) => MAJOR_PLANET_IDS.has(p.id));
  const source = majorPlanets.length > 0 ? majorPlanets : planets;

  source.forEach((p) => {
    elementBalance[p.element] = (elementBalance[p.element] || 0) + 1;
    modalityBalance[p.modality] = (modalityBalance[p.modality] || 0) + 1;
  });

  return { elementBalance, modalityBalance };
}

/**
 * Computes Ptolemaic major aspects across planets (and optionally chart angles AC/MC).
 * Uses a micro time step (dt = 1e-4 day ≈ 8.6s) to determine applying vs separating
 * without overshooting near-exact aspects.
 */
export function calculateAspects(
  planets: PlanetPosition[],
  angles: PlanetPosition[] = []
): ChartAspect[] {
  const aspects: ChartAspect[] = [];
  const bodies = [...planets, ...angles];
  const microDtDays = 1e-4; // ~8.64 seconds — prevents overshooting even for the Moon near exactness

  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) {
      const p1 = bodies[i];
      const p2 = bodies[j];
      if (isTrivialAxisPair(p1.id, p2.id)) continue;

      const diff = Math.abs(p1.absoluteDegree - p2.absoluteDegree);
      const angle = diff > 180 ? 360 - diff : diff;

      for (const def of BASE_ASPECT_DEFS) {
        const maxOrb = resolveMaxOrb(p1.id, p2.id, def.type, def.orb);
        const delta = Math.abs(angle - def.angle);
        if (delta <= maxOrb) {
          const nextDeg1 = normalizeAngle(p1.absoluteDegree + (p1.speed ?? 0) * microDtDays);
          const nextDeg2 = normalizeAngle(p2.absoluteDegree + (p2.speed ?? 0) * microDtDays);
          const nextDiff = Math.abs(nextDeg1 - nextDeg2);
          const nextAngle = nextDiff > 180 ? 360 - nextDiff : nextDiff;
          const nextDelta = Math.abs(nextAngle - def.angle);

          aspects.push({
            planet1: p1.name,
            planet2: p2.name,
            aspectType: def.type,
            angle: Math.round(angle * 100) / 100,
            orb: Math.round(delta * 100) / 100,
            isApplying: delta < 1e-6 ? true : nextDelta < delta,
          });
        }
      }
    }
  }

  // Sort tightest orb first for readability
  aspects.sort((a, b) => a.orb - b.orb);
  return aspects;
}
