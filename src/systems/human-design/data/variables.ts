/**
 * Tabel data statis untuk Variabel Lanjutan Human Design (PHS & Rave Psychology):
 * Digestion (Determination), Cognition, Environment, Motivation, Perspective, Mind Tone, dan 16 Godheads.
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

export const DIGESTION_DATA: readonly { flavor: Pair }[] = [
  { flavor: ['Hunter (Consecutive)', 'Gatherer (Alternating)'] },
  { flavor: ['Open Taste', 'Closed Taste'] },
  { flavor: ['Hot Thirst', 'Cold Thirst'] },
  { flavor: ['Calm Touch', 'Nervous Touch'] },
  { flavor: ['High Sound', 'Low Sound'] },
  { flavor: ['Direct Light', 'Indirect Light'] },
];

export const COGNITION_DATA: readonly { label: string; en: string }[] = [
  { label: 'Smell', en: 'Smell' },
  { label: 'Taste', en: 'Taste' },
  { label: 'Outer Vision (Observation)', en: 'Outer Vision' },
  { label: 'Inner Vision (Visualization)', en: 'Inner Vision' },
  { label: 'Feeling', en: 'Feeling' },
  { label: 'Touch', en: 'Touch' },
];

export const ENVIRONMENT_DATA: readonly { label: string; en: string; flavor: Pair }[] = [
  { label: 'Caves', en: 'Caves', flavor: ['Selective', 'Blending'] },
  { label: 'Markets', en: 'Markets', flavor: ['Internal', 'External'] },
  { label: 'Kitchens', en: 'Kitchens', flavor: ['Wet', 'Dry'] },
  { label: 'Mountains', en: 'Mountains', flavor: ['Active', 'Passive'] },
  { label: 'Valleys', en: 'Valleys', flavor: ['Narrow', 'Wide'] },
  { label: 'Shores', en: 'Shores', flavor: ['Natural', 'Artificial'] },
];

export const MOTIVATION_DATA: readonly { label: string; en: string; transference: string }[] = [
  { label: 'Fear', en: 'Fear', transference: 'Need' },
  { label: 'Hope', en: 'Hope', transference: 'Guilt' },
  { label: 'Desire', en: 'Desire', transference: 'Innocence' },
  { label: 'Need', en: 'Need', transference: 'Fear' },
  { label: 'Guilt', en: 'Guilt', transference: 'Hope' },
  { label: 'Innocence', en: 'Innocence', transference: 'Desire' },
];

export const PERSPECTIVE_DATA: readonly { label: string; en: string; distraction: string }[] = [
  { label: 'Survival', en: 'Survival', distraction: 'Wanting' },
  { label: 'Possibility', en: 'Possibility', distraction: 'Probability' },
  { label: 'Power', en: 'Power', distraction: 'Personal' },
  { label: 'Wanting', en: 'Wanting', distraction: 'Survival' },
  { label: 'Probability', en: 'Probability', distraction: 'Possibility' },
  { label: 'Personal', en: 'Personal', distraction: 'Power' },
];

export const MIND_TONE_DATA: readonly { label: string; en: string }[] = [
  { label: 'Security', en: 'Security' },
  { label: 'Uncertainty', en: 'Uncertainty' },
  { label: 'Action', en: 'Action' },
  { label: 'Meditation', en: 'Meditation' },
  { label: 'Judgment', en: 'Judgment' },
  { label: 'Acceptance', en: 'Acceptance' },
];

/** 16 Godhead: tiap 4 gate berurutan di roda, mulai indeks 56 (Gate 13), terbagi ke 4 Quarter. */
export const GODHEADS_DATA: readonly { name: string; quarter: string; title: string }[] = [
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
