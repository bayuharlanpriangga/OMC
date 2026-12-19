import { NumerologyBirthSection, NumerologyNumber } from '../types';
import { buildPeriods, getNumberDetails, reduceNumber, toFigure } from './reduction';

export interface BirthNumerologyResult {
  birth: NumerologyBirthSection;
  lifePathNumber: NumerologyNumber;
  birthdayNumber: NumerologyNumber;
  personalYearNumber: number;
  currentYear: number;
  currentAge: number;
  lifePathSteps: string[];
}

export function calculateBirthNumerology(birthDate: string, now: Date = new Date()): BirthNumerologyResult {
  const [yStr, mStr, dStr] = birthDate.split('-');
  const y = parseInt(yStr, 10);
  const m = parseInt(mStr, 10);
  const d = parseInt(dStr, 10);

  // Life Path: reduksi bulan, hari, tahun masing-masing dulu (master number dipertahankan), lalu dijumlahkan.
  const redMonth = reduceNumber(m, true);
  const redDay = reduceNumber(d, true);
  const redYear = reduceNumber(y, true);
  const mBase = reduceNumber(m, false).value;
  const dBase = reduceNumber(d, false).value;
  const yBase = reduceNumber(y, false).value;

  const lifePathRaw = redMonth.value + redDay.value + redYear.value;
  const lifePathFigure = toFigure(lifePathRaw);
  const birthDayFigure = toFigure(d);
  const lifePathNumber = getNumberDetails(lifePathRaw);
  const birthdayNumber = getNumberDetails(d);

  // Pinnacle (standar Goodwin/Decoz): bulan, hari, tahun direduksi ke angka tunggal dulu; hasil mempertahankan Master Number.
  const p1 = reduceNumber(mBase + dBase, true).value;
  const p2 = reduceNumber(dBase + yBase, true).value;
  const p3 = reduceNumber(reduceNumber(p1, false).value + reduceNumber(p2, false).value, true).value;
  const p4 = reduceNumber(mBase + yBase, true).value;

  // Pinnacle pertama berakhir di usia 36 − Life Path (angka tunggal), tiap pinnacle berikutnya tepat 9 tahun.
  const end1 = 36 - lifePathFigure.base;
  const pinnacleBoundaries: Array<[number, number | null]> = [
    [0, end1],
    [end1 + 1, end1 + 9],
    [end1 + 10, end1 + 18],
    [end1 + 19, null],
  ];
  const pinnacles = buildPeriods([p1, p2, p3, p4], pinnacleBoundaries);

  // 4 Challenge Numbers (0–8, tidak pernah Master Number), berbagi rentang usia yang sama dengan 4 Pinnacles.
  const c1 = Math.abs(mBase - dBase);
  const c2 = Math.abs(dBase - yBase);
  const c3 = Math.abs(c1 - c2);
  const c4 = Math.abs(mBase - yBase);
  const challenges = buildPeriods([c1, c2, c3, c4], pinnacleBoundaries);

  // 3 Period Cycles (standar Goodwin/Decoz):
  // Cycle 1 berakhir di transisi Personal Year 9 terdekat usia 28 (LP 1-2: 27 - LP; LP 3-9: 36 - LP).
  // Cycle 2 selalu berlangsung tepat 27 tahun (3 x 9 tahun), Cycle 3 hingga akhir hayat (sejajar dengan Pinnacle 4).
  const cycle1End = lifePathFigure.base <= 2 ? 27 - lifePathFigure.base : 36 - lifePathFigure.base;
  const cycle2Start = cycle1End + 1;
  const cycle2End = cycle2Start + 26;
  const cycles = buildPeriods(
    [redMonth.value, redDay.value, redYear.value],
    [
      [0, cycle1End],
      [cycle2Start, cycle2End],
      [cycle2End + 1, null],
    ]
  );

  // Karmic Debt kelahiran: cek langsung & tahap reduksi perantara dari Life Path dan Birth Day.
  const karmicDebts = Array.from(
    new Set(
      [lifePathFigure.karmicDebt, birthDayFigure.karmicDebt].filter(
        (n): n is number => n !== null && n !== undefined
      )
    )
  );

  // Personal Year & usia saat ini
  const currentYear = now.getFullYear();
  const personalYearRaw = mBase + dBase + reduceNumber(currentYear, false).value;
  const personalYearNumber = reduceNumber(personalYearRaw, false).value;

  let currentAge = currentYear - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) {
    currentAge -= 1;
  }

  return {
    birth: {
      lifePath: lifePathFigure,
      birthDay: birthDayFigure,
      pinnacles,
      challenges,
      cycles,
      karmicDebts,
    },
    lifePathNumber,
    birthdayNumber,
    personalYearNumber,
    currentYear,
    currentAge,
    lifePathSteps: [
      `Month (${m}) → ${redMonth.value}`,
      `Day (${d}) → ${redDay.value}`,
      `Year (${y}) → ${redYear.value}`,
      `Sum: ${redMonth.value} + ${redDay.value} + ${redYear.value} = ${lifePathRaw} → ${lifePathNumber.value}`,
    ],
  };
}
