import { CHALDEAN_MAP, ZERO_FIGURE } from '../../data/constants';
import { NumerologyFigure } from '../../types';
import { isVowelAt, toFigure } from '../reduction';
import type { NumerologyTradition } from './index';

export function chaldeanLetterValue(ch: string): number {
  return CHALDEAN_MAP[ch] || 0;
}

/**
 * Metode Chaldean (Cheiro / Babilonia Kuno 1–8):
 * - Angka majemuk (compound number) berasal dari penjumlahan langsung seluruh huruf nama
 *   tanpa mereduksi per kata terlebih dahulu.
 */
export function chaldeanSumName(
  parts: string[],
  pick: (isVowel: boolean) => boolean
): NumerologyFigure {
  let total = 0;
  for (const part of parts) {
    for (let i = 0; i < part.length; i++) {
      if (pick(isVowelAt(part, i))) total += chaldeanLetterValue(part[i]);
    }
  }
  return total > 0 ? toFigure(total) : ZERO_FIGURE;
}

export const CHALDEAN_TRADITION: NumerologyTradition = {
  id: 'chaldean',
  label: 'Chaldean',
  letterRange: [1, 2, 3, 4, 5, 6, 7, 8],
  letterMap: CHALDEAN_MAP,
  letterValue: chaldeanLetterValue,
  sumName: chaldeanSumName,
};
