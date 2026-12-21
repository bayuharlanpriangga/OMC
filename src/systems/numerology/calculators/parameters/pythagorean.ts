import { PYTHAGOREAN_MAP, ZERO_FIGURE } from '../../data/constants';
import { NumerologyFigure } from '../../types';
import { isVowelAt, reduceNumber, toFigure } from '../reduction';
import type { NumerologyTradition } from './index';

export function pythagoreanLetterValue(ch: string): number {
  return PYTHAGOREAN_MAP[ch] || 0;
}

/**
 * Metode per-nama Pythagorean (Decoz/Goodwin):
 * - Untuk nama 1 kata (mononim), jumlah mentah huruf langsung dipertahankan agar angka majemuk & Karmic Debt tidak hilang.
 * - Untuk nama >= 2 kata, tiap bagian direduksi dulu (master number dipertahankan), lalu hasilnya dijumlahkan.
 */
export function pythagoreanSumName(
  parts: string[],
  pick: (isVowel: boolean) => boolean
): NumerologyFigure {
  const partSums: number[] = [];
  for (const part of parts) {
    let s = 0;
    for (let i = 0; i < part.length; i++) {
      if (pick(isVowelAt(part, i))) s += pythagoreanLetterValue(part[i]);
    }
    if (s > 0) partSums.push(s);
  }
  if (partSums.length === 0) return ZERO_FIGURE;
  if (partSums.length === 1) return toFigure(partSums[0]);

  const compound = partSums.reduce((acc, s) => acc + reduceNumber(s, true).value, 0);
  return toFigure(compound);
}

export const PYTHAGOREAN_TRADITION: NumerologyTradition = {
  id: 'pythagorean',
  label: 'Pythagorean',
  letterRange: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  letterMap: PYTHAGOREAN_MAP,
  letterValue: pythagoreanLetterValue,
  sumName: pythagoreanSumName,
};
