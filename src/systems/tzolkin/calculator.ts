import { BirthProfile } from '../../types/birth-data';
import { GalacticTone, SolarSeal, TzolkinCalculationResult, TzolkinKin } from './types';

const SEALS: SolarSeal[] = [
  { number: 20, name: 'Sun', mayaName: 'Ahau', color: 'Yellow', action: 'Enlightening', power: 'Universal Fire', essence: 'Life', symbol: '☀️' },
  { number: 1, name: 'Dragon', mayaName: 'Imix', color: 'Red', action: 'Nurturing', power: 'Birth', essence: 'Being', symbol: '🐉' },
  { number: 2, name: 'Wind', mayaName: 'Ik', color: 'White', action: 'Communicating', power: 'Spirit', essence: 'Breath', symbol: '💨' },
  { number: 3, name: 'Night', mayaName: 'Akbal', color: 'Blue', action: 'Dreaming', power: 'Abundance', essence: 'Intuition', symbol: '🌌' },
  { number: 4, name: 'Seed', mayaName: 'Kan', color: 'Yellow', action: 'Targeting', power: 'Awareness', essence: 'Flowering', symbol: '🌱' },
  { number: 5, name: 'Serpent', mayaName: 'Chicchan', color: 'Red', action: 'Surviving', power: 'Life Force', essence: 'Instinct', symbol: '🐍' },
  { number: 6, name: 'Worldbridger', mayaName: 'Cimi', color: 'White', action: 'Equalizing', power: 'Death & Rebirth', essence: 'Opportunity', symbol: '🌉' },
  { number: 7, name: 'Hand', mayaName: 'Manik', color: 'Blue', action: 'Knowing', power: 'Accomplishment', essence: 'Healing', symbol: '✋' },
  { number: 8, name: 'Star', mayaName: 'Lamat', color: 'Yellow', action: 'Beautifying', power: 'Elegance', essence: 'Art', symbol: '⭐' },
  { number: 9, name: 'Moon', mayaName: 'Muluc', color: 'Red', action: 'Purifying', power: 'Universal Water', essence: 'Flow', symbol: '🌊' },
  { number: 10, name: 'Dog', mayaName: 'Oc', color: 'White', action: 'Loving', power: 'Heart', essence: 'Loyalty', symbol: '🐕' },
  { number: 11, name: 'Monkey', mayaName: 'Chuen', color: 'Blue', action: 'Playing', power: 'Magic', essence: 'Illusion', symbol: '🐒' },
  { number: 12, name: 'Human', mayaName: 'Eb', color: 'Yellow', action: 'Influencing', power: 'Free Will', essence: 'Wisdom', symbol: '👤' },
  { number: 13, name: 'Skywalker', mayaName: 'Ben', color: 'Red', action: 'Exploring', power: 'Space', essence: 'Wakefulness', symbol: '🚀' },
  { number: 14, name: 'Wizard', mayaName: 'Ix', color: 'White', action: 'Enchanting', power: 'Timelessness', essence: 'Receptivity', symbol: '🔮' },
  { number: 15, name: 'Eagle', mayaName: 'Men', color: 'Blue', action: 'Creating', power: 'Vision', essence: 'Mind', symbol: '🦅' },
  { number: 16, name: 'Warrior', mayaName: 'Cib', color: 'Yellow', action: 'Questioning', power: 'Intelligence', essence: 'Fearlessness', symbol: '🛡️' },
  { number: 17, name: 'Earth', mayaName: 'Caban', color: 'Red', action: 'Evolving', power: 'Navigation', essence: 'Synchronicity', symbol: '🌍' },
  { number: 18, name: 'Mirror', mayaName: 'Etznab', color: 'White', action: 'Reflecting', power: 'Endlessness', essence: 'Order', symbol: '🪞' },
  { number: 19, name: 'Storm', mayaName: 'Cauac', color: 'Blue', action: 'Catalyzing', power: 'Self-Generation', essence: 'Energy', symbol: '⚡' },
];

