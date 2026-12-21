import { NumerologyNameSection, NumerologyNumber } from '../types';
import {
  NumerologyTradition,
  PYTHAGOREAN_TRADITION,
} from './parameters';
import {
  getNumberDetails,
  reduceNumber,
  toFigure,
} from './reduction';

export interface NameNumerologyResult {
  name: NumerologyNameSection | null;
  destinyNumber: NumerologyNumber | null;
  soulUrgeNumber: NumerologyNumber | null;
  personalityNumber: NumerologyNumber | null;
  destinySteps: string[];
}

export function calculateNameNumerology(
  parts: string[],
  tradition: NumerologyTradition = PYTHAGOREAN_TRADITION
): NameNumerologyResult {
  if (parts.length === 0) {
    return {
      name: null,
      destinyNumber: null,
      soulUrgeNumber: null,
      personalityNumber: null,
      destinySteps: ['Nama tidak mengandung huruf A-Z, angka nama tidak dapat dihitung.'],
    };
  }

  const all = () => true;
  const vowelsOnly = (v: boolean) => v;
  const consonantsOnly = (v: boolean) => !v;

  const expression = tradition.sumName(parts, all);
  const heartsDesire = tradition.sumName(parts, vowelsOnly);
  const personality = tradition.sumName(parts, consonantsOnly);

  // Minor = nama depan + belakang saja (nama tengah dilewati). Untuk nama <= 2 kata sama dengan versi penuh.
  const minorParts = parts.length >= 3 ? [parts[0], parts[parts.length - 1]] : parts;
  const minorExpression = tradition.sumName(minorParts, all);
  const minorHeartsDesire = tradition.sumName(minorParts, vowelsOnly);

  // Balance = jumlah inisial seluruh nama; Cornerstone = huruf pertama nama depan.
  const balance = toFigure(parts.reduce((acc, p) => acc + tradition.letterValue(p[0]), 0));
  const cornerstone = parts[0][0];

  // Karmic Lessons = angka dalam rentang tradisi (1-9 Pythagorean, 1-8 Chaldean) yang tidak muncul di nama.
  const present = new Set<number>();
  for (const part of parts) {
    for (const ch of part) {
      present.add(tradition.letterValue(ch));
    }
  }
  const karmicLessons = tradition.letterRange.filter((n) => !present.has(n));
  const subconsciousSelf = tradition.letterRange.length - karmicLessons.length;

  const name: NumerologyNameSection = {
    nameParts: parts,
    expression,
    minorExpression,
    heartsDesire,
    minorHeartsDesire,
    personality,
    heartPersonalityBridge: Math.abs(heartsDesire.base - personality.base),
    balance,
    cornerstone,
    subconsciousSelf,
    karmicLessons,
    nameKarmicDebts: [
      { source: 'Expression', fig: expression },
      { source: "Heart's Desire", fig: heartsDesire },
      { source: 'Personality', fig: personality },
    ]
      .filter((x) => x.fig.karmicDebt !== null && x.fig.karmicDebt !== undefined)
      .map((x) => ({ source: x.source, display: x.fig.display })),
  };

  const destinyNumber = getNumberDetails(expression.compound ?? expression.value);
  const soulUrgeNumber =
    heartsDesire.value > 0 ? getNumberDetails(heartsDesire.compound ?? heartsDesire.value) : null;
  const personalityNumber =
    personality.value > 0 ? getNumberDetails(personality.compound ?? personality.value) : null;

  const destinySteps: string[] = [`Name (${tradition.label}): ${parts.join(' ')}`];
  for (const part of parts) {
    const raw = part.split('').reduce((acc, ch) => acc + tradition.letterValue(ch), 0);
    destinySteps.push(
      `${part}: ${part.split('').map((ch) => `${ch}${tradition.letterValue(ch)}`).join('+')} = ${raw}${
        tradition.id === 'pythagorean' ? ` -> ${reduceNumber(raw, true).value}` : ''
      }`
    );
  }
  destinySteps.push(
    tradition.id === 'chaldean'
      ? `Total compound (${tradition.label}) = ${expression.compound ?? expression.value} -> ${expression.value}`
      : `Sum of reduced names = ${expression.compound ?? expression.value} -> ${expression.value}`
  );

  return {
    name,
    destinyNumber,
    soulUrgeNumber,
    personalityNumber,
    destinySteps,
  };
}
