import { GATE_WHEEL } from './gates';
import { HDGateActivation, HumanDesignType } from '../types';

/**
 * Variabel lanjutan Human Design, diturunkan dari color/tone posisi planet:
 *
 *  - Pencernaan (Determination) : COLOR Design Sun  -> arah/flavor dari TONE
 *  - Kognisi Tubuh (Cognition)  : TONE  Design Sun  (indera tubuh)
 *  - Lingkungan (Environment)   : COLOR Design North Node
 *  - Motivasi (Motivation)      : COLOR Personality Sun
 *  - Tindakan Pikiran (Mind)    : TONE  Personality Sun
 *  - Perspektif (Perspective)   : COLOR Personality North Node
 *  - Arketipe Pemrogram         : Godhead & Quarter dari gate Personality Sun
 *  - Pola Tidur Ideal           : Mekanika istirahat berdasarkan Tipe / Sacral
 *
 * Tone 1-3 = panah kiri (aktif/strategis), tone 4-6 = panah kanan (reseptif).
 */

export interface HDVariableValue {
  /** Label utama (nama standar Human Design + padanan populer jika ada). */
  label: string;
  /** Penjelasan singkat: flavor kiri/kanan, transference/distraction, atau tone. */
  detail: string;
}

export interface HDExtendedVariables {
  environment: HDVariableValue;
  motivation: HDVariableValue;
  perspective: HDVariableValue;
  digestion: HDVariableValue;
  cognition: HDVariableValue;
  mindAction: HDVariableValue;
  programmingArchetype: HDVariableValue;
  idealSleep: HDVariableValue;
}

type Pair = [string, string]; // [kiri, kanan]

// ---- Pencernaan (Determination) - pakai nama spesifik per tipe agar tidak bentrok dengan Cognition ----
const DIGESTION: Array<{ flavor: Pair }> = [
  { flavor: ['Hunter (Consecutive)', 'Gatherer (Alternating)'] },
  { flavor: ['Open Taste', 'Closed Taste'] },
  { flavor: ['Hot Thirst', 'Cold Thirst'] },
  { flavor: ['Calm Touch', 'Nervous Touch'] },
  { flavor: ['High Sound', 'Low Sound'] },
  { flavor: ['Direct Light', 'Indirect Light'] },
];

// ---- Kognisi tubuh = tone body ----
const COGNITION: Array<{ label: string; en: string }> = [
  { label: 'Smell', en: 'Smell' },
  { label: 'Taste', en: 'Taste' },
  { label: 'Outer Vision (Observation)', en: 'Outer Vision' },
  { label: 'Inner Vision (Visualization)', en: 'Inner Vision' },
  { label: 'Feeling', en: 'Feeling' },
  { label: 'Touch', en: 'Touch' },
];

const ENVIRONMENT: Array<{ label: string; en: string; flavor: Pair }> = [
  { label: 'Caves', en: 'Caves', flavor: ['Selective', 'Blending'] },
  { label: 'Markets', en: 'Markets', flavor: ['Internal', 'External'] },
  { label: 'Kitchens', en: 'Kitchens', flavor: ['Wet', 'Dry'] },
  { label: 'Mountains', en: 'Mountains', flavor: ['Active', 'Passive'] },
  { label: 'Valleys', en: 'Valleys', flavor: ['Narrow', 'Wide'] },
  { label: 'Shores', en: 'Shores', flavor: ['Natural', 'Artificial'] },
];

const MOTIVATION: Array<{ label: string; en: string; transference: string }> = [
  { label: 'Fear', en: 'Fear', transference: 'Need' },
  { label: 'Hope', en: 'Hope', transference: 'Guilt' },
  { label: 'Desire', en: 'Desire', transference: 'Innocence' },
  { label: 'Need', en: 'Need', transference: 'Fear' },
  { label: 'Guilt', en: 'Guilt', transference: 'Hope' },
  { label: 'Innocence', en: 'Innocence', transference: 'Desire' },
];

const PERSPECTIVE: Array<{ label: string; en: string; distraction: string }> = [
  { label: 'Survival', en: 'Survival', distraction: 'Wanting' },
  { label: 'Possibility', en: 'Possibility', distraction: 'Probability' },
  { label: 'Power', en: 'Power', distraction: 'Personal' },
  { label: 'Wanting', en: 'Wanting', distraction: 'Survival' },
  { label: 'Probability', en: 'Probability', distraction: 'Possibility' },
  { label: 'Personal', en: 'Personal', distraction: 'Power' },
];