const TONES: GalacticTone[] = [
  { number: 1, name: 'Magnetic', creativePower: 'Unify', action: 'Attracting Purpose', ray: '1st Ray of Unity' },
  { number: 2, name: 'Lunar', creativePower: 'Polarize', action: 'Stabilizing Challenge', ray: '2nd Ray of Duality' },
  { number: 3, name: 'Electric', creativePower: 'Activate', action: 'Bonding Service', ray: '3rd Ray of Movement' },
  { number: 4, name: 'Self-Existing', creativePower: 'Define', action: 'Measuring Form', ray: '4th Ray of Order' },
  { number: 5, name: 'Overtone', creativePower: 'Empower', action: 'Commanding Radiance', ray: '5th Ray of Radiance' },
  { number: 6, name: 'Rhythmic', creativePower: 'Organize', action: 'Balancing Equality', ray: '6th Ray of Organic Balance' },
  { number: 7, name: 'Resonant', creativePower: 'Channel', action: 'Inspiring Attunement', ray: '7th Ray of Mystical Center' },
  { number: 8, name: 'Galactic', creativePower: 'Harmonize', action: 'Modeling Integrity', ray: '8th Ray of Living Harmony' },
  { number: 9, name: 'Solar', creativePower: 'Pulse', action: 'Realizing Intention', ray: '9th Ray of Realization' },
  { number: 10, name: 'Planetary', creativePower: 'Perfect', action: 'Producing Manifestation', ray: '10th Ray of Manifestation' },
  { number: 11, name: 'Spectral', creativePower: 'Dissolve', action: 'Releasing Liberation', ray: '11th Ray of Liberation' },
  { number: 12, name: 'Crystal', creativePower: 'Dedicate', action: 'Universalizing Cooperation', ray: '12th Ray of Complex Synergy' },
  { number: 13, name: 'Cosmic', creativePower: 'Endure', action: 'Transcending Presence', ray: '13th Ray of Universal Cosmic Return' },
];

const SEAL_BY_NUMBER: Record<number, SolarSeal> = Object.fromEntries(
  SEALS.map((s) => [s.number, s])
);

function getSealByNumber(n: number): SolarSeal {
  const normalized = ((n - 1) % 20 + 20) % 20 + 1;
  return SEAL_BY_NUMBER[normalized];
}

// Antipode (challenge): opposite seal on the 20-seal wheel (+10).
function antipodeSealNumber(n: number): number {
  return ((n - 1 + 10) % 20) + 1;
}

// Occult (hidden power): seal pair sums to 21.
function occultSealNumber(n: number): number {
  return 21 - n;
}

// Analog (support): pairs sum to 19 for 1..18, and Storm (19) <-> Sun (20) sum to 39.
function analogSealNumber(n: number): number {
  return n <= 18 ? 19 - n : 39 - n;
}

/**
 * Dreamspell Guide Seal: MUST always share the same color family as the Destiny Seal
 * (offsets are multiples of 4 around the 20-seal wheel):
 * - Tones 1, 6, 11 (group 1): +0 (same seal)
 * - Tones 2, 7, 12 (group 2): +12
 * - Tones 3, 8, 13 (group 3): +4
 * - Tones 4, 9     (group 4): +16 (-4)
 * - Tones 5, 10    (group 0): +8
 */
