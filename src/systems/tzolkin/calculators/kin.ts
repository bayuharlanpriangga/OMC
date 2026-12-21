import { SEALS, SEAL_BY_NUMBER, TONES } from '../data/constants';
import { SolarSeal, TzolkinKin } from '../types';

export function getSealByNumber(n: number): SolarSeal {
  const normalized = (((n - 1) % 20) + 20) % 20 + 1;
  return SEAL_BY_NUMBER[normalized];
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
export function dreamspellElapsedDays(year: number, month: number, day: number): number {
  const anchorY = 1987;
  const anchorM = 7;
  const anchorD = 26;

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

export function getKin(kinNumber: number): TzolkinKin {
  const normKin = (((kinNumber - 1) % 260) + 260) % 260 + 1;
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

/** Classic Dreamspell correlation: July 26, 1987 = Kin 34 (White Galactic Wizard). */
export function calculateDestinyKin(birthDate: string): TzolkinKin {
  const [year, month, day] = birthDate.split('-').map(Number);
  const diffDays = dreamspellElapsedDays(year, month, day);
  const kinNumber = (((34 + diffDays - 1) % 260) + 260) % 260 + 1;
  return getKin(kinNumber);
}
