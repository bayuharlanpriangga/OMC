import * as Astronomy from 'astronomy-engine';
import { BirthProfile } from '../../../types/birth-data';
import { AstrologyCalculationResult } from '../types';
import { AstrologyCalculationSettings, calculateAstrologyAtUtc } from './core/engine';
import { normalizeAngle, shortestSignedAngleDiff } from './core/math';
import {
  getGreenwichSiderealTimeHours,
  resolveProfileBirthUtc,
  zonedCivilTimeToUtc,
} from './core/time';

const TROPICAL_YEAR_MS = 365.24219878 * 86400000;

/**
 * Geocentric apparent Right Ascension of the Sun in the True Equator of Date (EQD) frame,
 * including precession, nutation, and annual aberration (matches Swiss Ephemeris).
 */
function sunRightAscensionDegOfDate(date: Date): number {
  const astroTime = Astronomy.MakeTime(date);
  const vecEqj = Astronomy.GeoVector(Astronomy.Body.Sun, astroTime, true);
  const rot = Astronomy.Rotation_EQJ_EQD(astroTime);
  const eqd = Astronomy.RotateVector(rot, vecEqj);
  return normalizeAngle((Math.atan2(eqd.y, eqd.x) * 180) / Math.PI);
}

/**
 * Secondary Progressions Calculator (Day-for-a-Year)
 * - Uses exact UTC birth instant (timezone-aware) and exact target date
 * - Advances 1 day per tropical year WITHOUT truncating fractional hours
 * - Progresses MC / Ascendant / Houses using True Solar Arc in Right Ascension (of date)
 */
export function calculateProgressedChart(
  profile: BirthProfile,
  settings: AstrologyCalculationSettings & { targetDate?: string } = {}
): AstrologyCalculationResult {
  const { utcDate: birthUtc, hasExactTime } = resolveProfileBirthUtc(profile);

  let targetUtc: Date;
  const targetDateStr = settings.targetDate || new Date().toISOString().slice(0, 10);
  if (settings.targetDate && /^\d{4}-\d{2}-\d{2}$/.test(settings.targetDate)) {
    const [ty, tm, td] = settings.targetDate.split('-').map(Number);
    const [bh, bm] = !profile.isTimeUnknown && profile.birthTime
      ? profile.birthTime.split(':').map(Number)
      : [12, 0];
    targetUtc = profile.timezone
      ? zonedCivilTimeToUtc(ty, tm, td, bh || 0, bm || 0, profile.timezone)
      : new Date(Date.UTC(ty, tm - 1, td, bh || 0, bm || 0, 0));
  } else {
    targetUtc = new Date();
  }

  const elapsedYears = Math.max(0, (targetUtc.getTime() - birthUtc.getTime()) / TROPICAL_YEAR_MS);
  const progressedUtc = new Date(birthUtc.getTime() + elapsedYears * 86400000);

  // Progress RAMC via True Solar Arc in Right Ascension (of date)
  let progressedRamc: number | undefined;
  if (hasExactTime) {
    const natalGstHours = getGreenwichSiderealTimeHours(birthUtc);
    const natalRamc = normalizeAngle(natalGstHours * 15 + profile.longitude);
    const solarArcRa = shortestSignedAngleDiff(
      sunRightAscensionDegOfDate(progressedUtc),
      sunRightAscensionDegOfDate(birthUtc)
    );
    progressedRamc = normalizeAngle(natalRamc + solarArcRa);
  }

  const result = calculateAstrologyAtUtc(
    progressedUtc,
    { latitude: profile.latitude, longitude: profile.longitude },
    hasExactTime,
    {
      ...settings,
      ramcOverride: progressedRamc,
    },
    'progressed'
  );

  return {
    ...result,
    chartType: 'progressed',
    metadata: {
      ...result.metadata,
      progressionDate: targetDateStr,
    },
  };
}
