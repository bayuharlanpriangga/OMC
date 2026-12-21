import { GalacticTone, SolarSeal } from '../types';

export const SEALS: readonly SolarSeal[] = [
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

export const TONES: readonly GalacticTone[] = [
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

export const SEAL_BY_NUMBER: Record<number, SolarSeal> = Object.fromEntries(
  SEALS.map((s) => [s.number, s])
);

export const CASTLES: readonly string[] = [
  'Red Castle of Turning',
  'White Castle of Crossing',
  'Blue Castle of Burning',
  'Yellow Castle of Giving',
  'Green Central Castle of Enchantment',
];
