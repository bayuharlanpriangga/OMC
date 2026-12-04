import * as Astronomy from 'astronomy-engine';
import { BirthProfile } from '../../../../types/birth-data';
import {
  AstrologyCalculationSettings,
  calculateAstrologyAtUtc,
  dateToJulianDay,
  lahiriAyanamsa,
  normalizeAngle,
  planetEclipticLongitude,
  resolveProfileBirthUtc,
  shortestSignedAngleDiff,
} from '../natal/calculator';
import { AstrologyCalculationResult } from '../../types';

/**
 * Finds the exact UTC instant in `targetYear` when the transiting Sun returns
 * to its exact natal ecliptic longitude (Tropical or Sidereal).
 */
function findSolarReturnUtc(
  natalSunTropicalLon: number,
  natalJd: number,
  birthMonth: number,
  birthDay: number,
  targetYear: number,
  zodiac: 'tropical' | 'sidereal'
): Date {
  const natalTargetLon =
    zodiac === 'sidereal'
      ? normalizeAngle(natalSunTropicalLon - lahiriAyanamsa(natalJd))
      : natalSunTropicalLon;

  const getSunLonInFrame = (d: Date): number => {
    const trop = planetEclipticLongitude(Astronomy.Body.Sun, d);
    if (zodiac === 'sidereal') {
      return normalizeAngle(trop - lahiriAyanamsa(dateToJulianDay(d)));
    }
    return trop;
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
  const zodiac = settings.zodiac === 'sidereal' ? 'sidereal' : 'tropical';

  const returnUtc = findSolarReturnUtc(
    natalSunLon,
    dateToJulianDay(birthUtc),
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
