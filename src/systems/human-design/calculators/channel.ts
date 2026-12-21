import { CENTER_NAMES } from '../data/constants';
import { CHANNELS, GATE_CENTER, MOTOR_CENTERS } from '../data/gates';
import {
  HDCenter,
  HDCenterId,
  HDGateActivation,
  HumanDesignCalculationResult,
} from '../types';

export interface HDChannelAnalysis {
  activeChannels: HumanDesignCalculationResult['activeChannels'];
  centers: Record<HDCenterId, HDCenter>;
  definedCenters: Set<HDCenterId>;
  definition: HumanDesignCalculationResult['definition'];
  motorToThroat: boolean;
  reachableFrom: (from: HDCenterId) => Set<HDCenterId>;
}

/**
 * Menghitung seluruh Channel aktif, status 9 Center (Defined/Undefined),
 * graf koneksi antar center, dan arsitektur Definition (Single/Split/Triple/Quadruple/None).
 */
export function calculateChannelsAndCenters(
  personalityGates: HDGateActivation[],
  designGates: HDGateActivation[]
): HDChannelAnalysis {
  // Hanya 13 titik resmi Human Design yang menentukan channel & center (Chiron/Lilith dikecualikan)
  const active = new Set<number>();
  [...personalityGates, ...designGates]
    .filter((a) => !a.isExtra)
    .forEach((a) => active.add(a.gate));

  const activeChannels = CHANNELS.filter(
    (c) => active.has(c.gates[0]) && active.has(c.gates[1])
  ).map((c) => ({
    id: c.id,
    name: c.name,
    gates: c.gates,
    centers: [GATE_CENTER[c.gates[0]], GATE_CENTER[c.gates[1]]] as [HDCenterId, HDCenterId],
  }));

  const definedCenters = new Set<HDCenterId>();
  activeChannels.forEach((c) => c.centers.forEach((cid) => definedCenters.add(cid)));

  // Graf koneksi antar center terdefinisi
  const adj = new Map<HDCenterId, Set<HDCenterId>>();
  activeChannels.forEach(({ centers: [a, b] }) => {
    if (!adj.has(a)) adj.set(a, new Set());
    if (!adj.has(b)) adj.set(b, new Set());
    adj.get(a)!.add(b);
    adj.get(b)!.add(a);
  });

  const reachableFrom = (from: HDCenterId): Set<HDCenterId> => {
    const seen = new Set<HDCenterId>([from]);
    const stack = [from];
    while (stack.length) {
      const cur = stack.pop()!;
      adj.get(cur)?.forEach((n) => {
        if (!seen.has(n)) {
          seen.add(n);
          stack.push(n);
        }
      });
    }
    return seen;
  };

  const visited = new Set<HDCenterId>();
  let components = 0;
  definedCenters.forEach((c) => {
    if (!visited.has(c)) {
      components++;
      reachableFrom(c).forEach((x) => visited.add(x));
    }
  });

  const definition: HumanDesignCalculationResult['definition'] =
    components === 0
      ? 'No Definition'
      : components === 1
        ? 'Single Definition'
        : components === 2
          ? 'Split Definition'
          : components === 3
            ? 'Triple Split'
            : 'Quadruple Split';

  const motorToThroat = MOTOR_CENTERS.some(
    (m) => definedCenters.has(m) && reachableFrom(m).has('throat')
  );

  const centers = {} as Record<HDCenterId, HDCenter>;
  (Object.keys(CENTER_NAMES) as HDCenterId[]).forEach((cid) => {
    centers[cid] = {
      id: cid,
      name: CENTER_NAMES[cid],
      isDefined: definedCenters.has(cid),
      definedGates: activeChannels
        .filter((c) => c.centers.includes(cid))
        .flatMap((c) => c.gates.filter((g) => GATE_CENTER[g] === cid)),
    };
  });

  return {
    activeChannels,
    centers,
    definedCenters,
    definition,
    motorToThroat,
    reachableFrom,
  };
}
