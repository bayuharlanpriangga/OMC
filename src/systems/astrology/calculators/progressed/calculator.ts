import * as Astronomy from 'astronomy-engine';
import { BirthProfile } from '../../../../types/birth-data';
import {
  AstrologyCalculationSettings,
  calculateAstrologyAtUtc,
  getGreenwichSiderealTimeHours,
  normalizeAngle,
  resolveProfileBirthUtc,
  shortestSignedAngleDiff,
  zonedCivilTimeToUtc,
} from '../natal/calculator';
import { AstrologyCalculationResult } from '../../types';

const TROPICAL_YEAR_MS = 365.24219878 * 86400000;

function sunRightAscensionDeg(date: Date): number {
  const vec = Astronomy.GeoVector(Astronomy.Body.Sun, date, true);
  const eq = Astronomy.EquatorFromVector(vec);
  return eq.ra * 15; // hours -> degrees
}

/**
 * Secondary Progressions Calculator (Day-for-a-Year)
 * - Uses exact UTC birth instant (timezone-aware) and exact target date
 * - Advances 1 day per tropical year WITHOUT truncating fractional hours
 * - Progresses MC / Ascendant / Houses using Solar Arc in Right Ascension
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
    const [, , ] = profile.birthDate.split('-').map(Number);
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

  // Progress RAMC via Solar Arc in Right Ascension (standard Secondary Progression MC)
  let progressedRamc: number | undefined;
  if (hasExactTime) {
    const natalGstHours = getGreenwichSiderealTimeHours(birthUtc);
    const natalRamc = normalizeAngle(natalGstHours * 15 + profile.longitude);
    const solarArcRa = shortestSignedAngleDiff(
      sunRightAscensionDeg(progressedUtc),
      sunRightAscensionDeg(birthUtc)
    );
    // For multi-year ages (>180 days), compute continuous Solar Arc in RA
    const totalSolarArcRa =
      elapsedYears > 150
        ? solarArcRa + Math.floor(elapsedYears / 365.2422) * 360
        : solarArcRa;
    progressedRamc = normalizeAngle(natalRamc + totalSolarArcRa);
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
