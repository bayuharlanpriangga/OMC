import * as Astronomy from 'astronomy-engine';
import { BirthProfile } from '../../../types/birth-data';
import { AstrologyCalculationResult } from '../types';
import { AstrologyCalculationSettings, calculateAstrologyAtUtc } from './core/engine';
import { dateToJulianDayTT, planetEclipticLongitude } from './core/ephemeris';
import { shortestSignedAngleDiff } from './core/math';
import { resolveProfileBirthUtc } from './core/time';
import {
  ZodiacSystemId,
  convertLongitudeToZodiac,
  normalizeZodiacSystem,
} from './parameters/zodiac';

/**
 * Finds the exact UTC instant of the Moon's return to its natal ecliptic longitude.
 * - 'current': most recent Lunar Return at or before `referenceDate` (active 27.3-day cycle)
 * - 'next': first Lunar Return strictly after `referenceDate`
 */
function findLunarReturnUtc(
  natalMoonTropicalLon: number,
  natalJdTT: number,
  referenceDate: Date,
  cycleMonth: 'current' | 'next',
  zodiac: ZodiacSystemId
): Date {
  const targetLon = convertLongitudeToZodiac(natalMoonTropicalLon, zodiac, natalJdTT);

  const getMoonLonInFrame = (d: Date): number => {
    const trop = planetEclipticLongitude(Astronomy.Body.Moon, d);
    return convertLongitudeToZodiac(trop, zodiac, dateToJulianDayTT(d));
  };

  // Moon travels ~11.8 to ~15.3 deg/day, so 6-hour steps (~3.3 deg) cannot miss a crossing.
  const stepMs = 6 * 3600 * 1000;
  const maxSteps = 130; // > 32 days (sidereal month is ~27.32 days)

  let tA: number;
  let tB: number;
  let found = false;

  if (cycleMonth === 'next') {
    tA = referenceDate.getTime();
    let dA = shortestSignedAngleDiff(getMoonLonInFrame(new Date(tA)), targetLon);
    for (let i = 1; i <= maxSteps; i++) {
      tB = tA + stepMs;
      const dB = shortestSignedAngleDiff(getMoonLonInFrame(new Date(tB)), targetLon);
      if (dA < 0 && dB >= 0 && Math.abs(dB - dA) < 90) {
        found = true;
        break;
      }
      tA = tB;
      dA = dB;
    }
  } else {
    tB = referenceDate.getTime();
    let dB = shortestSignedAngleDiff(getMoonLonInFrame(new Date(tB)), targetLon);
    if (Math.abs(dB) < 1e-6) {
      return referenceDate;
    }
    for (let i = 1; i <= maxSteps; i++) {
      tA = tB - stepMs;
      const dA = shortestSignedAngleDiff(getMoonLonInFrame(new Date(tA)), targetLon);
      if (dA <= 0 && dB >= 0 && Math.abs(dB - dA) < 90) {
        found = true;
        break;
      }
      tB = tA;
      dB = dA;
    }
  }

  if (!found) {
    return referenceDate;
  }

  // Bisection refinement within [tA, tB] to < 1e-6 degrees (~0.25 sec)
  let lo = tA!;
  let hi = tB!;
  for (let i = 0; i < 36; i++) {
    const mid = (lo + hi) / 2;
    const dMid = shortestSignedAngleDiff(getMoonLonInFrame(new Date(mid)), targetLon);
    if (Math.abs(dMid) < 1e-6 || hi - lo < 100) {
      return new Date(mid);
    }
    if (dMid < 0) lo = mid;
    else hi = mid;
  }
  return new Date((lo + hi) / 2);
}

/**
 * Lunar Return Calculator
 * Generates the 27.3-day lunar revolution chart for the exact instant the transiting Moon
 * returns to its exact natal zodiacal degree.
 */
export function calculateLunarReturnChart(
  profile: BirthProfile,
  settings: AstrologyCalculationSettings & { cycleMonth?: 'current' | 'next' | string } = {}
): AstrologyCalculationResult {
  const { utcDate: birthUtc } = resolveProfileBirthUtc(profile);
  const natalMoonLon = planetEclipticLongitude(Astronomy.Body.Moon, birthUtc);
  const zodiac = normalizeZodiacSystem(settings.zodiac);
  const cycle: 'current' | 'next' = settings.cycleMonth === 'next' ? 'next' : 'current';

  const returnUtc = findLunarReturnUtc(
    natalMoonLon,
    dateToJulianDayTT(birthUtc),
    new Date(),
    cycle,
    zodiac
  );

  const result = calculateAstrologyAtUtc(
    returnUtc,
    { latitude: profile.latitude, longitude: profile.longitude },
    true,
    settings,
    'lunar-return'
  );

  return {
    ...result,
    chartType: 'lunar-return',
    metadata: {
      ...result.metadata,
      lunarReturnCycle: cycle,
    },
  };
}