// Tone sisi Personality (Rave Psychology)
const MIND_TONE: Array<{ label: string; en: string }> = [
  { label: 'Security', en: 'Security' },
  { label: 'Uncertainty', en: 'Uncertainty' },
  { label: 'Action', en: 'Action' },
  { label: 'Meditation', en: 'Meditation' },
  { label: 'Judgment', en: 'Judgment' },
  { label: 'Acceptance', en: 'Acceptance' },
];

// 16 Godhead: tiap 4 gate berurutan di roda, mulai indeks 56 (Gate 13), terbagi ke 4 Quarter.
const GODHEADS: Array<{ name: string; quarter: string; title: string }> = [
  { name: 'Kali', quarter: 'Initiation', title: 'The Destroyer of False Devotion' },
  { name: 'Mitra', quarter: 'Initiation', title: 'The Evolution of Consciousness' },
  { name: 'Michael', quarter: 'Initiation', title: 'The Angelical Mind' },
  { name: 'Janus', quarter: 'Initiation', title: 'The Fertility of Mind' },
  { name: 'Maia', quarter: 'Civilization', title: 'The Mother Goddess' },
  { name: 'Lakshmi', quarter: 'Civilization', title: 'Goddess of Beauty and Good Fortune' },
  { name: 'Parvati', quarter: 'Civilization', title: 'Goddess of Domestic Bliss' },
  { name: "Ma'at", quarter: 'Civilization', title: 'Goddess of Truth, Justice and Cosmic Harmony' },
  { name: 'Thoth', quarter: 'Duality', title: 'God of Wisdom, Writing and Time' },
  { name: 'Harmonia', quarter: 'Duality', title: 'Goddess of the Family Bond' },
  { name: 'Christ Consciousness Field', quarter: 'Duality', title: 'Love Thy Neighbor' },
  { name: 'Minerva', quarter: 'Duality', title: 'Virgin Goddess of Warfare, Arts and Crafts' },
  { name: 'Hades', quarter: 'Mutation', title: 'God of the Underworld' },
  { name: 'Prometheus', quarter: 'Mutation', title: 'Thief of Fire and Benefactor of Humanity' },
  { name: 'Vishnu', quarter: 'Mutation', title: 'God of Monotheism' },
  { name: 'The Keepers of the Wheel', quarter: 'Mutation', title: 'Guardians of the Wheel' },
];

export function godheadOfGate(gate: number): { name: string; quarter: string; title: string; gates: number[] } {
  const idx = GATE_WHEEL.indexOf(gate);
  const group = Math.floor(((idx - 56 + 64) % 64) / 4);
  const start = (56 + group * 4) % 64;
  const gates = [0, 1, 2, 3].map((i) => GATE_WHEEL[(start + i) % 64]);
  return { ...GODHEADS[group], gates };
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

const side = (tone: number) => (tone <= 3 ? 0 : 1);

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

  const dig = DIGESTION[dSun.color - 1];
  const cog = COGNITION[dSun.tone - 1];
  const env = ENVIRONMENT[dNode.color - 1];
  const mot = MOTIVATION[pSun.color - 1];
  const mind = MIND_TONE[pSun.tone - 1];
  const per = PERSPECTIVE[pNode.color - 1];
  const god = godheadOfGate(pSun.gate);

  return {
    environment: {
      label: `${env.flavor[side(dNode.tone)]} ${env.label}`,
      detail: `Color ${dNode.color} · ${side(dNode.tone) ? 'Observer (Right)' : 'Observed (Left)'}`,
    },
    motivation: { label: mot.label, detail: `${side(pSun.tone) ? 'Receptive' : 'Strategic'} · Transference: ${mot.transference}` },
    perspective: { label: per.label, detail: `${side(pNode.tone) ? 'Peripheral' : 'Focused'} · Distraction: ${per.distraction}` },
    digestion: {
      label: dig.flavor[side(dSun.tone)],
      detail: `Color ${dSun.color} · ${side(dSun.tone) ? 'Passive Brain' : 'Active Brain'}`,
    },
    cognition: { label: cog.label, detail: `Tone ${dSun.tone}` },
    mindAction: { label: mind.label, detail: `Tone ${pSun.tone}` },
    programmingArchetype: { label: `${god.name} (${god.quarter})`, detail: `${god.title} · Gates ${god.gates.join(', ')}` },
    idealSleep: idealSleepForType(type),
  };
}

