import { NumerologyFigure } from '../../types';
import { CHALDEAN_TRADITION, chaldeanLetterValue, chaldeanSumName } from './chaldean';
import {
  PYTHAGOREAN_TRADITION,
  pythagoreanLetterValue,
  pythagoreanSumName,
} from './pythagorean';

export type NumerologyTraditionId = 'pythagorean' | 'chaldean';

export interface NumerologyTradition {
  id: NumerologyTraditionId;
  label: 'Pythagorean' | 'Chaldean';
  letterRange: readonly number[];
  letterMap: Record<string, number>;
  letterValue: (ch: string) => number;
  sumName: (parts: string[], pick: (isVowel: boolean) => boolean) => NumerologyFigure;
}

export {
  PYTHAGOREAN_TRADITION,
  CHALDEAN_TRADITION,
  pythagoreanLetterValue,
  pythagoreanSumName,
  chaldeanLetterValue,
  chaldeanSumName,
};

export function normalizeNumerologyTradition(method?: string): NumerologyTraditionId {
  return method === 'chaldean' ? 'chaldean' : 'pythagorean';
}

export function resolveNumerologyTradition(method?: string): NumerologyTradition {
  return normalizeNumerologyTradition(method) === 'chaldean'
    ? CHALDEAN_TRADITION
    : PYTHAGOREAN_TRADITION;
}
