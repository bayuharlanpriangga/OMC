import { NumerologyFigure, NumerologyPlanesOfExpression } from '../types';

export const PYTHAGOREAN_MAP: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

/**
 * Tabel huruf Chaldean (Cheiro / Babilonia Kuno 1–8).
 * Angka 9 bersifat sakral dan tidak pernah ditetapkan pada huruf.
 */
export const CHALDEAN_MAP: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

export const PLANE_LETTERS: Record<keyof NumerologyPlanesOfExpression, Set<string>> = {
  physical: new Set(['D', 'E', 'M', 'W']),
  mental: new Set(['A', 'G', 'H', 'J', 'L', 'N', 'P']),
  emotional: new Set(['B', 'I', 'O', 'R', 'S', 'T', 'X', 'Z']),
  intuitive: new Set(['C', 'F', 'K', 'Q', 'U', 'V', 'Y']),
};

export const ZERO_FIGURE: NumerologyFigure = {
  value: 0,
  base: 0,
  compound: null,
  isMasterNumber: false,
  display: '0',
  karmicDebt: null,
};

export const KARMIC_DEBT_NUMBERS = [13, 14, 16, 19];

export const NUMBER_METADATA: Record<number, { name: string; tagline: string; keywords: string[] }> = {
  1: { name: 'The Sovereign Pioneer', tagline: 'Originality, Leadership & Independence', keywords: ['Initiative', 'Courage', 'Willpower', 'Autonomy'] },
  2: { name: 'The Harmonious Diplomat', tagline: 'Cooperation, Intuition & Partnership', keywords: ['Receptivity', 'Balance', 'Empathy', 'Peacemaker'] },
  3: { name: 'The Radiant Creator', tagline: 'Self-Expression, Joy & Verbal Radiance', keywords: ['Optimism', 'Imagination', 'Artistry', 'Charisma'] },
  4: { name: 'The Master Architect', tagline: 'Structure, Diligence & Foundation', keywords: ['Stability', 'Discipline', 'Order', 'Realism'] },
  5: { name: 'The Dynamic Catalyst', tagline: 'Freedom, Adaptability & Adventure', keywords: ['Versatility', 'Expansion', 'Curiosity', 'Movement'] },
  6: { name: 'The Sacred Caregiver', tagline: 'Responsibility, Healing & Compassion', keywords: ['Nurturance', 'Harmonization', 'Community', 'Integrity'] },
  7: { name: 'The Solitary Mystic', tagline: 'Wisdom, Contemplation & Analysis', keywords: ['Truth-Seeker', 'Depth', 'Intuition', 'Intellect'] },
  8: { name: 'The Sovereign Manifestor', tagline: 'Executive Power, Abundance & Mastery', keywords: ['Authority', 'Material Mastery', 'Vision', 'Efficiency'] },
  9: { name: 'The Universal Humanitarian', tagline: 'Compassion, Completion & Transcendence', keywords: ['Altruism', 'Wisdom', 'Surrender', 'Universality'] },
  11: { name: 'The Master Illuminator', tagline: 'High Spiritual Intuition & Revelation', keywords: ['Transcendence', 'Inspiration', 'Psychic Channel', 'Visionary'] },
  22: { name: 'The Master Builder', tagline: 'Transforming Cosmic Blueprints into Tangible Reality', keywords: ['Architect of Future', 'Enduring Legacy', 'Large Scale', 'Manifestation'] },
  33: { name: 'The Master Teacher', tagline: 'Cosmic Compassion & Spiritual Upliftment', keywords: ['Universal Devotion', 'Selfless Love', 'Divine Guidance', 'Awakener'] },
};
