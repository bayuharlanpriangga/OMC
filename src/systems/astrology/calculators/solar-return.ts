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
 * Finds the exact UTC instant in `targetYear` when the transiting Sun returns
 * to its exact natal ecliptic longitude (Tropical or Sidereal precession-corrected).
 */
function findSolarReturnUtc(
  natalSunTropicalLon: number,
  natalJdTT: number,
  birthMonth: number,
  birthDay: number,
  targetYear: number,
  zodiac: ZodiacSystemId
): Date {
  const natalTargetLon = convertLongitudeToZodiac(natalSunTropicalLon, zodiac, natalJdTT);

  const getSunLonInFrame = (d: Date): number => {
    const trop = planetEclipticLongitude(Astronomy.Body.Sun, d);
    return convertLongitudeToZodiac(trop, zodiac, dateToJulianDayTT(d));
  };

  // Initial estimate around birth anniversary in targetYear
  let t = Date.UTC(targetYear, birthMonth - 1, birthDay, 12, 0, 0);
  const meanDegPerDay = 0.985647;

  for (let i = 0; i < 18; i++) {
    const curLon = getSunLonInFrame(new Date(t));
    const diff = shortestSignedAngleDiff(natalTargetLon, curLon);
    if (Math.abs(diff) < 1e-7) break;
    t += (diff / meanDegPerDay) * 86400000;
  }

  return new Date(t);
}

/**
 * Solar Return Calculator
 * Generates the annual revolution chart for the exact instant the transiting Sun
 * returns to its exact natal ecliptic longitude in the target year.
 */
export function calculateSolarReturnChart(
  profile: BirthProfile,
  settings: AstrologyCalculationSettings & {
    returnYear?: number;
    relocationCity?: string;
    relocationLatitude?: number;
    relocationLongitude?: number;
  } = {}
): AstrologyCalculationResult {
  const targetYear = Number(settings.returnYear) || new Date().getFullYear();
  const [, bMonth, bDay] = profile.birthDate.split('-').map(Number);

  const { utcDate: birthUtc } = resolveProfileBirthUtc(profile);
  const natalSunLon = planetEclipticLongitude(Astronomy.Body.Sun, birthUtc);
  const zodiac = normalizeZodiacSystem(settings.zodiac);

  const returnUtc = findSolarReturnUtc(
    natalSunLon,
    dateToJulianDayTT(birthUtc),
    bMonth,
    bDay,
    targetYear,
    zodiac
  );

  const latitude =
    settings.relocationCity === 'current' && settings.relocationLatitude !== undefined
      ? settings.relocationLatitude
      : profile.latitude;
  const longitude =
    settings.relocationCity === 'current' && settings.relocationLongitude !== undefined
      ? settings.relocationLongitude
      : profile.longitude;

  const result = calculateAstrologyAtUtc(
    returnUtc,
    { latitude, longitude },
    true,
    settings,
    'solar-return'
  );

  return {
    ...result,
    chartType: 'solar-return',
    metadata: {
      ...result.metadata,
      solarReturnYear: targetYear,
    },
  };
}
