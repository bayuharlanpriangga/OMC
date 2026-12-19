import { NumerologyFigure, NumerologyNumber, NumerologyPeriod } from '../types';
import {
  KARMIC_DEBT_NUMBERS,
  NUMBER_METADATA,
  PYTHAGOREAN_MAP,
  ZERO_FIGURE,
} from '../data/constants';

const isVowelLetter = (ch: string) => 'AEIOU'.includes(ch);

export const letterValue = (ch: string): number => PYTHAGOREAN_MAP[ch] || 0;

export function digitSum(num: number): number {
  let n = Math.abs(Math.trunc(num));
  let sum = 0;
  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }
  return sum;
}

/** Menelusuri seluruh rantai reduksi untuk mendeteksi Karmic Debt (13/14/16/19), termasuk tahap perantara (mis. 49 -> 13 -> 4). */
export function extractKarmicDebt(raw: number): number | null {
  let cur = Math.abs(Math.trunc(raw));
  while (cur > 9) {
    if (KARMIC_DEBT_NUMBERS.includes(cur)) return cur;
    cur = digitSum(cur);
  }
  return null;
}

export function reduceNumber(
  num: number,
  preserveMaster = true
): { value: number; isMaster: boolean } {
  if (preserveMaster && (num === 11 || num === 22 || num === 33)) {
    return { value: num, isMaster: true };
  }
  if (num <= 9) {
    return { value: num, isMaster: false };
  }
  return reduceNumber(digitSum(num), preserveMaster);
}

export function toFigure(raw: number): NumerologyFigure {
  if (raw <= 0) return ZERO_FIGURE;
  const value = reduceNumber(raw, true).value;
  const base = reduceNumber(raw, false).value;
  const isMasterNumber = value !== base;
  const compound = raw > 9 ? raw : null;
  const karmicDebt = extractKarmicDebt(raw);

  let display: string;
  if (compound === null) {
    display = String(value);
  } else if (isMasterNumber) {
    display = compound === value ? `${compound}/${base}` : `${compound}/${value}/${base}`;
  } else if (karmicDebt !== null && compound !== karmicDebt) {
    display = `${compound}/${karmicDebt}/${value}`;
  } else {
    display = `${compound}/${value}`;
  }

  return { value, base, compound, isMasterNumber, display, karmicDebt };
}

export function getNumberDetails(raw: number): NumerologyNumber {
  const fig = toFigure(raw);
  const meta = NUMBER_METADATA[fig.value] || {
    name: `Vibration ${fig.value}`,
    tagline: 'Harmonic frequency',
    keywords: ['Resonance'],
  };
  return { ...fig, name: meta.name, tagline: meta.tagline, keywords: meta.keywords };
}

/** Nama → bagian-bagian (depan, tengah, belakang) berisi huruf A–Z saja; aksen dinormalisasi (é → E). */
export function splitNameParts(raw: string): string[] {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .split(/\s+/)
    .map((p) => p.replace(/[^A-Z]/g, ''))
    .filter(Boolean);
}

/** Y dihitung vokal hanya jika tidak bersebelahan dengan vokal lain (Bayu → konsonan, Lynn/Mary → vokal). */
export function isVowelAt(part: string, i: number): boolean {
  const ch = part[i];
  if (isVowelLetter(ch)) return true;
  if (ch !== 'Y') return false;
  const prev = part[i - 1];
  const next = part[i + 1];
  return !(prev && isVowelLetter(prev)) && !(next && isVowelLetter(next));
}

/**
 * Metode per-nama Pythagorean (Decoz/Goodwin):
 * - Untuk nama 1 kata (mononim), jumlah mentah huruf langsung dipertahankan agar angka majemuk & Karmic Debt (mis. BAYU = 13/4) tidak hilang.
 * - Untuk nama >= 2 kata, tiap bagian direduksi dulu (master number dipertahankan), lalu hasilnya dijumlahkan.
 */
export function sumByParts(
  parts: string[],
  pick: (isVowel: boolean) => boolean
): NumerologyFigure {
  const partSums: number[] = [];
  for (const part of parts) {
    let s = 0;
    for (let i = 0; i < part.length; i++) {
      if (pick(isVowelAt(part, i))) s += letterValue(part[i]);
    }
    if (s > 0) partSums.push(s);
  }
  if (partSums.length === 0) return ZERO_FIGURE;
  if (partSums.length === 1) return toFigure(partSums[0]);

  const compound = partSums.reduce((acc, s) => acc + reduceNumber(s, true).value, 0);
  return toFigure(compound);
}

export function buildPeriods(
  values: number[],
  boundaries: Array<[number, number | null]>
): NumerologyPeriod[] {
  return values.map((value, i) => ({
    value,
    startAge: boundaries[i][0],
    endAge: boundaries[i][1],
  }));
}
