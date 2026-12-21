import { GATE_WHEEL } from '../data/gates';
import {
  COGNITION_DATA,
  DIGESTION_DATA,
  ENVIRONMENT_DATA,
  GODHEADS_DATA,
  HDExtendedVariables,
  HDVariableValue,
  MIND_TONE_DATA,
  MOTIVATION_DATA,
  PERSPECTIVE_DATA,
} from '../data/variables';
import {
  HDGateActivation,
  HDVariableArrow,
  HumanDesignCalculationResult,
  HumanDesignType,
} from '../types';

const side = (tone: number) => (tone <= 3 ? 0 : 1);

const toArrow = (a: HDGateActivation): HDVariableArrow => ({
  color: a.color,
  tone: a.tone,
  direction: a.tone <= 3 ? 'left' : 'right',
});

export function godheadOfGate(gate: number): {
  name: string;
  quarter: string;
  title: string;
  gates: number[];
} {
  const idx = GATE_WHEEL.indexOf(gate);
  const group = Math.floor(((idx - 56 + 64) % 64) / 4);
  const start = (56 + group * 4) % 64;
  const gates = [0, 1, 2, 3].map((i) => GATE_WHEEL[(start + i) % 64]);
  return { ...GODHEADS_DATA[group], gates };
}

export function idealSleepForType(type?: HumanDesignType): HDVariableValue {
  switch (type) {
    case 'Generator':
    case 'Manifesting Generator':
      return {
        label: 'Habiskan Energi Sebelum Tidur',
        detail: 'Defined Sacral · Gunakan energi harian hingga lelah alami agar tidur nyenyak',
      };
    case 'Projector':
      return {
        label: 'Berbaring Sebelum Lelah',
        detail: 'Undefined Sacral · Masuk tempat tidur 30-60 menit lebih awal di aura sendiri',
      };
    case 'Manifestor':
      return {
        label: 'Istirahat di Aura Sendiri Sebelum Lelah',
        detail: 'Undefined Sacral · Lepaskan sisa dorongan motorik dan aura orang lain sebelum tidur',
      };
    case 'Reflector':
      return {
        label: 'Ruang Tenang & Aura Mandiri',
        detail: 'Open Aura · Beri waktu sendiri untuk membersihkan jejak energi harian sebelum tidur',
      };
    default:
      return {
        label: 'Selaras dengan Ritme Energi',
        detail: 'Sesuaikan waktu berbaring dengan kondisi Sacral Center Anda',
      };
  }
}

export function buildExtendedVariables(
  personality: HDGateActivation[],
  design: HDGateActivation[],
  type?: HumanDesignType
): HDExtendedVariables {
  const pick = (list: HDGateActivation[], id: string) => list.find((a) => a.planetId === id)!;
  const dSun = pick(design, 'sun');
  const dNode = pick(design, 'north-node');
  const pSun = pick(personality, 'sun');
  const pNode = pick(personality, 'north-node');

  const dig = DIGESTION_DATA[dSun.color - 1];
  const cog = COGNITION_DATA[dSun.tone - 1];
  const env = ENVIRONMENT_DATA[dNode.color - 1];
  const mot = MOTIVATION_DATA[pSun.color - 1];
  const mind = MIND_TONE_DATA[pSun.tone - 1];
  const per = PERSPECTIVE_DATA[pNode.color - 1];
  const god = godheadOfGate(pSun.gate);

  return {
    environment: {
      label: `${env.flavor[side(dNode.tone)]} ${env.label}`,
      detail: `Color ${dNode.color} · ${side(dNode.tone) ? 'Observer (Right)' : 'Observed (Left)'}`,
    },
    motivation: {
      label: mot.label,
      detail: `${side(pSun.tone) ? 'Receptive' : 'Strategic'} · Transference: ${mot.transference}`,
    },
    perspective: {
      label: per.label,
      detail: `${side(pNode.tone) ? 'Peripheral' : 'Focused'} · Distraction: ${per.distraction}`,
    },
    digestion: {
      label: dig.flavor[side(dSun.tone)],
      detail: `Color ${dSun.color} · ${side(dSun.tone) ? 'Passive Brain' : 'Active Brain'}`,
    },
    cognition: { label: cog.label, detail: `Tone ${dSun.tone}` },
    mindAction: { label: mind.label, detail: `Tone ${pSun.tone}` },
    programmingArchetype: {
      label: `${god.name} (${god.quarter})`,
      detail: `${god.title} · Gates ${god.gates.join(', ')}`,
    },
    idealSleep: idealSleepForType(type),
  };
}

/**
 * Menghitung 4 panah Variables (PHS) & 8 Extended Variables untuk tab Cognition.
 */
export function calculateCognitionVariables(
  personalityGates: HDGateActivation[],
  designGates: HDGateActivation[],
  type: HumanDesignType
): {
  variables: HumanDesignCalculationResult['variables'];
  extendedVariables: HDExtendedVariables;
} {
  const pSun = personalityGates[0];
  const dSun = designGates[0];
  const nodeP = personalityGates.find((a) => a.planetId === 'north-node')!;
  const nodeD = designGates.find((a) => a.planetId === 'north-node')!;

  return {
    variables: {
      determination: toArrow(dSun),
      environment: toArrow(nodeD),
      motivation: toArrow(pSun),
      perspective: toArrow(nodeP),
    },
    extendedVariables: buildExtendedVariables(personalityGates, designGates, type),
  };
}
