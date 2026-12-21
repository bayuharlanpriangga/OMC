import * as Astronomy from 'astronomy-engine';
import {
  chironEclipticLongitude,
  meanLilithLongitude,
  planetEclipticLongitude,
  trueLunarNode,
} from '../../astrology/calculators/core/ephemeris';
import { normalizeAngle } from '../../astrology/calculators/core/math';
import { CENTER_NAMES, GATE_NAMES, HD_BODIES } from '../data/constants';
import { GATE_CENTER, longitudeToGate } from '../data/gates';
import {
  HDActiveGateSummary,
  HDCenterId,
  HDGateActivation,
} from '../types';

/**
 * Menghitung bujur ekliptika tropis (True of Date) untuk 15 titik Human Design.
 * Memakai engine ephemeris Astrology secara langsung (True Node, Mean Lilith, JPL DE441 Chiron).
 */
export function longitudeOf(id: string, date: Date): number {
  const sun = () => planetEclipticLongitude(Astronomy.Body.Sun, date);
  switch (id) {
    case 'earth':
      return normalizeAngle(sun() + 180);
    case 'north-node':
      return trueLunarNode(date);
    case 'south-node':
      return normalizeAngle(trueLunarNode(date) + 180);
    case 'chiron':
      return chironEclipticLongitude(date);
    case 'lilith':
      return meanLilithLongitude(date);
    default: {
      const b = HD_BODIES.find((x) => x.id === id)!;
      return planetEclipticLongitude(b.body as Astronomy.Body, date);
    }
  }
}

/** Cari waktu UTC ketika Matahari berada tepat 88° di belakang bujur Matahari lahir. */
export function findDesignDate(birthUtc: Date): Date {
  const target = normalizeAngle(planetEclipticLongitude(Astronomy.Body.Sun, birthUtc) - 88);
  let t = birthUtc.getTime() - 89.3 * 86400000;
  for (let i = 0; i < 12; i++) {
    const lon = planetEclipticLongitude(Astronomy.Body.Sun, new Date(t));
    let diff = lon - target;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    if (Math.abs(diff) < 1e-7) break;
    t -= (diff / 0.9856) * 86400000;
  }
  return new Date(t);
}

/** Hitung aktivasi Gate.Line.Color.Tone.Base seluruh benda langit pada satu waktu (Personality / Design). */
export function calculateGateActivationsAt(date: Date, isConscious: boolean): HDGateActivation[] {
  return HD_BODIES.map(({ id, name, extra }) => {
    const longitude = longitudeOf(id, date);
    const g = longitudeToGate(longitude);
    return {
      gate: g.gate,
      line: g.line,
      planet: name,
      planetId: id,
      isConscious,
      color: g.color,
      tone: g.tone,
      base: g.base,
      longitude,
      isExtra: extra === 'chiron' || extra === 'lilith' ? true : undefined,
    };
  });
}

/**
 * Menyusun daftar seluruh Gate yang aktif/terbuka di BodyGraph (13 titik resmi Human Design)
 * beserta sumber Personality/Design, Center, dan status Channel vs Hanging Gate.
 */
export function summarizeActiveGates(
  personalityGates: HDGateActivation[],
  designGates: HDGateActivation[],
  activeChannels: Array<{ id: string; gates: [number, number] }>
): HDActiveGateSummary[] {
  const byGate = new Map<number, HDGateActivation[]>();

  for (const act of [...personalityGates, ...designGates]) {
    if (act.isExtra) continue;
    const list = byGate.get(act.gate) || [];
    list.push(act);
    byGate.set(act.gate, list);
  }

  return Array.from(byGate.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([gate, list]) => {
      const hasPersonality = list.some((a) => a.isConscious);
      const hasDesign = list.some((a) => !a.isConscious);
      const activationSide: HDActiveGateSummary['activationSide'] =
        hasPersonality && hasDesign ? 'both' : hasPersonality ? 'personality' : 'design';

      const center: HDCenterId = GATE_CENTER[gate];
      const channelIds = activeChannels
        .filter((ch) => ch.gates[0] === gate || ch.gates[1] === gate)
        .map((ch) => ch.id);

      return {
        gate,
        name: GATE_NAMES[gate] || `Gate ${gate}`,
        center,
        centerName: CENTER_NAMES[center],
        activationSide,
        activations: list.map((a) => ({
          planet: a.planet,
          planetId: a.planetId,
          line: a.line,
          isConscious: a.isConscious,
        })),
        channelIds,
        isHanging: channelIds.length === 0,
      };
    });
}