function guideSealNumber(sealNumber: number, toneNumber: number): number {
  const group = toneNumber % 5;
  let offset = 0;
  if (group === 2) offset = 12;
  else if (group === 3) offset = 4;
  else if (group === 4) offset = 16;
  else if (group === 0) offset = 8;
  return ((sealNumber - 1 + offset) % 20) + 1;
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function utcDayNumber(year: number, month: number, day: number): number {
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

/**
 * Counts Dreamspell days elapsed from anchor (1987-07-26) to (year, month, day),
 * strictly skipping February 29 (0.0 Hunab Ku) in all leap years.
 * Births on February 29 map to the same Kin as February 28 per Dreamspell convention.
 */
function dreamspellElapsedDays(year: number, month: number, day: number): number {
  const anchorY = 1987;
  const anchorM = 7;
  const anchorD = 26;

  // Feb 29 (0.0 Hunab Ku) shares Feb 28's Kin without advancing the 260-day count.
  const effDay = month === 2 && day === 29 ? 28 : day;

  const anchorDayNum = utcDayNumber(anchorY, anchorM, anchorD);
  const targetDayNum = utcDayNumber(year, month, effDay);
  const rawDiff = targetDayNum - anchorDayNum;

  if (rawDiff === 0) return 0;

  let leapDays = 0;
  const minDay = Math.min(anchorDayNum, targetDayNum);
  const maxDay = Math.max(anchorDayNum, targetDayNum);
  const minYear = Math.min(anchorY, year);
  const maxYear = Math.max(anchorY, year);

  for (let y = minYear; y <= maxYear; y++) {
    if (!isLeapYear(y)) continue;
    const feb29 = utcDayNumber(y, 2, 29);
    if (feb29 > minDay && feb29 < maxDay) {
      leapDays += 1;
    }
  }

  return rawDiff > 0 ? rawDiff - leapDays : rawDiff + leapDays;
}

export function calculateTzolkin(
  profile: BirthProfile,
  _settings: Record<string, any> = {}
): TzolkinCalculationResult {
  const [year, month, day] = profile.birthDate.split('-').map(Number);

  // Classic Dreamspell correlation: July 26, 1987 = Kin 34 (White Galactic Wizard)
  const diffDays = dreamspellElapsedDays(year, month, day);
  const kinNumber = ((34 + diffDays - 1) % 260 + 260) % 260 + 1;

  const destinyKin = getKin(kinNumber);

  const antipodeSeal = getSealByNumber(antipodeSealNumber(destinyKin.seal.number));
  const analogSeal = getSealByNumber(analogSealNumber(destinyKin.seal.number));
  const occultSeal = getSealByNumber(occultSealNumber(destinyKin.seal.number));
  const guideSeal = getSealByNumber(guideSealNumber(destinyKin.seal.number, destinyKin.tone.number));

  // Wavespell
  const wavespellDay = ((destinyKin.tone.number - 1) % 13) + 1;
  const wavespellOriginKin = ((destinyKin.kinNumber - wavespellDay) % 260 + 260) % 260 + 1;
  const wavespellOrigin = getKin(wavespellOriginKin);

  // Castle (5 castles of 52 kins each)
  const castles = [
    'Red Castle of Turning',
    'White Castle of Crossing',
    'Blue Castle of Burning',
    'Yellow Castle of Giving',
    'Green Central Castle of Enchantment',
  ];
  const castle = castles[Math.floor((kinNumber - 1) / 52)];

  return {
    destinyKin,
    wavespellSeal: wavespellOrigin.seal,
    wavespellDay,
    oracle: {
      guide: guideSeal,
      antipode: antipodeSeal,
      analog: analogSeal,
      occult: occultSeal,
    },
    castle,
    colorDirection: `${destinyKin.seal.color} Harmonic Quadrant`,
  };
}

function getKin(kinNumber: number): TzolkinKin {
  const normKin = ((kinNumber - 1) % 260 + 260) % 260 + 1;
  const toneIndex = (normKin - 1) % 13;
  const sealIndex = normKin % 20;

  const tone = TONES[toneIndex];
  const seal = SEALS[sealIndex];

  return {
    kinNumber: normKin,
    seal,
    tone,
    affirmation: `I harmonize in order to ${seal.action.toLowerCase()}, modeling ${seal.essence.toLowerCase()}. I seal the output of ${seal.power.toLowerCase()} with the ${tone.name.toLowerCase()} tone of ${tone.creativePower.toLowerCase()}.`,
  };
}
